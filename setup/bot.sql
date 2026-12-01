-- ADI SHOP Admin bot: schema additions (safe to run more than once)

-- products: gallery photos + stock per size
alter table public.products add column if not exists photos text[] default '{}';
alter table public.products add column if not exists stock_by_size jsonb;

create or replace function public.sync_stock() returns trigger language plpgsql as $$
begin
  if new.stock_by_size is not null and jsonb_typeof(new.stock_by_size) = 'object' then
    new.stock := coalesce((select sum(greatest(0, (value #>> '{}')::int)) from jsonb_each(new.stock_by_size)), 0);
  end if;
  return new;
end $$;
drop trigger if exists products_sync_stock on public.products;
create trigger products_sync_stock before insert or update on public.products for each row execute function public.sync_stock();

-- bot tables (service role only: RLS on, no policies)
create table if not exists public.bot_admins(
  tg_id bigint primary key, role text not null default 'admin' check (role in ('main','admin')),
  name text, username text, lang text not null default 'ru' check (lang in ('ru','kk')),
  added_by bigint, created_at timestamptz default now());
create table if not exists public.bot_invites(
  code text primary key, role text not null default 'admin' check (role in ('main','admin')), created_by bigint,
  created_at timestamptz default now(), expires_at timestamptz default now() + interval '3 days',
  used_by bigint, used_at timestamptz);
create table if not exists public.bot_state(
  tg_id bigint primary key, mode text, data jsonb default '{}', updated_at timestamptz default now());
create table if not exists public.bot_drafts(
  tg_id bigint primary key, media jsonb default '[]', texts jsonb default '[]', product jsonb, questions jsonb default '[]',
  card_msg bigint, card_photo boolean default false, status_msg bigint, updated_at timestamptz default now());
create table if not exists public.bot_kv(key text primary key, value text);
create table if not exists public.bot_notes(
  id bigserial primary key, kind text, ref text, chat_id bigint, message_id bigint, is_photo boolean default false,
  created_at timestamptz default now());
alter table public.bot_admins enable row level security;
alter table public.bot_invites enable row level security;
alter table public.bot_state enable row level security;
alter table public.bot_drafts enable row level security;
alter table public.bot_kv enable row level security;
alter table public.bot_notes enable row level security;

grant all on table public.bot_admins, public.bot_invites, public.bot_state, public.bot_drafts, public.bot_kv, public.bot_notes to service_role;
grant usage, select on sequence public.bot_notes_id_seq to service_role;
grant select, insert, update, delete on table public.products, public.reviews to service_role;

-- atomic append for albums (several photos arrive at the same moment)
create or replace function public.bot_draft_push(p_tg bigint, p_media jsonb, p_text text)
returns table(n int, ntext int) language plpgsql security definer set search_path = public as $$
begin
  insert into bot_drafts(tg_id) values (p_tg) on conflict (tg_id) do nothing;
  update bot_drafts set
    media = case when p_media is null then media else media || jsonb_build_array(p_media) end,
    texts = case when coalesce(p_text, '') = '' then texts else texts || jsonb_build_array(p_text) end,
    updated_at = now()
  where tg_id = p_tg
  returning jsonb_array_length(media), jsonb_array_length(texts) into n, ntext;
  return next;
end $$;
revoke all on function public.bot_draft_push(bigint, jsonb, text) from public, anon, authenticated;
grant execute on function public.bot_draft_push(bigint, jsonb, text) to service_role;

-- storage for product photos and videos (Telegram lets bots download up to 20 MB)
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('products', 'products', true, 52428800, array['image/jpeg','image/png','image/webp','video/mp4','video/quicktime'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- secret key for internal calls (cron + review hook); never leaves the database/function
insert into public.bot_kv(key, value) values ('cron_key', md5(random()::text || clock_timestamp()::text) || md5(random()::text))
on conflict (key) do nothing;

-- one-time code for the MAIN admin (Askhat)
insert into public.bot_invites(code, role, expires_at)
select 'main_' || substr(md5(random()::text || clock_timestamp()::text), 1, 12), 'main', now() + interval '30 days'
where not exists (select 1 from public.bot_admins where role = 'main')
  and not exists (select 1 from public.bot_invites where role = 'main' and used_by is null and expires_at > now());

-- new review -> bot notifies admins
create extension if not exists pg_net with schema extensions;
create or replace function public.bot_review_hook() returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform net.http_post(
    url := 'https://zgkvmhccyaorljvxqexe.supabase.co/functions/v1/adi-bot?event=review',
    body := jsonb_build_object('id', new.id),
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-key', (select value from public.bot_kv where key = 'cron_key')));
  return new;
exception when others then return new;
end $$;
drop trigger if exists reviews_bot_notify on public.reviews;
create trigger reviews_bot_notify after insert on public.reviews for each row execute function public.bot_review_hook();

-- morning summary every day 09:00 Astana (04:00 UTC)
create extension if not exists pg_cron;
select cron.unschedule(jobid) from cron.job where jobname = 'adi-bot-morning';
select cron.schedule('adi-bot-morning', '0 4 * * *', $$
  select net.http_post(
    url := 'https://zgkvmhccyaorljvxqexe.supabase.co/functions/v1/adi-bot?event=morning',
    body := '{}'::jsonb,
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-key', (select value from public.bot_kv where key = 'cron_key')));
$$);

-- show the main admin link
select 'https://t.me/adishop_admin_bot?start=' || code as main_admin_link from public.bot_invites where role = 'main' and used_by is null and expires_at > now();
