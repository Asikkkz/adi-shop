create table if not exists public.products(
 id text primary key, sort int default 0, name_kk text not null, name_ru text, desc_kk text, desc_ru text,
 who text default 'uni', ages text[] default '{a4}', type text default 'set', price int, old_price int,
 badges text[] default '{}', sizes text[] default '{}', size_unit text default 'y', stock int default 0,
 image_url text, video_url text, preview_url text, promo text, hidden boolean default false,
 created_at timestamptz default now(), updated_at timestamptz default now());
alter table public.products enable row level security;
drop policy if exists "products read" on public.products;
create policy "products read" on public.products for select using (true);

create table if not exists public.reviews(
 id uuid primary key default gen_random_uuid(), product_id text references public.products(id) on delete cascade,
 user_id uuid default auth.uid() references auth.users(id) on delete set null,
 rating int not null check (rating between 1 and 5), text text check (char_length(text)<=1500),
 photos text[] default '{}', author_name text, author_avatar text,
 status text not null default 'pending' check (status in ('pending','approved','rejected')),
 created_at timestamptz default now());
alter table public.reviews enable row level security;
drop policy if exists "reviews read approved" on public.reviews;
create policy "reviews read approved" on public.reviews for select using (status='approved' or user_id=auth.uid());
drop policy if exists "reviews insert own" on public.reviews;
create policy "reviews insert own" on public.reviews for insert to authenticated with check (user_id=auth.uid() and status='pending' and coalesce(array_length(photos,1),0)<=4);

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('reviews','reviews',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict (id) do nothing;
drop policy if exists "review photos upload" on storage.objects;
create policy "review photos upload" on storage.objects for insert to authenticated with check (bucket_id='reviews' and (storage.foldername(name))[1]=auth.uid()::text);

create or replace function public.touch_updated() returns trigger language plpgsql as $$ begin new.updated_at=now(); return new; end $$;
drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products for each row execute function public.touch_updated();

insert into public.products(id,sort,name_kk,name_ru,desc_kk,desc_ru,who,ages,type,price,old_price,badges,sizes,size_unit,stock,promo) values
('00',0,'Хит тройка','Хит-тройка','Ең көп сатылатын тройкаларымыз. 6–13 жасқа дейін кете береді, қыс айына таптырмас таңдау.','Наша самая продаваемая тройка. Подходит на 6–13 лет, отличный выбор на зиму.','uni',ARRAY['a4','a8','a12']::text[],'troika',NULL,NULL,ARRAY['hit']::text[],ARRAY['120','130','140','150','160']::text[],'cm',7,NULL),
('01',1,'Жаңа жылдық двойка','Новогодняя двойка','Қыздарымызға арналған мерекелік двойка. Жаңа жылдық образға дайын.','Праздничная двойка для девочек — готовый образ на Новый год.','girl',ARRAY['a4','a8']::text[],'dvoika',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140']::text[],'cm',5,NULL),
('02',2,'Тройка Loro Piana стилінде','Тройка в стиле Loro Piana','Ұлдарға арналған сапалы әрі стильді тройка, күнделікті образға таптырмас таңдау.','Качественная и стильная тройка для мальчиков на каждый день.','boy',ARRAY['a4','a8','a12']::text[],'troika',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140','150','160']::text[],'cm',6,NULL),
('03',3,'Юбкалы двойка','Двойка с юбкой','Юбкасымен бірге келетін классикалық әрі сәнді жаңа жылдық двойка.','Классическая нарядная двойка с юбкой — к Новому году.','girl',ARRAY['a4','a8']::text[],'dvoika',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140']::text[],'cm',4,NULL),
('04',4,'Ақ твид көйлек','Белое твидовое платье','Жаңа жылдық кештерге арналған нәзік твид көйлек. Ақ түсінен сатылымда.','Нежное твидовое платье для новогодних праздников. В белом цвете.','girl',ARRAY['a4','a8']::text[],'dress',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140']::text[],'cm',2,NULL),
('05',5,'Твид көйлек','Твидовое платье','Нәзік үлгісі, сәнді дизайны — кішкентай ханшайымдарға арналған мерекелік көйлек.','Нежный фасон и стильный дизайн — праздничное платье для маленьких принцесс.','girl',ARRAY['a4','a8']::text[],'dress',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140']::text[],'cm',3,NULL),
('07',6,'Зип-худи + жилетка тройка','Тройка: зип-худи + жилетка','Хит тройканың жаңа түстері: 5–6 расцветка. Ішінде зип-худи, сыртында жилетка — үшеуі бір комплект. Ұлдарға да, қыздарға да.','Новые цвета хит-тройки: 5–6 расцветок. Зип-худи, жилетка и брюки — один комплект. Подходит и мальчикам, и девочкам.','uni',ARRAY['a4','a8','a12']::text[],'troika',NULL,NULL,ARRAY['hit']::text[],ARRAY['110','120','130','140','150','160']::text[],'cm',9,NULL),
('08',7,'Нарядты образ (қол жұмысы)','Нарядный образ (ручная работа)','Көйлектің тастары қолмен тігілген. Әр образдың ішінде өз лонгсливі бірге жүреді.','Камни на платье пришиты вручную. В каждом образе свой лонгслив в комплекте.','girl',ARRAY['a4','a8']::text[],'dress',NULL,NULL,ARRAY['hit']::text[],ARRAY['110','120','130','140']::text[],'cm',3,NULL),
('10',8,'Безрукавкалы тройка','Тройка с безрукавкой','Chanel және Louis Vuitton үлгісіндегі тройкалар мен түрлі-түсті безрукавкалар. Түстері көп.','Тройки в стиле Chanel и Louis Vuitton и безрукавки разных цветов. Много расцветок.','girl',ARRAY['a8','a12']::text[],'troika',NULL,NULL,ARRAY['new']::text[],ARRAY['120','130','140','150','160','170']::text[],'cm',8,NULL),
('11',9,'Кардиган мен жемпір','Кардиганы и джемперы','Жаңа жылға арналған хит кардигандар мен жемпірлер. 1 жастан 9 жасқа дейін, түстері өте көп.','Хитовые кардиганы и джемперы к Новому году. От 1 до 9 лет, очень много цветов.','uni',ARRAY['a1','a4','a8']::text[],'set',NULL,NULL,ARRAY['hit']::text[],ARRAY['1','2','3','4','5','6','7','8','9']::text[],'y',12,NULL),
('12',10,'Үлпілдек жағалы пальто','Пальто с меховой отделкой','Қолдары мен мойын тұсында үлпілдек түкті бөлшектері бар сәнді пальто. 110–170 размер.','Стильное пальто с пушистой отделкой на рукавах и воротнике. Размеры 110–170.','girl',ARRAY['a4','a8','a12']::text[],'jacket',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140','150','160','170']::text[],'cm',5,NULL),
('13',11,'Нарядный көйлек','Нарядное платье','Мерекелік кештерге, туған күндерге арналған әдемі көйлектер.','Красивые платья для праздников и дней рождения.','girl',ARRAY['a4','a8']::text[],'dress',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140']::text[],'cm',4,NULL),
('14',12,'Қыздарға қысқы куртка','Зимняя куртка для девочек','Жылы, сәнді әрі күнделікті киюге ыңғайлы курткалар.','Тёплые, стильные и удобные куртки на каждый день.','girl',ARRAY['a4','a8','a12']::text[],'jacket',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140','150','160']::text[],'cm',6,NULL),
('15',13,'Moncler стиліндегі куртка','Куртка в стиле Moncler','Сапасы жоғары, түрлі расцветкалары бар сәнді куртка.','Качественная куртка, много расцветок на выбор.','girl',ARRAY['a4','a8','a12']::text[],'jacket',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140','150','160']::text[],'cm',7,NULL),
('16',14,'Ұлдарға Moncler стиліндегі куртка','Куртка Moncler-стиль для мальчиков','Стильді дизайн, сапалы тігіс, жылы үлгі. Расцветкалары өте көп.','Стильный дизайн, качественный пошив, тёплая модель. Очень много цветов.','boy',ARRAY['a4','a8','a12']::text[],'jacket',NULL,NULL,ARRAY['hit']::text[],ARRAY['110','120','130','140','150','160']::text[],'cm',2,NULL),
('17',15,'Люкс тройка','Тройка люкс','Люкс сападағы сәнді тройка. 6–15 жас, 2 түсте.','Тройка люкс-качества. На 6–15 лет, в двух цветах.','girl',ARRAY['a4','a8','a12']::text[],'troika',NULL,NULL,'{}'::text[],ARRAY['6','8','10','12','14','15']::text[],'y',4,NULL),
('18',16,'Подросток қыздарға образ','Образ для девочек-подростков','Подросток қыздарымызға арналған сәнді образдар.','Стильные образы для девочек-подростков.','girl',ARRAY['a12']::text[],'set',7990,NULL,'{}'::text[],ARRAY['12','13','14','15','16']::text[],'y',6,NULL),
('19',17,'Кофталы тройка','Тройка с кофтой','8–15 жасқа арналған тройка, ішінде топ кофтасымен. 3 түрлі расцветка.','Тройка на 8–15 лет, в комплекте топ-кофта. Три расцветки.','girl',ARRAY['a8','a12']::text[],'troika',NULL,NULL,'{}'::text[],ARRAY['120','130','140','150','160','170']::text[],'cm',5,NULL),
('20',18,'Утеплённый шалбар','Утеплённые штаны','Трендтегі утеплённый шалбар, ХБ. 1–5 жас.','Трендовые утеплённые штаны, хлопок. 1–5 лет.','girl',ARRAY['a1','a4']::text[],'pants',5000,8500,ARRAY['sale']::text[],ARRAY['1','2','3','4','5']::text[],'y',10,NULL),
('21',19,'Жылы спортивка двойка','Тёплый спортивный костюм','Жылы, күнделікті киюге ыңғайлы двойка. Түстері өте көп.','Тёплая удобная двойка на каждый день. Очень много цветов.','boy',ARRAY['a4','a8','a12']::text[],'dvoika',NULL,NULL,'{}'::text[],ARRAY['110','120','130','140','150','160','170']::text[],'cm',8,NULL),
('22',20,'Утеплёнка трико','Утеплённые трико','Ұлдарға арналған жылы трико. Салқын күндерге таптырмас.','Тёплые трико для мальчиков на холодные дни.','boy',ARRAY['a4','a8']::text[],'pants',5000,NULL,ARRAY['sale']::text[],ARRAY['110','120','130','140']::text[],'cm',3,NULL),
('23',21,'Подросток қыздарға трико','Трико для девочек-подростков','Бұрын 8 500–9 500 тг сатылған трико қазір небәрі 5 000 тг. 36–44 размер.','Раньше 8 500–9 500 ₸, сейчас всего 5 000 ₸. Размеры 36–44.','girl',ARRAY['a12']::text[],'pants',5000,9000,ARRAY['sale']::text[],ARRAY['36','38','40','42','44']::text[],'eu',6,NULL),
('24',22,'Шалбар 1+1','Штаны 1+1','Бір шалбарды 7 990 тг-ге алыңыз — екінші утеплёнка шалбар тегін!','Купите одни штаны за 7 990 ₸ — вторые утеплённые в подарок!','uni',ARRAY['a12']::text[],'pants',7990,NULL,ARRAY['sale']::text[],ARRAY['12','13','14','15','16']::text[],'y',9,'1+1'),
('25',23,'Италия тройкасы Loro Piana','Итальянская тройка Loro Piana','Италия өндірісі, премиум сапа. 5–15 жас.','Производство Италии, премиум-качество. 5–15 лет.','boy',ARRAY['a4','a8','a12']::text[],'troika',NULL,NULL,ARRAY['hit']::text[],ARRAY['5','7','9','11','13','15']::text[],'y',3,NULL),
('27',24,'Max Mara стиліндегі тройка','Тройка в стиле Max Mara','Зип-худи, жилетка және шалбар. Нәзік розовый және бежевый түстерде.','Зип-худи, жилетка и брюки. Нежно-розовый и бежевый цвета.','girl',ARRAY['a4','a8','a12']::text[],'troika',NULL,NULL,ARRAY['new']::text[],ARRAY['110','120','130','140','150','160']::text[],'cm',5,NULL),
('28',25,'Шлейфті көйлек','Платье со шлейфом','Арқасында ерекше шлейфі бар нәзік нарядный көйлек.','Нежное нарядное платье с красивым шлейфом на спине.','girl',ARRAY['a4','a8']::text[],'dress',7990,NULL,ARRAY['hit']::text[],ARRAY['110','120','130','140']::text[],'cm',2,NULL),
('29',26,'Садикке дайын образ','Готовый образ в садик','Кардиган, лонгслив және шалбар — іші жылы начоспен. 1–5 жас.','Кардиган, лонгслив и штаны, внутри тёплый начёс. 1–5 лет.','girl',ARRAY['a1','a4']::text[],'set',NULL,NULL,ARRAY['new']::text[],ARRAY['1','2','3','4','5']::text[],'y',8,NULL),
('30',27,'Новорожденный көйлек','Платье для новорождённых','Кішкентай ханшайымдарға арналған нәзік көйлектер. Түр-түрі көп.','Нежные платья для самых маленьких. Много моделей.','baby',ARRAY['a0']::text[],'dress',NULL,NULL,ARRAY['new']::text[],ARRAY['0–3 m','3–6 m','6–9 m','9–12 m']::text[],'m',6,NULL),
('31',28,'Жасөспірім ұлдарға тройка','Тройка для мальчиков-подростков','Кардиган + лонгслив + шалбар. Бордовый, қара, ақ, темно-синий.','Кардиган + лонгслив + брюки. Бордовый, чёрный, белый, тёмно-синий.','boy',ARRAY['a8','a12']::text[],'troika',NULL,NULL,ARRAY['new']::text[],ARRAY['130','140','150','160','170']::text[],'cm',7,NULL),
('32',29,'Түрік тройкасы','Турецкая тройка','Ішінде футболкасымен, жылы начоспен тігілген. 1–5 жас.','С футболкой в комплекте, тёплый начёс. 1–5 лет.','boy',ARRAY['a1','a4']::text[],'troika',NULL,NULL,'{}'::text[],ARRAY['1','2','3','4','5']::text[],'y',5,NULL),
('33',30,'Жылы двойка','Тёплая двойка','Қазіргі мезгілге арналған жылы әрі ыңғайлы двойка.','Тёплая и удобная двойка на этот сезон.','girl',ARRAY['a4','a8','a12']::text[],'dvoika',12000,NULL,'{}'::text[],ARRAY['110','120','130','140','150','160']::text[],'cm',6,NULL),
('34',31,'Ветровка тройка','Тройка с ветровкой','Ішінде лонгслив, шалбары резинкалы, сырты жеңіл ветровка матасынан.','Лонгслив в комплекте, брюки на резинке, верх из лёгкой ветровочной ткани.','girl',ARRAY['a4','a8','a12']::text[],'troika',NULL,NULL,ARRAY['hit']::text[],ARRAY['5','7','9','11','13','15']::text[],'y',4,NULL)
on conflict (id) do nothing;
