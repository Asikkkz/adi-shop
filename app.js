(()=>{
const C=window.ADI_CONFIG||{};
const WA=C.WA||'77785968950';
const SB=(C.SUPABASE_URL&&C.SUPABASE_KEY&&window.supabase)?window.supabase.createClient(C.SUPABASE_URL,C.SUPABASE_KEY):null;

const T={
 kk:{nCat:'Каталог',nVideo:'Видеолар',nVisit:'Мекенжай',cart:'Себет',cartH:'Себет',favH:'Таңдаулылар',season:'Жаңа коллекция · Қыс 2026',h1a:'Кішкентай',h1b:'стиль',h1c:'үлкен сапа',heroP:'0–16 жасқа дейінгі балаларға арналған люкс сапалы түрік киімдері. Әр киімнің видеошолуы бар — сатып алмас бұрын тірі күйінде көріңіз.',toCatalog:'Каталогқа өту',toVideo:'Видеошолулар',
 strip:[['Түркия сапасы','Люкс маталар'],['Әр киімге видео','Сатып алмас бұрын көріңіз'],['Kaspi Red','Рассрочка · Жусан'],['Жеткізу','Қазақстан бойынша']],
 svK:'Видеошолулар',svH:'Киімді <em>тірі</em> көріңіз',svP:'Басыңыз — видео ашылады. Ұнаса, бір батырмамен тапсырыс беріңіз.',
 catsK:'Санаттар',catsH:'Не іздейсіз?',catsP:'Санатты таңдаңыз — каталог бірден сүзіледі.',band:['Түркия сапасы','Видеошолу','0–16 жас','Kaspi Red','Атакент'],
 catK:'Каталог',catH:'Барлық <em>киімдер</em>',sizeTable:'Размер кестесі',reset:'Тазалау',empty:'Ештеңе табылмады',emptyS:'Басқа сүзгіні таңдап көріңіз',found:n=>`${n} тауар`,
 all:'Барлығы',girl:'Қыздарға',boy:'Ұлдарға',baby:'Сәбилерге',teen:'Жасөспірім',onlySale:'Жеңілдік',onlyFav:'Таңдаулы',
 types:{troika:'Тройка',dvoika:'Двойка',jacket:'Сырт киім',dress:'Көйлек',set:'Жиынтық',pants:'Шалбар'},
 colors:{white:'Ақ',beige:'Беж',brown:'Қоңыр',grey:'Сұр',black:'Қара',pink:'Қызғылт',red:'Қызыл',blue:'Көк',green:'Жасыл',yellow:'Сары',purple:'Күлгін',multi:'Түрлі түсті'},
 seasons:{warm:'Жылы',demi:'Демисезон',summer:'Жазғы',all:'Маусымсыз'},searchPh:'Іздеу: атауы, түсі, №',
 ask:'Бағасын сұраңыз',years:'жас',addQ:'Көру',left:n=>`Соңғы ${n} дана қалды`,inStock:n=>`Қоймада бар: ${n} дана`,soldOut:'Уақытша жоқ',soldOutBtn:'Келгенде хабарлау',
 back:'Каталог',vReview:'Видеошолу',chooseSize:'Размер',qty:'Саны',kaspiNote:'Kaspi Red немесе рассрочкамен бөліп төлеуге болады',addCart:'Себетке салу',buyNow:'WhatsApp арқылы тапсырыс',
 perks:[['Қазақстан бойынша жеткізу','Атакенттен тез арада жібереміз'],['Размер келмесе — ауыстырамыз','Тауар белгісі сақталса'],['Тапсырыс WhatsApp-та','Менеджер размерді нақтылап береді']],
 aboutK:'Сипаттама',relK:'Бірге алады',relH:'Бұған <em>жарасады</em>',revK:'Пікірлер',revH:'Аналар <em>не дейді</em>',revWrite:'Пікір жазу',revNone:'Әзірге пікір жоқ',revNoneS:'Бұл киімді алдыңыз ба? Бірінші болып пікір қалдырыңыз — фотосымен!',revOf:n=>`${n} пікір`,
 revPh:'Киім қалай болды? Размері, матасы, балаңызға ұнады ма?',revPhotos:'Фото қосу (балаңыз киген күйде)',revAgree:'Фотоларды сайтта жариялауға келісемін',revSend:'Жіберу',revSent:'Рахмет! Пікіріңіз тексерілген соң шығады',revNeedStar:'Жұлдызша қойыңыз',revFor:n=>`Тауар: ${n}`,
 authH:'Кіру',authP:'Пікір қалдыру және таңдаулыларды сақтау үшін кіріңіз.',authG:'Google арқылы кіру',authTg:'Telegram арқылы кіру',authOr:'немесе email',authEmailBtn:'Сілтеме жіберу',authSent:'Поштаңызды тексеріңіз — кіру сілтемесі жіберілді',authSoon:'Кіру жүйесі тез арада қосылады',logout:'Шығу',hello:'Сәлем',
 total:'Барлығы',namePh:'Атыңыз (міндетті емес)',sendWa:'WhatsApp-қа жіберу',cempty:'Себет бос',cemptyS:'Каталогтан ұнағанын таңдаңыз',fempty:'Таңдаулылар бос',femptyS:'Ұнаған киімдегі ♡ белгісін басыңыз',
 askNote:'Кейбір тауарлардың бағасын менеджер нақтылайды',added:'Себетке қосылды',pickSize:'Алдымен размерді таңдаңыз',copied:'Сілтеме көшірілді',favAdd:'Таңдаулыларға қосылды',
 howK:'Қалай тапсырыс беру',howH:'Төрт <em>оңай</em> қадам',
 how:[['Видеоны көріңіз','Әр киімнің тірі видеошолуы бар — түсі мен матасы анық көрінеді.'],['Размерді таңдаңыз','Размер кестесі бар. Күмәндансаңыз — WhatsApp-та сұраңыз.'],['WhatsApp-қа жіберіңіз','Себет бір батырмамен дайын хабарлама болып кетеді.'],['Kaspi арқылы төлеңіз','Kaspi Red, рассрочка немесе дүкенге келіп алыңыз.']],
 whyK:'Неге ADI',whyH:'Аналар бізді <em>таңдайды</em>',
 why:[['Түркия сапасы','Жұмсақ, табиғи әрі берік маталар — балаңыздың терісіне жайлы.'],['0–16 жас','Жаңа туған сәбиден бастап жасөспірімге дейін — бәрі бір дүкенде.'],['Kaspi Red','Рассрочка және Жусан банк арқылы бөліп төлеу.'],['Видеошолу','Әр киімді сатып алмас бұрын видеодан көресіз.']],
 visitK:'Бізге келіңіз',visitH:'Дүкенде <em>күтеміз</em>',aAddr:'Мекенжай',addrTxt:'Атакент, Ташкентская трасса, «Хадиша таба нан» жанында',aTime:'Жұмыс уақыты',aPhone:'Телефон',route:'2ГИС-те ашу',foot:'© ADI SHOP — балаларға арналған люкс киім',
 sizeNote:'Кесте шамамен берілген. Нақты размерді WhatsApp-та сұраңыз.',stAge:'Жасы',stH:'Бойы, см',mo:'ай',
 ann:['Әр киімге видеошолу','Kaspi Red · Рассрочка','Түркия · Люкс сапа','0–16 жас','Қазақстан бойынша жеткізу','WhatsApp арқылы тапсырыс'],
 msgHi:'Сәлеметсіз бе! ADI SHOP сайтынан тапсырыс:',msgSize:'Размер',msgQty:'дана',msgTotal:'Барлығы',msgName:'Атым',msgOne:'Сәлеметсіз бе! Мына тауар керек:',msgAsk:'бағасын айтыңызшы',msgWait:'Сәлеметсіз бе! Мына тауар қайта келгенде хабарлаңызшы:',waHi:'Сәлеметсіз бе! Сайттан жазып тұрмын.',models:'үлгі',more:'Толығырақ'},
 ru:{nCat:'Каталог',nVideo:'Видео',nVisit:'Адрес',cart:'Корзина',cartH:'Корзина',favH:'Избранное',season:'Новая коллекция · Зима 2026',h1a:'Маленький',h1b:'стиль',h1c:'большое качество',heroP:'Турецкая одежда люкс-качества для детей от 0 до 16 лет. У каждой вещи есть видеообзор — посмотрите вживую до покупки.',toCatalog:'В каталог',toVideo:'Видеообзоры',
 strip:[['Качество Турции','Люкс ткани'],['Видео к каждой вещи','Смотрите до покупки'],['Kaspi Red','Рассрочка · Жусан'],['Доставка','По всему Казахстану']],
 svK:'Видеообзоры',svH:'Смотрите одежду <em>вживую</em>',svP:'Нажмите — откроется видео. Понравилось — закажите в одну кнопку.',
 catsK:'Категории',catsH:'Что ищете?',catsP:'Выберите категорию — каталог сразу отфильтруется.',band:['Качество Турции','Видеообзор','0–16 лет','Kaspi Red','Атакент'],
 catK:'Каталог',catH:'Вся <em>одежда</em>',sizeTable:'Таблица размеров',reset:'Сбросить',empty:'Ничего не найдено',emptyS:'Попробуйте другой фильтр',found:n=>`${n} товаров`,
 all:'Все',girl:'Девочкам',boy:'Мальчикам',baby:'Малышам',teen:'Подросткам',onlySale:'Скидки',onlyFav:'Избранное',
 types:{troika:'Тройка',dvoika:'Двойка',jacket:'Верхняя одежда',dress:'Платье',set:'Комплект',pants:'Штаны'},
 colors:{white:'Белый',beige:'Бежевый',brown:'Коричневый',grey:'Серый',black:'Чёрный',pink:'Розовый',red:'Красный',blue:'Синий',green:'Зелёный',yellow:'Жёлтый',purple:'Фиолетовый',multi:'Разноцветный'},
 seasons:{warm:'Тёплое',demi:'Демисезон',summer:'Летнее',all:'Всесезон'},searchPh:'Поиск: название, цвет, №',
 ask:'Цена по запросу',years:'лет',addQ:'Смотреть',left:n=>`Осталось всего ${n} шт`,inStock:n=>`В наличии: ${n} шт`,soldOut:'Временно нет',soldOutBtn:'Сообщить о поступлении',
 back:'Каталог',vReview:'Видеообзор',chooseSize:'Размер',qty:'Количество',kaspiNote:'Можно оплатить через Kaspi Red или в рассрочку',addCart:'В корзину',buyNow:'Заказать в WhatsApp',
 perks:[['Доставка по Казахстану','Быстро отправляем из Атакента'],['Не подошёл размер — обменяем','Если сохранена бирка'],['Заказ через WhatsApp','Менеджер поможет с размером']],
 aboutK:'Описание',relK:'С этим берут',relH:'Хорошо <em>сочетается</em>',revK:'Отзывы',revH:'Что говорят <em>мамы</em>',revWrite:'Оставить отзыв',revNone:'Пока нет отзывов',revNoneS:'Уже купили эту вещь? Оставьте первый отзыв — с фото!',revOf:n=>`${n} отзывов`,
 revPh:'Как вещь? Размер, ткань, понравилось ли ребёнку?',revPhotos:'Добавить фото (ребёнок в этой вещи)',revAgree:'Согласен(а) на публикацию фото на сайте',revSend:'Отправить',revSent:'Спасибо! Отзыв появится после проверки',revNeedStar:'Поставьте оценку',revFor:n=>`Товар: ${n}`,
 authH:'Вход',authP:'Войдите, чтобы оставлять отзывы и сохранять избранное.',authG:'Войти через Google',authTg:'Войти через Telegram',authOr:'или по email',authEmailBtn:'Отправить ссылку',authSent:'Проверьте почту — мы отправили ссылку для входа',authSoon:'Вход скоро заработает',logout:'Выйти',hello:'Привет',
 total:'Итого',namePh:'Ваше имя (необязательно)',sendWa:'Отправить в WhatsApp',cempty:'Корзина пуста',cemptyS:'Выберите что-нибудь в каталоге',fempty:'В избранном пусто',femptyS:'Нажмите ♡ на понравившейся вещи',
 askNote:'Цену некоторых товаров уточнит менеджер',added:'Добавлено в корзину',pickSize:'Сначала выберите размер',copied:'Ссылка скопирована',favAdd:'Добавлено в избранное',
 howK:'Как заказать',howH:'Четыре <em>простых</em> шага',
 how:[['Смотрите видео','У каждой вещи живой видеообзор — видно цвет и ткань.'],['Выберите размер','Есть таблица размеров. Сомневаетесь — спросите в WhatsApp.'],['Отправьте в WhatsApp','Корзина одной кнопкой превращается в готовое сообщение.'],['Оплатите через Kaspi','Kaspi Red, рассрочка или заберите в магазине.']],
 whyK:'Почему ADI',whyH:'Мамы <em>выбирают</em> нас',
 why:[['Качество Турции','Мягкие, натуральные и прочные ткани — приятно для кожи ребёнка.'],['0–16 лет','От новорождённых до подростков — всё в одном магазине.'],['Kaspi Red','Рассрочка и оплата через Жусан банк.'],['Видеообзор','Каждую вещь вы видите на видео до покупки.']],
 visitK:'Приходите к нам',visitH:'Ждём вас <em>в магазине</em>',aAddr:'Адрес',addrTxt:'Атакент, Ташкентская трасса, возле «Хадиша таба нан»',aTime:'Время работы',aPhone:'Телефон',route:'Открыть в 2ГИС',foot:'© ADI SHOP — люкс одежда для детей',
 sizeNote:'Таблица примерная. Точный размер уточняйте в WhatsApp.',stAge:'Возраст',stH:'Рост, см',mo:'мес',
 ann:['Видеообзор к каждой вещи','Kaspi Red · Рассрочка','Турция · Люкс качество','0–16 лет','Доставка по Казахстану','Заказ через WhatsApp'],
 msgHi:'Здравствуйте! Заказ с сайта ADI SHOP:',msgSize:'Размер',msgQty:'шт',msgTotal:'Итого',msgName:'Имя',msgOne:'Здравствуйте! Хочу заказать:',msgAsk:'подскажите цену',msgWait:'Здравствуйте! Сообщите, пожалуйста, когда появится:',waHi:'Здравствуйте! Пишу с сайта.',models:'моделей',more:'Подробнее'}
};
const AGES={a0:'0–1',a1:'1–4',a4:'4–8',a8:'8–12',a12:'12–16'};
const CHEX={white:'#fff',beige:'#E6D6BC',brown:'#8A5A3B',grey:'#9C9A97',black:'#1A1918',pink:'#F0B6C4',red:'#B3302E',blue:'#3F6FB5',green:'#4F8A5B',yellow:'#EFCB45',purple:'#8A62B5',multi:'conic-gradient(#E85D75,#EFCB45,#4F8A5B,#3F6FB5,#8A62B5,#E85D75)'};
const SEAS=['warm','demi','summer'];
const pno=p=>String(parseInt(p.id,10));
const fold=s=>String(s||'').toLowerCase().replace(/ё/g,'е').replace(/[әғқңөұүһі]/g,c=>({'ә':'а','ғ':'г','қ':'к','ң':'н','ө':'о','ұ':'у','ү':'у','һ':'х','і':'и'})[c]);
function hay(p){if(p._h)return p._h;const g=(o,k)=>k?[T.kk[o]?.[k],T.ru[o]?.[k]]:[];return p._h=fold([p.n.kk,p.n.ru,p.tags,...g('colors',p.color),...g('seasons',p.season),...g('types',p.type),T.kk[p.who],T.ru[p.who],'№'+pno(p)].filter(Boolean).join(' '))}
function qmatch(p,q){const w=fold(q).replace(/[№#]/g,' ').split(/[\s,]+/).filter(Boolean);if(!w.length)return true;const h=hay(p);return w.every(x=>/^\d+$/.test(x)?pno(p)===String(+x):h.includes(x.length>4?x.slice(0,x.length-2):x))}
const BL={kk:{hit:'Хит',sale:'Sale',new:'Жаңа'},ru:{hit:'Хит',sale:'Sale',new:'Новинка'}};
const ICO={
 play:'<svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>',
 heart:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 mute:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>',
 snd:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
 truck:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
 swap:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>',
 chat:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20l1.5-4.5A8 8 0 1 1 9 19z"/></svg>',
 g:'<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
 tg:'<svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M21.5 4.3L18.4 19c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.6 13 2 11.6c-1-.3-1-1 .2-1.5l18-6.9c.8-.3 1.6.2 1.3 1.1z"/></svg>'
};

const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let L=LS.get('adi_l','kk');if(!T[L])L='kk';
let P=[],PM={};
let cart=LS.get('adi_c3',[]),favs=LS.get('adi_f',[]),seen=LS.get('adi_seen',[]);
let user=null;
const st={who:'all',age:'all',type:'all',color:'all',season:'all',q:'',sale:false,fav:false};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const t=k=>T[L][k];
const fmt=n=>n.toLocaleString('ru-RU').replace(/\s/g,' ')+' ₸';
const wa=s=>`https://wa.me/${WA}?text=${encodeURIComponent(s)}`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=p=>p.img||`img/${p.id}.jpg`, vid=p=>p.video===null?null:(p.video||`vid/${p.id}.mp4`), prev=p=>p.video===null&&!p.preview?null:(p.preview||`prev/${p.id}.mp4`);
const name=p=>p.n[L]||p.n.kk;
const ageR=p=>{const a=p.ages.map(x=>AGES[x].split('–').map(Number));return Math.min(...a.map(x=>x[0]))+'–'+Math.max(...a.map(x=>x[1]))};
const isTeen=p=>p.ages.includes('a12');
const stockOf=p=>typeof p.stock==='number'?p.stock:null;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData=navigator.connection&&navigator.connection.saveData;
const touch=matchMedia('(hover: none)').matches;

/* ---------- data ---------- */
async function load(){
  try{P=await (await fetch('data/products.json',{cache:'no-cache'})).json()}catch(e){P=[]}
  if(SB){
    try{
      const {data,error}=await SB.from('products').select('*').order('sort',{ascending:true});
      if(!error&&data&&data.length){
        const base=Object.fromEntries(P.map(p=>[p.id,p]));
        P=data.filter(r=>!r.hidden).map(r=>{const b=base[r.id]||{};return{...b,id:r.id,
          n:{kk:r.name_kk||b.n?.kk||'',ru:r.name_ru||r.name_kk||b.n?.ru||''},
          d:{kk:r.desc_kk||b.d?.kk||'',ru:r.desc_ru||r.desc_kk||b.d?.ru||''},
          who:r.who||b.who||'uni',ages:r.ages||b.ages||['a4'],type:r.type||b.type||'set',
          price:r.price??b.price,old:r.old_price??b.old,b:r.badges||b.b||[],sizes:r.sizes||b.sizes||[],sz:r.size_unit||b.sz||'y',
          color:r.color||null,season:r.season||null,tags:r.tags||'',stock:r.stock??b.stock,sbs:r.stock_by_size||null,photos:r.photos||[],img:r.image_url||b.img,video:r.video_url||b.video||(b.id?undefined:null),preview:r.preview_url||r.video_url||b.preview,promo:r.promo||b.promo}});
      }
    }catch(e){console.warn(e)}
  }
  PM=Object.fromEntries(P.map(p=>[p.id,p]));
  cart=cart.filter(c=>PM[c.id]);favs=favs.filter(id=>PM[id]);
}

/* ---------- render ---------- */
function staticTexts(){
  document.documentElement.lang=L;
  $$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===L));
  $$('[data-t]').forEach(e=>{const v=t(e.dataset.t);if(typeof v==='string')e.innerHTML=v});
  $$('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
  const a=t('ann').map(x=>`<span>${x}</span>`).join('');$('#ann').innerHTML=a+a+a;
  const bd=t('band').map(x=>`<span>${x}</span>`).join('');$('#band').innerHTML=bd+bd;
  const ic=['<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z"/>','<rect x="3" y="5" width="13" height="14" rx="2"/><path d="M16 10l5-3v10l-5-3"/>','<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>','<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>'];
  $('#strip').innerHTML=t('strip').map((s,i)=>`<div><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">${ic[i]}</svg><span><b>${s[0]}</b><small>${s[1]}</small></span></div>`).join('');
  $('#steps').innerHTML=t('how').map((s,i)=>`<div class="rv d${i}"><b>0${i+1}</b><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('');
  $('#why').innerHTML=t('why').map((w,i)=>`<div class="rv d${i}"><span class="num">0${i+1}</span><b>${w[0]}</b><p>${w[1]}</p></div>`).join('');
  $('#stTable').innerHTML=`<tr><th>${t('stAge')}</th><th>${t('stH')}</th></tr>`+[['0–3 '+t('mo'),'56–62'],['3–6 '+t('mo'),'62–68'],['6–12 '+t('mo'),'68–80'],['1–2','80–92'],['2–3','92–98'],['3–4','98–104'],['4–5','104–110'],['5–6','110–116'],['6–7','116–122'],['7–8','122–128'],['8–9','128–134'],['9–10','134–140'],['10–12','140–152'],['12–14','152–164'],['14–16','164–170']].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');
  $$('.waLink').forEach(e=>e.href=wa(t('waHi')));
}
function render(){
  staticTexts();hero();stories();cats();cards();filters();apply();drawCart();counts();observe();
  if(cur)fillProduct(cur,true);
}

/* hero */
let si=0,heroTimer;
function hero(){
  const HS=P.filter(p=>p.b.includes('hit')).slice(0,5);if(!HS.length)return;
  $('#pic').innerHTML=HS.map((p,i)=>`<div class="slide${i===si?' on':''}"><img src="${img(p)}" alt="" ${i?'loading="lazy"':'fetchpriority="high"'}></div>`).join('')+`<button class="cap-tag" id="capTag"><b id="capName"></b><small class="ul cap">${t('addQ')}</small></button>`;
  const meta=()=>{$('#count').innerHTML=`0${si+1} <span>/ 0${HS.length}</span>`;$('#capName').textContent=name(HS[si]);const b=$('#bar');b.classList.remove('go');void b.offsetWidth;b.classList.add('go')};
  meta();$('#capTag').onclick=()=>go(HS[si].id);
  clearInterval(heroTimer);heroTimer=setInterval(()=>{const S=$$('.slide');if(!S.length)return;S.forEach(x=>x.classList.remove('out'));S[si].classList.replace('on','out');si=(si+1)%S.length;S[si].classList.add('on');meta()},5000);
}

/* stories */
function stories(){
  $('#storyRow').innerHTML=P.map(p=>`<button class="story${seen.includes(p.id)?' seen':''}" data-id="${p.id}"><div class="ring"><span><img src="${img(p)}" alt="" loading="lazy"></span></div><small>${esc(name(p))}</small></button>`).join('');
  $$('.story').forEach(b=>b.onclick=()=>openStory(P.findIndex(p=>p.id===b.dataset.id)));
}

/* categories */
const CATS=[{k:'girl',f:{who:'girl'}},{k:'boy',f:{who:'boy'}},{k:'baby',f:{who:'baby'}},{k:'teen',f:{who:'teen'}},{k:'dress',f:{type:'dress'}},{k:'jacket',f:{type:'jacket'}}];
function cats(){
  $('#catGrid').innerHTML=CATS.map((c,i)=>{const f={who:'all',age:'all',type:'all',sale:false,fav:false,...c.f};const list=P.filter(p=>match(p,f));const pic=(list.find(p=>p.b.includes('hit'))||list[0]);const nm=t(c.k)||t('types')[c.k];
    return pic?`<button class="cat rvi rv d${i%6}" data-i="${i}"><div class="im"><img src="${img(pic)}" alt="" loading="lazy"></div><div class="n"><b>${nm}</b><small>${list.length} ${t('models')}</small></div></button>`:''}).join('');
  $$('.cat').forEach(b=>b.onclick=()=>{const c=CATS[b.dataset.i];Object.assign(st,{who:'all',age:'all',type:'all',color:'all',season:'all',q:'',sale:false,fav:false},c.f);filters();apply();$('#catalog').scrollIntoView({behavior:'smooth'})});
}

/* cards */
function priceHtml(p){return `<div class="pr">${p.price?(p.old?`<span class="now">${fmt(p.price)}</span><s>${fmt(p.old)}</s>`:fmt(p.price)):`<span class="ask">${t('ask')}</span>`}</div>`}
function badges(p){const s=stockOf(p);let h=p.b.map(b=>`<span class="${b}">${b==='sale'&&p.old?'−'+Math.round((1-p.price/p.old)*100)+'%':BL[L][b]}</span>`).join('');if(p.promo)h+=`<span class="promo">${esc(p.promo)}</span>`;return h}
function leftHtml(p){const s=stockOf(p);if(s===null)return'';if(s<=0)return`<div class="left out">${t('soldOut')}</div>`;if(s<=3)return`<div class="left">${t('left')(s)}</div>`;return''}
function cardHtml(p,small){const s=stockOf(p);return `<a class="card${s===0?' soldout':''}" href="#p/${p.id}" data-id="${p.id}"><div class="ph"><img src="${img(p)}" alt="${esc(name(p))}" loading="lazy">${vid(p)?`<span class="vtag">${ICO.play}</span>`:''}<div class="bdg">${badges(p)}</div><button class="fav${favs.includes(p.id)?' on':''}" data-fav="${p.id}" aria-label="fav">${ICO.heart}</button><span class="add">${t('addQ')}</span></div><div class="info"><div class="t"><h4>${esc(name(p))}</h4>${priceHtml(p)}</div><div class="age">${ageR(p)} ${t('years')} · ${t('types')[p.type]||''}<span class="no">№${pno(p)}</span></div>${leftHtml(p)}</div></a>`}
function bindCards(root){
  root.querySelectorAll('.card').forEach(c=>{
    c.onclick=e=>{if(e.target.closest('[data-fav]'))return;e.preventDefault();go(c.dataset.id)};
    if(!touch&&!saveData){c.onmouseenter=()=>prevOn(c);c.onmouseleave=()=>prevOff(c)}
  });
  root.querySelectorAll('[data-fav]').forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();toggleFav(b.dataset.fav)});
}
function prevOn(c){const p=PM[c.dataset.id];if(!p||!prev(p))return;let v=c.querySelector('video');if(!v){v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.src=prev(p);c.querySelector('.ph').insertBefore(v,c.querySelector('.vtag'));v.addEventListener('playing',()=>v.classList.add('on'))}v.play().catch(()=>{})}
function prevOff(c){const v=c.querySelector('video');if(v){v.pause();v.classList.remove('on')}}
function cards(){
  $('#grid').innerHTML=P.map(p=>cardHtml(p)).join('')+`<div class="empty" id="empty"><b>${t('empty')}</b><small>${t('emptyS')}</small></div>`;
  bindCards($('#grid'));mobilePreview();
}
/* mobile: play the preview of the card closest to the middle of the screen */
let mpObs,mpVis=new Map(),mpCur=null,mpTick;
function mobilePreview(){
  if(!touch||saveData||reduce)return;
  mpObs&&mpObs.disconnect();mpVis.clear();
  mpObs=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting&&e.intersectionRatio>.7?mpVis.set(e.target,1):mpVis.delete(e.target));clearTimeout(mpTick);mpTick=setTimeout(pick,250)},{threshold:[0,.7,1]});
  $$('#grid .card').forEach(c=>mpObs.observe(c));
  function pick(){let best=null,bd=1e9;const mid=innerHeight/2;mpVis.forEach((_,c)=>{if(c.classList.contains('hide'))return;const r=c.getBoundingClientRect();const d=Math.abs(r.top+r.height/2-mid);if(d<bd){bd=d;best=c}});if(best!==mpCur){mpCur&&prevOff(mpCur);mpCur=best;best&&prevOn(best)}}
}
function match(p,s){
  const w=s.who==='all'||(s.who==='teen'?isTeen(p):s.who==='baby'?(p.who==='baby'||p.ages.includes('a0')):(p.who===s.who||p.who==='uni'));
  return w&&(s.age==='all'||p.ages.includes(s.age))&&(s.type==='all'||p.type===s.type)&&(!s.color||s.color==='all'||p.color===s.color)&&(!s.season||s.season==='all'||p.season===s.season||p.season==='all')&&(!s.q||qmatch(p,s.q))&&(!s.sale||p.b.includes('sale'))&&(!s.fav||favs.includes(p.id))}
function filters(){
  const cnt=w=>P.filter(p=>match(p,{...st,who:w})).length;
  $('#tabs').innerHTML=['all','girl','boy','baby','teen'].map(w=>`<button class="tab${st.who===w?' on':''}" data-w="${w}">${t(w)}<sup>${cnt(w)}</sup></button>`).join('');
  $$('.tab').forEach(b=>b.onclick=()=>{st.who=b.dataset.w;filters();apply()});
  const types=[...new Set(P.map(p=>p.type))];
  const cols=Object.keys(CHEX).filter(k=>P.some(p=>p.color===k)),seas=SEAS.filter(k=>P.some(p=>p.season===k));
  const qi=$('#q');if(qi){qi.placeholder=t('searchPh');if(qi.value!==st.q)qi.value=st.q}
  $('#chips').innerHTML=Object.entries(AGES).map(([k,v])=>`<button class="chip${st.age===k?' on':''}" data-k="age" data-v="${k}">${v} ${t('years')}</button>`).join('')+'<span class="sep"></span>'+types.map(k=>`<button class="chip${st.type===k?' on':''}" data-k="type" data-v="${k}">${t('types')[k]||k}</button>`).join('')+'<span class="sep"></span>'+(cols.length>1?cols.map(k=>`<button class="chip${st.color===k?' on':''}" data-k="color" data-v="${k}"><i class="dot" style="background:${CHEX[k]}"></i>${t('colors')[k]}</button>`).join('')+'<span class="sep"></span>':'')+(seas.length>1?seas.map(k=>`<button class="chip${st.season===k?' on':''}" data-k="season" data-v="${k}">${t('seasons')[k]}</button>`).join('')+'<span class="sep"></span>':'')+`<button class="chip sale${st.sale?' on':''}" id="saleChip">${t('onlySale')}</button>`+(favs.length?`<button class="chip${st.fav?' on':''}" id="favChip">♡ ${t('onlyFav')}</button>`:'');
  $$('.chip[data-k]').forEach(c=>c.onclick=()=>{const k=c.dataset.k;st[k]=st[k]===c.dataset.v?'all':c.dataset.v;filters();apply()});
  $('#saleChip').onclick=()=>{st.sale=!st.sale;filters();apply()};
  const fc=$('#favChip');if(fc)fc.onclick=()=>{st.fav=!st.fav;filters();apply()};
}
function apply(){
  let n=0,k=0;
  $$('#grid .card').forEach(c=>{if(match(PM[c.dataset.id],st)){n++;c.classList.remove('hide','pop');void c.offsetWidth;c.style.animationDelay=Math.min(k++,8)*50+'ms';c.classList.add('pop')}else c.classList.add('hide')});
  $('#found').textContent=t('found')(n);$('#empty').style.display=n?'none':'block';
  $('#reset').style.visibility=(st.who+st.age+st.type+st.color+st.season==='allallallallall'&&!st.q&&!st.sale&&!st.fav)?'hidden':'visible';
}
$('#reset').onclick=()=>{Object.assign(st,{who:'all',age:'all',type:'all',color:'all',season:'all',q:'',sale:false,fav:false});filters();apply()};
let qT;$('#q').oninput=e=>{clearTimeout(qT);qT=setTimeout(()=>{st.q=e.target.value.trim();filters();apply()},140)};
$('#q').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.target.blur();$('#grid').scrollIntoView({behavior:'smooth',block:'start'})}};

/* favorites */
function toggleFav(id){const i=favs.indexOf(id);i>=0?favs.splice(i,1):(favs.push(id),toast(t('favAdd')));LS.set('adi_f',favs);
  $$(`[data-fav="${id}"]`).forEach(b=>b.classList.toggle('on',favs.includes(id)));if(cur&&cur.id===id)$('#ppFav').classList.toggle('on',favs.includes(id));counts();filters();if(st.fav)apply();if(drMode==='fav')drawFav()}
function counts(){$('#cnt').textContent=cart.reduce((a,c)=>a+c.q,0);const f=$('#favCnt');f.textContent=favs.length||'';f.classList.toggle('z',!favs.length)}

/* ---------- product page ---------- */
let cur=null,size=null,sizeRaw=null,q=1;
const V=$('#ppVid');
function go(id){window._inapp=true;if(location.hash!=='#p/'+id)location.hash='p/'+id;else route()}
function route(){
  const m=location.hash.match(/^#p\/(.+)$/);
  if(m&&PM[m[1]])openProduct(PM[m[1]]);else if(cur)closeProduct();
}
function openProduct(p){
  const was=!!cur;cur=p;size=null;sizeRaw=null;q=1;
  fillProduct(p);
  if(!was){$('#pp').classList.add('open');document.body.style.overflow='hidden'}
  $('#ppScroll').scrollTop=0;
  V.muted=true;V.poster=img(p);gallery(p);sndIcon();
  if(!seen.includes(p.id)){seen.push(p.id);LS.set('adi_seen',seen);const s=$(`.story[data-id="${p.id}"]`);s&&s.classList.add('seen')}
  loadReviews(p);
}
function fillProduct(p,keep){
  $('#ppB').innerHTML=badges(p);
  $('#ppName').textContent=name(p);
  $('#ppAge').innerHTML=esc(ageR(p)+' '+t('years')+' · '+(t('types')[p.type]||''))+`<span class="no">№${pno(p)}</span>`;
  $('#ppPrice').innerHTML=priceHtml(p);
  $('#ppDesc').textContent=p.d?.[L]||p.d?.kk||'';
  $('#ppFav').classList.toggle('on',favs.includes(p.id));
  const s=stockOf(p),stk=$('#ppStock');
  if(s===null){stk.innerHTML='';stk.className='stock'}
  else if(s<=0){stk.className='stock out';stk.innerHTML=t('soldOut')}
  else{stk.className='stock'+(s<=3?' low':'');stk.innerHTML=`${s<=3?t('left')(s):t('inStock')(s)}<div class="sbar"><b style="width:${Math.min(100,Math.max(8,s*8))}%"></b></div>`}
  const suf=p.sz==='cm'?' см':p.sz==='eu'?'':(L==='kk'?' ж':' л');
  $('#ppSizes').innerHTML=p.sizes.map(z=>{const lbl=/ m$/.test(z)?z.replace(' m',' '+t('mo')):z+suf;const n=p.sbs?(p.sbs[z]??0):null;return`<button class="${lbl===size?'on':''}${n===0?' off':''}" data-z="${esc(z)}" data-l="${esc(lbl)}"${n===0?' disabled':''}>${lbl}${n!==null&&n>0&&n<=2?`<i>${n}</i>`:''}</button>`}).join('');
  $$('#ppSizes button').forEach(b=>b.onclick=()=>{if(b.disabled)return;size=b.dataset.l;sizeRaw=b.dataset.z;$$('#ppSizes button').forEach(x=>x.classList.toggle('on',x===b));sizeStock();buyLink()});
  $('#qv').textContent=q;
  const out=s!==null&&s<=0;
  $('#addCart').style.display=out?'none':'';
  $('#buyNow').innerHTML=out?t('soldOutBtn'):t('buyNow');
  $('#barName').textContent=name(p);$('#barPrice').innerHTML=p.price?fmt(p.price):t('ask');
  $('#barBuy').innerHTML=out?t('soldOutBtn'):t('addCart');
  $('#perks').innerHTML=t('perks').map((x,i)=>`<div>${[ICO.truck,ICO.swap,ICO.chat][i]}<span><b>${x[0]}</b><br>${x[1]}</span></div>`).join('');
  buyLink();
  const rel=related(p);$('#relSec').style.display=rel.length?'':'none';
  $('#rel').innerHTML=rel.map(r=>cardHtml(r)).join('');bindCards($('#rel'));
  if(keep&&revCache[p.id])drawReviews(p,revCache[p.id]);
}
function sizeStock(){const p=cur;if(!p||!p.sbs||sizeRaw==null)return;const n=p.sbs[sizeRaw]??0,stk=$('#ppStock');stk.className='stock'+(n<=3?' low':'');stk.innerHTML=`${n<=3?t('left')(n):t('inStock')(n)}<div class="sbar"><b style="width:${Math.min(100,Math.max(8,n*8))}%"></b></div>`;if(q>n){q=Math.max(1,n);$('#qv').textContent=q;buyLink()}}
function gallery(p){
const vb=$('#vbox');let im=$('#ppImg');if(!im){im=document.createElement('img');im.id='ppImg';im.className='vimg';im.alt='';vb.insertBefore(im,vb.querySelector('.vlabel'))}
let th=$('#ppThumbs');if(!th){th=document.createElement('div');th.id='ppThumbs';th.className='thumbs';vb.appendChild(th)}
const ph=[...new Set([img(p),...(p.photos||[])])],hasV=!!vid(p);
const items=[...(hasV?[{v:1}]:[]),...ph.map(u=>({u}))];
th.innerHTML=items.length>1?items.map((x,i)=>`<button class="${x.v?'tv':''}" data-i="${i}" aria-label="${i+1}"><img src="${esc(x.v?img(p):x.u)}" alt="" loading="lazy"></button>`).join(''):'';
const show=i=>{const x=items[i];$$('#ppThumbs button').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));if(x.v){vb.classList.remove('img');if(V.getAttribute('src')!==vid(p)){V.src=vid(p);V.load()}V.play().catch(()=>$('#vplay').classList.add('on'))}else{V.pause();$('#vplay').classList.remove('on');vb.classList.add('img');im.src=x.u}};
$$('#ppThumbs button').forEach(b=>b.onclick=e=>{e.stopPropagation();show(+b.dataset.i)});
if(!hasV){V.removeAttribute('src');V.load()}
show(0);
}
function related(p){
  const same=x=>x.id!==p.id&&(x.who===p.who||x.who==='uni'||p.who==='uni')&&x.ages.some(a=>p.ages.includes(a));
  const a=P.filter(x=>same(x)&&x.type!==p.type),b=P.filter(x=>same(x)&&x.type===p.type);
  return [...a,...b].slice(0,4);
}
function closeProduct(){cur=null;V.pause();V.removeAttribute('src');V.load();$('#pp').classList.remove('open');$('#ppBar').classList.remove('on');if(!$('.sheet.open'))document.body.style.overflow=''}
$('#ppBack').onclick=()=>{if(window._inapp){window._inapp=false;history.back()}else{history.replaceState(null,'',location.pathname+location.search);closeProduct();$('#catalog').scrollIntoView()}};
addEventListener('hashchange',route);
function lineTxt(p,s,qq){return `• №${pno(p)} ${name(p)} — ${t('msgSize')}: ${s} — ${qq} ${t('msgQty')}${p.price?' — '+fmt(p.price*qq):' ('+t('msgAsk')+')'}`}
function pageUrl(p){return location.href.split('#')[0]+'#p/'+p.id}
function buyLink(){const s=stockOf(cur);$('#buyNow').href=(s!==null&&s<=0)?wa(`${t('msgWait')}\n№${pno(cur)} ${name(cur)}\n${pageUrl(cur)}`):wa(`${t('msgOne')}\n${lineTxt(cur,size||'?',q)}\n${pageUrl(cur)}`)}
$('#qm').onclick=()=>{q=Math.max(1,q-1);$('#qv').textContent=q;buyLink()};
$('#qp').onclick=()=>{const s=cur.sbs&&sizeRaw!=null?(cur.sbs[sizeRaw]??0):stockOf(cur);q=Math.min(s&&s>0?s:20,q+1);$('#qv').textContent=q;buyLink()};
function needSize(e){if(!size){e&&e.preventDefault();const z=$('#ppSizes');z.classList.remove('shake');void z.offsetWidth;z.classList.add('shake');z.scrollIntoView({block:'center',behavior:'smooth'});toast(t('pickSize'));return true}}
$('#buyNow').addEventListener('click',e=>{const s=stockOf(cur);if(!(s!==null&&s<=0))needSize(e)});
function addToCart(){if(needSize())return;const ex=cart.find(c=>c.id===cur.id&&c.s===size);ex?ex.q+=q:cart.push({id:cur.id,s:size,q});LS.set('adi_c3',cart);drawCart();toast(t('added'));const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
$('#addCart').onclick=addToCart;
$('#barBuy').onclick=()=>{const s=stockOf(cur);if(s!==null&&s<=0){$('#buyNow').click();return}addToCart()};
$('#ppFav').onclick=()=>toggleFav(cur.id);
$('#ppShare').onclick=async()=>{const u=pageUrl(cur);try{if(navigator.share){await navigator.share({title:'ADI SHOP — '+name(cur),url:u});return}}catch(e){return}try{await navigator.clipboard.writeText(u);toast(t('copied'))}catch(e){}};
$('#ppSizeTbl').onclick=()=>show('#st',true);
$('#ppStars').onclick=()=>$('#revSec').scrollIntoView({behavior:'smooth'});
/* video controls */
function sndIcon(){$('#snd').innerHTML=V.muted?ICO.mute:ICO.snd}
$('#snd').onclick=e=>{e.stopPropagation();V.muted=!V.muted;sndIcon();if(V.paused)V.play().catch(()=>{})};
$('#vbox').onclick=e=>{if(e.target.closest('.snd,.thumbs'))return;if($('#vbox').classList.contains('img')){$('#lbImg').src=$('#ppImg').src;$('#lb').classList.add('open');return}if(V.paused){V.play();$('#vplay').classList.remove('on')}else{V.pause();$('#vplay').classList.add('on')}};
V.addEventListener('playing',()=>$('#vplay').classList.remove('on'));
V.addEventListener('timeupdate',()=>{if(V.duration)$('#vprog').style.width=(V.currentTime/V.duration*100)+'%'});
new IntersectionObserver(es=>es.forEach(e=>{if(!cur)return;$('#ppBar').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)}),{root:$('#ppScroll')}).observe($('#ppActs'));
new IntersectionObserver(es=>es.forEach(e=>{if(!cur)return;if(!e.isIntersecting&&!V.paused){V.pause();V._auto=1}else if(e.isIntersecting&&V._auto){V._auto=0;V.play().catch(()=>{})}}),{root:$('#ppScroll'),threshold:.15}).observe($('#vbox'));

/* ---------- reviews ---------- */
const revCache={};
const stars=n=>'★★★★★'.slice(0,Math.round(n))+'☆☆☆☆☆'.slice(0,5-Math.round(n));
async function loadReviews(p){
  drawReviews(p,revCache[p.id]||[]);
  if(!SB)return;
  try{const {data}=await SB.from('reviews').select('id,product_id,rating,text,photos,author_name,author_avatar,created_at').eq('product_id',p.id).eq('status','approved').order('created_at',{ascending:false});
    revCache[p.id]=data||[];if(cur&&cur.id===p.id)drawReviews(p,revCache[p.id])}catch(e){}
}
function drawReviews(p,list){
  const n=list.length,avg=n?list.reduce((a,r)=>a+r.rating,0)/n:0;
  $('#ppStars').innerHTML=n?`<b>${stars(avg)}</b> ${t('revOf')(n)}`:'';
  $('#revSum').innerHTML=n?`<b>${avg.toFixed(1)}</b><div><div class="st5">${stars(avg)}</div><small>${t('revOf')(n)}</small></div>`:'';
  $('#revs').innerHTML=n?list.map(r=>{const d=new Date(r.created_at).toLocaleDateString(L==='kk'?'kk-KZ':'ru-RU',{day:'numeric',month:'long',year:'numeric'});const ini=esc((r.author_name||'?').trim()[0]||'?');
    return `<div class="rv-it"><header><div class="who"><div class="ava">${r.author_avatar?`<img src="${esc(r.author_avatar)}" alt="">`:ini}</div><div><b>${esc(r.author_name||'—')}</b><br><small>${d}</small></div></div><span class="st5">${stars(r.rating)}</span></header>${r.text?`<p>${esc(r.text)}</p>`:''}${(r.photos||[]).length?`<div class="ph">${r.photos.map(u=>`<img src="${esc(u)}" alt="" loading="lazy" data-lb>`).join('')}</div>`:''}</div>`}).join('')
   :`<div class="rv-empty"><b>${t('revNone')}</b><small>${t('revNoneS')}</small></div>`;
  $$('[data-lb]').forEach(i=>i.onclick=()=>{$('#lbImg').src=i.src;$('#lb').classList.add('open')});
}
$('#lb').onclick=()=>$('#lb').classList.remove('open');
$('#revBtn').onclick=()=>{if(!user){openAuth(true);return}openRevForm()};
let rfRating=0,rfFiles=[];
function openRevForm(){
  rfRating=0;rfFiles=[];$('#rfText').value='';$('#rfThumbs').innerHTML='';$('#rfAgree').checked=false;
  $('#rfFor').textContent=t('revFor')(name(cur));
  $('#rfRate').innerHTML=[1,2,3,4,5].map(i=>`<button data-r="${i}">★</button>`).join('');
  $$('#rfRate button').forEach(b=>b.onclick=()=>{rfRating=+b.dataset.r;$$('#rfRate button').forEach(x=>x.classList.toggle('on',+x.dataset.r<=rfRating))});
  show('#revForm',true);
}
$('#rfFiles').onchange=e=>{rfFiles=[...e.target.files].slice(0,4);$('#rfThumbs').innerHTML=rfFiles.map(f=>`<img src="${URL.createObjectURL(f)}" alt="">`).join('')};
async function shrink(file){return new Promise(res=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1280/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.toBlob(b=>res(b||file),'image/jpeg',.82)};im.onerror=()=>res(file);im.src=URL.createObjectURL(file)})}
$('#rfSend').onclick=async()=>{
  if(!rfRating){toast(t('revNeedStar'));return}
  if(!SB||!user){toast(t('authSoon'));return}
  const b=$('#rfSend');b.disabled=true;b.style.opacity=.5;
  try{
    const photos=[];
    if(rfFiles.length&&$('#rfAgree').checked){for(const f of rfFiles){const blob=await shrink(f);const path=`${user.id}/${Date.now()}-${Math.random().toString(36).slice(2,7)}.jpg`;const {error}=await SB.storage.from('reviews').upload(path,blob,{contentType:'image/jpeg'});if(!error)photos.push(SB.storage.from('reviews').getPublicUrl(path).data.publicUrl)}}
    const meta=user.user_metadata||{};
    const {error}=await SB.from('reviews').insert({product_id:cur.id,user_id:user.id,rating:rfRating,text:$('#rfText').value.trim().slice(0,1500),photos,author_name:meta.full_name||meta.name||(user.email||'').split('@')[0]||'Гость',author_avatar:meta.avatar_url||meta.picture||null});
    if(error)throw error;hide();toast(t('revSent'));
  }catch(e){console.error(e);toast('Error')}
  b.disabled=false;b.style.opacity=1;
};

/* ---------- auth ---------- */
let afterAuth=false;
function openAuth(then){
  afterAuth=!!then;
  if(user){const m=user.user_metadata||{};const nm=m.full_name||m.name||user.email||'';
    $('#authBody').innerHTML=`<h3 class="serif">${t('hello')}!</h3><div class="me"><div class="ava">${m.avatar_url?`<img src="${esc(m.avatar_url)}" alt="">`:esc(nm[0]||'?')}</div><div><b>${esc(nm)}</b><small>${esc(user.email&&!user.email.endsWith('@tg.adi')?user.email:'')}</small></div></div><button class="btn o" id="logout">${t('logout')}</button>`;
    $('#logout').onclick=async()=>{await SB.auth.signOut();hide()};
  }else{
    $('#authBody').innerHTML=`<h3 class="serif">${t('authH')}</h3><p class="note">${t('authP')}</p><div class="authb"><button class="btn g" id="aG">${ICO.g}<span>${t('authG')}</span></button><button class="btn tg" id="aTg">${ICO.tg}<span>${t('authTg')}</span></button></div><div class="or">${t('authOr')}</div><input type="email" id="aEm" placeholder="email@mail.kz" autocomplete="email"><button class="btn d" id="aEmB">${t('authEmailBtn')}</button>`;
    $('#aG').onclick=async()=>{if(!SB)return toast(t('authSoon'));LS.set('adi_ret',location.hash);await SB.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.href.split('#')[0]}})};
    $('#aTg').onclick=()=>tgLogin();
    $('#aEmB').onclick=async()=>{const em=$('#aEm').value.trim();if(!/^\S+@\S+\.\S+$/.test(em))return $('#aEm').focus();if(!SB)return toast(t('authSoon'));LS.set('adi_ret',location.hash);const {error}=await SB.auth.signInWithOtp({email:em,options:{emailRedirectTo:location.href.split('#')[0]}});if(error){toast(error.message);return}$('#authBody').innerHTML=`<h3 class="serif">✉️</h3><p class="note">${t('authSent')}</p>`};
  }
  show('#auth',true);
}
function tgLogin(){
  if(!SB||!C.TG_BOT)return toast(t('authSoon'));
  LS.set('adi_ret',location.hash);
  const w=open(`https://oauth.telegram.org/auth?bot_id=${C.TG_BOT_ID}&origin=${encodeURIComponent(location.origin)}&return_to=${encodeURIComponent(location.href)}&request_access=write`,'tg','width=550,height=470');
  const onMsg=async e=>{if(e.origin!=='https://oauth.telegram.org')return;let d=e.data;try{d=typeof d==='string'?JSON.parse(d):d}catch(_){return}if(d.event!=='auth_result'||!d.result)return;removeEventListener('message',onMsg);try{w&&w.close()}catch(_){}
    const r=await fetch(`${C.SUPABASE_URL}/functions/v1/tg-auth`,{method:'POST',headers:{'Content-Type':'application/json',apikey:C.SUPABASE_KEY},body:JSON.stringify(d.result)});const j=await r.json();
    if(j.token_hash){await SB.auth.verifyOtp({token_hash:j.token_hash,type:'magiclink'})}else toast('Telegram: error')};
  addEventListener('message',onMsg);
}
$('#accBtn').onclick=()=>openAuth(false);
async function initAuth(){
  if(!SB)return;
  const {data}=await SB.auth.getSession();user=data.session?.user||null;accUi();
  SB.auth.onAuthStateChange((ev,s)=>{user=s?.user||null;accUi();if(ev==='SIGNED_IN'){if($('#auth').classList.contains('open')){hide();if(afterAuth&&cur)setTimeout(openRevForm,350)}const r=LS.get('adi_ret',null);if(r&&!location.hash.startsWith('#p/')){LS.set('adi_ret',null);location.hash=r}}});
}
function accUi(){$('#accDot').classList.toggle('on',!!user)}

/* ---------- cart / favorites drawer ---------- */
let drMode='cart';
function drawCart(){
  counts();if(drMode!=='cart')return;
  $('#drH').textContent=t('cartH');
  if(!cart.length){$('#items').innerHTML=`<div class="cempty"><b>${t('cempty')}</b><small>${t('cemptyS')}</small></div>`;$('#drf').style.display='none';return}
  $('#drf').style.display='grid';
  $('#items').innerHTML=cart.map((c,i)=>{const p=PM[c.id];return `<div class="it"><img src="${img(p)}" alt="" data-go="${p.id}"><div><b>${esc(name(p))}</b><small>${t('msgSize')}: ${esc(c.s)} · ${c.q} ${t('msgQty')}</small><div class="p">${p.price?fmt(p.price*c.q):t('ask')}</div></div><button class="rm" data-i="${i}">✕</button></div>`}).join('');
  $$('#items .rm').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.i,1);LS.set('adi_c3',cart);drawCart()});
  bindGo();
  const sum=cart.reduce((a,c)=>a+(PM[c.id].price||0)*c.q,0),ask=cart.some(c=>!PM[c.id].price);
  $('#tot').textContent=fmt(sum)+(ask?' +':'');$('#totNote').textContent=ask?t('askNote'):'';cartLink();
}
function drawFav(){
  $('#drH').textContent=t('favH');$('#drf').style.display='none';
  $('#items').innerHTML=favs.length?favs.map(id=>{const p=PM[id];return `<div class="it"><img src="${img(p)}" alt="" data-go="${p.id}"><div data-go="${p.id}" style="cursor:pointer"><b>${esc(name(p))}</b><small>${ageR(p)} ${t('years')}</small><div class="p">${p.price?fmt(p.price):t('ask')}</div></div><button class="rm" data-f="${id}">✕</button></div>`}).join(''):`<div class="cempty"><b>${t('fempty')}</b><small>${t('femptyS')}</small></div>`;
  $$('#items [data-f]').forEach(b=>b.onclick=()=>toggleFav(b.dataset.f));bindGo();
}
function bindGo(){$$('#items [data-go]').forEach(e=>{e.style.cursor='pointer';e.onclick=()=>{hide();go(e.dataset.go)}})}
function cartLink(){const sum=cart.reduce((a,c)=>a+(PM[c.id].price||0)*c.q,0),nm=$('#cname').value.trim();
  $('#sendWa').href=wa(`${t('msgHi')}\n\n${cart.map(c=>lineTxt(PM[c.id],c.s,c.q)).join('\n')}\n\n${t('msgTotal')}: ${fmt(sum)}${cart.some(c=>!PM[c.id].price)?' +':''}${nm?`\n${t('msgName')}: ${nm}`:''}`)}
$('#cname').oninput=cartLink;
$('#cartBtn').onclick=()=>{drMode='cart';drawCart();show('#dr',!!cur)};
$('#favBtn').onclick=()=>{drMode='fav';drawFav();show('#dr',!!cur)};

/* ---------- overlays ---------- */
let openEl=null;
function show(s,top){if(openEl)openEl.classList.remove('open');openEl=$(s);openEl.classList.add('open');const o=$('#ov');o.classList.add('open');o.classList.toggle('top',!!top||!!cur);document.body.style.overflow='hidden'}
function hide(){if(openEl)openEl.classList.remove('open');openEl=null;$('#ov').classList.remove('open');if(!cur)document.body.style.overflow=''}
$('#ov').onclick=hide;$$('[data-close]').forEach(b=>b.onclick=hide);
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('#lb').classList.contains('open'))$('#lb').classList.remove('open');else if($('#sv').classList.contains('open'))closeStory();else if(openEl)hide();else if(cur)$('#ppBack').click()});
$('#sizeOpen').onclick=()=>show('#st');
let tt;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2200)}

/* ---------- story viewer ---------- */
let si2=0,svT;const SVV=$('#svVid');
function openStory(i){si2=i;$('#sv').classList.add('open');document.body.style.overflow='hidden';playStory()}
function playStory(){
  const p=P[si2];if(!p)return closeStory();
  $('#svProg').innerHTML=`<i><b id="svBar"></b></i>`;
  $('#svAva').src=img(p);$('#svName').textContent=name(p);
  $('#svCta').innerHTML=`${t('more')} · ${p.price?fmt(p.price):t('ask')} →`;
  SVV.poster=img(p);clearInterval(svT);if(vid(p)){SVV.src=vid(p);SVV.play().catch(()=>{})}else{SVV.removeAttribute('src');SVV.load();const st0=Date.now();svT=setInterval(()=>{const k=(Date.now()-st0)/5000,b=$('#svBar');if(b)b.style.width=Math.min(100,k*100)+'%';if(k>=1){clearInterval(svT);si2++;si2<P.length?playStory():closeStory()}},100)}svSnd();
  if(!seen.includes(p.id)){seen.push(p.id);LS.set('adi_seen',seen);const s=$(`.story[data-id="${p.id}"]`);s&&s.classList.add('seen')}
  const n=P[si2+1];if(n){const l=document.createElement('link');l.rel='preload';l.as='image';l.href=img(n);document.head.appendChild(l)}
}
function svSnd(){$('#svSnd').innerHTML=SVV.muted?ICO.mute:ICO.snd}
function closeStory(){clearInterval(svT);SVV.pause();SVV.removeAttribute('src');SVV.load();$('#sv').classList.remove('open');if(!cur)document.body.style.overflow=''}
SVV.addEventListener('timeupdate',()=>{const b=$('#svBar');if(b&&SVV.duration)b.style.width=(SVV.currentTime/SVV.duration*100)+'%'});
SVV.addEventListener('ended',()=>{si2++;si2<P.length?playStory():closeStory()});
$('#svNext').onclick=()=>{si2++;si2<P.length?playStory():closeStory()};
$('#svPrev').onclick=()=>{if(si2>0){si2--;playStory()}else{SVV.currentTime=0}};
$('#svX').onclick=closeStory;
$('#svSnd').onclick=()=>{SVV.muted=!SVV.muted;svSnd()};
$('#svCta').onclick=()=>{const p=P[si2];closeStory();go(p.id)};
$('#sv').onclick=e=>{if(e.target.id==='sv')closeStory()};
let ty=null;$('#sv').addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});
$('#sv').addEventListener('touchend',e=>{if(ty!==null&&e.changedTouches[0].clientY-ty>90)closeStory();ty=null});
/* hold to pause */
let hold;$('.sv-in').addEventListener('pointerdown',e=>{if(e.target.closest('button:not(.sv-nav)'))return;hold=setTimeout(()=>{SVV.pause();hold='p'},220)});
$('.sv-in').addEventListener('pointerup',()=>{if(hold==='p'){SVV.play().catch(()=>{});setTimeout(()=>hold=null,0)}else clearTimeout(hold)});

/* ---------- misc ---------- */
$$('.lang button').forEach(b=>b.onclick=()=>{L=b.dataset.l;LS.set('adi_l',L);render()});
let io;function observe(){io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv:not(.in),.rvi:not(.in)').forEach(e=>io.observe(e))}
const hdr=$('#hdr');addEventListener('scroll',()=>hdr.classList.toggle('b',scrollY>40),{passive:true});

(async()=>{await load();render();route();initAuth();})();
})();
