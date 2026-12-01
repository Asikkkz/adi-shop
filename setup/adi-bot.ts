// @ts-nocheck
// ADI SHOP Admin — Telegram bot on Supabase Edge Functions (webhook) + Gemini
// Function name: adi-bot   (Verify JWT: OFF)
// Secrets: TELEGRAM_BOT_TOKEN, GEMINI_API_KEY  (optional: GEMINI_MODEL)
import { createClient } from "npm:@supabase/supabase-js@2";

const TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN") || "";
const GKEY = Deno.env.get("GEMINI_API_KEY") || "";
const GMODEL = Deno.env.get("GEMINI_MODEL") || "";
const SB_URL = Deno.env.get("SUPABASE_URL");
function svcKey() {
  try { const j = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); const v = j.default || Object.values(j)[0]; if (v) return v; } catch (_) {}
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
}
const sb = createClient(SB_URL, svcKey(), { auth: { persistSession: false } });
const FN_URL = SB_URL + "/functions/v1/adi-bot";
const SITE = "https://asikkkz.github.io/adi-shop/";
const BOT_USER = "adishop_admin_bot";
const API = "https://api.telegram.org/bot" + TOKEN;
const BUCKET = "products";
const PAGE = 8;

/* ================= i18n ================= */
const WHO = { ru: { girl: "Девочкам", boy: "Мальчикам", baby: "Малышам", uni: "Всем" }, kk: { girl: "Қыздарға", boy: "Ұлдарға", baby: "Сәбилерге", uni: "Барлығына" } };
const TYPES = { ru: { troika: "Тройка", dvoika: "Двойка", jacket: "Верхняя одежда", dress: "Платье", set: "Комплект", pants: "Штаны" }, kk: { troika: "Тройка", dvoika: "Двойка", jacket: "Сырт киім", dress: "Көйлек", set: "Жиынтық", pants: "Шалбар" } };
const BDG = { ru: { hit: "Хит", new: "Новинка", sale: "Sale" }, kk: { hit: "Хит", new: "Жаңа", sale: "Sale" } };
const UNIT = { ru: { cm: "см", y: "лет", eu: "EU", m: "мес" }, kk: { cm: "см", y: "жас", eu: "EU", m: "ай" } };
const AGES = { a0: [0, 1], a1: [1, 4], a4: [4, 8], a8: [8, 12], a12: [12, 16] };

const T = {
  ru: {
    mNew: "➕ Новый товар", mProducts: "📦 Товары", mReviews: "⭐ Отзывы", mSummary: "📊 Сводка", mLang: "🌐 Язык", mAdmins: "👑 Админы",
    notAdmin: "Этот бот только для админов ADI SHOP. Если вам дали ссылку-приглашение — откройте её ещё раз и нажмите «Start».",
    badCode: "Ссылка-приглашение недействительна или уже использована. Попросите новую.",
    chooseLang: "Бот тілін таңдаңыз / Выберите язык бота",
    welcome: "Готово, вы админ ADI SHOP ✅\n\n<b>Как добавить товар:</b> пришлите фото и видео (можно альбомом), потом напишите или наговорите голосом всё про товар — что это, цена, размеры, сколько штук. Я сам разберу и покажу карточку, а непонятное переспрошу.\n\n<b>Быстро поменять остаток:</b> «Тройка люкс 5» или «Тройка люкс 120 3».\n<b>Скидка, цена, скрыть:</b> просто напишите, например «на твидовое платье скидка 20%».\n\nМеню внизу 👇",
    menu: "Меню 👇",
    newHint: "Пришлите фото и видео товара 📸 Можно сразу альбомом. Потом напишите или наговорите голосом: что это, цена, размеры, сколько штук.",
    got: (p, v) => `📥 Принято: ${p} фото${v ? `, ${v} видео` : ""}.\nТеперь напишите или наговорите голосом про товар: что это, цена, размеры, сколько штук.`,
    bParsePhoto: "🤖 Разобрать по фото", bForm: "📋 Заполнить пошагово", bCancel: "✖️ Отмена",
    thinking: "🤖 Разбираю…", aiFail: "Нейросеть сейчас не ответила 😕 Давайте заполним пошагово.", voiceFail: "Не разобрал голосовое 😕 Напишите текстом.",
    bigVideo: "⚠️ Видео больше 20 МБ — Telegram не даёт ботам скачивать такие файлы. Отправьте покороче или сжатое.",
    draft: "🆕 <b>Черновик товара</b>", ask: "Цена по запросу", sizes: "Размеры", total: "всего", pcs: "шт", noSbs: "по размерам не указано", years: "лет", hiddenMark: "🙈 скрыт с сайта",
    bName: "✏️ Название", bPrice: "💰 Цена", bSizes: "📏 Размеры и остаток", bWho: "👧 Для кого", bType: "🏷 Тип", bBadges: "🔥 Метки", bDesc: "📝 Описание", bReparse: "🔁 Разобрать заново", bPublish: "🚀 Выложить на сайт",
    needPhoto: "Нужно хотя бы одно фото 📸 Пришлите его сюда.", needName: "У товара нет названия — нажмите «✏️ Название».",
    publishing: "⏳ Загружаю фото и видео на сайт…", published: "✅ <b>Выложено на сайт!</b>", openSite: "🌐 Открыть на сайте", manage: "⚙️ Управлять",
    fName: "Напишите название (можно на одном языке — второй переведу сам).", fPrice: "Напишите цену цифрами, например 8990. «0» — цена по запросу.",
    fSizes: "Напишите размеры и сколько штук, например: «110-140 по 2» или «120-3, 130-1, 140-0».", fDesc: "Напишите описание или что в нём поменять.", fEdit: "Напишите новое название/описание или что в нём поменять.",
    voice: " Можно голосом 🎙", whoQ: "Для кого?", typeQ: "Какой тип?", badgesQ: "Отметьте метки и нажмите «Готово»:", done: "✅ Готово", other: "✍️ Другое", writeAnswer: "Напишите ответ (можно голосом 🎙)",
    cancelled: "Отменил 👌", draftExists: "Есть незаконченный черновик. Что делаем?", bRestart: "🗑 Начать заново", bBack: "↩️ К черновику",
    s1: "1/6 · Как называется товар?", s2: "2/6 · Цена? (0 — по запросу)", s3: "3/6 · Размеры? Например: 110-140, или 1-5 лет, или 110,120,130",
    s4: "4/6 · Сколько штук каждого размера? Одно число — для всех, или «110-2, 120-3»", s5: "5/6 · Для кого?", s6: "6/6 · Какой тип?",
    badNum: "Не понял число, напишите цифрами 🙏", badSizes: "Не понял размеры, пример: 110-140 или 110,120,130",
    list: (n, p, pp) => `📦 <b>Товары: ${n}</b> · стр. ${p}/${pp}\nНажмите на товар:`, bSearch: "🔍 Поиск", searchQ: "Напишите часть названия:", notFound: "Ничего не нашёл 🤷",
    pPrice: "💰 Цена", pDisc: "🏷 Скидка", pStock: "📏 Остаток", pEdit: "✏️ Название/описание", pMedia: "📷 Добавить фото/видео", pHide: "🙈 Скрыть", pShow: "👁 Показать", pDel: "🗑 Удалить", pList: "◀️ К списку",
    discQ: (cur) => `🏷 Какую скидку поставить? Сейчас: ${cur}`, noDisc: "без скидки", discRm: "❌ Убрать скидку", discOwn: "✍️ Своя", discAsk: "Напишите скидку в % (например 15) или новую цену (например 6990).",
    needPrice: "Сначала укажите цену товара 💰",
    stockMenu: (n) => `📏 Остаток «${n}». Нажмите на размер:`, stockNull: (t) => `По размерам ещё не заполнено (сейчас всего ${t} шт).\nНапишите остатки одним сообщением, например: <code>120-2, 130-1, 140-0</code>`,
    stockAll: "✍️ Написать всё сразу", stockTotal: "🔢 Только общее число", sizeQ: (s) => `Сколько осталось размера ${s}?`, totalQ: "Сколько всего штук осталось?",
    saved: "✅ Сохранено", undo: "↩️ Отменить", undone: "↩️ Вернул как было",
    delQ: (n) => `Точно удалить «${n}» с сайта навсегда? Отзывы к нему тоже удалятся.\nЕсли товар просто закончился — лучше «🙈 Скрыть».`, delYes: "🗑 Да, удалить", deleted: "🗑 Удалено",
    hidOk: "🙈 Скрыт с сайта", shownOk: "👁 Снова на сайте", mediaQ: "Пришлите фото/видео для этого товара. Когда закончите — нажмите «Готово».", mediaAdded: (n) => `📷 Добавлено к товару: ${n}`,
    pickSize: (n, q) => `«${n}»: какому размеру поставить ${q} шт?`, totalBtn: "🔢 Общий остаток", stockSet: (n, w, q) => `✅ «${n}»${w ? ` — ${w}` : ""}: остаток ${q} шт`,
    unknown: "Не понял 🤔 Чтобы добавить товар — пришлите его фото. Остальное — кнопками в меню.", manyFound: "Нашёл несколько, выберите:",
    low: "⚠️ <b>Мало осталось</b>", out: "❌ <b>Закончилось</b>",
    newRev: "⭐ <b>Новый отзыв</b>", prod: "Товар", author: "Автор", approve: "✅ Опубликовать", reject: "❌ Отклонить", approved: "✅ Опубликован", rejected: "❌ Отклонён", noPending: "Нет отзывов на проверке ✨", pendingN: (n) => `Отзывов на проверке: ${n}`,
    sumT: "📊 <b>Сводка ADI SHOP</b>", morning: "☀️ <b>Доброе утро! Сводка на сегодня</b>", onSite: (n, h) => `На сайте: ${n} товаров${h ? ` (скрыто ${h})` : ""}`,
    outL: "❌ Закончились", lowL: "⚠️ Мало осталось", revWait: (n) => `⭐ Отзывов ждёт проверки: ${n}`, allGood: "Всё в наличии 👍", toRev: "⭐ К отзывам",
    admT: "👑 <b>Админы</b>", mainR: "главный", invBtn: "➕ Пригласить админа", invMsg: (l) => `Одноразовая ссылка-приглашение (действует 3 дня):\n${l}\n\nПерешлите её человеку — он откроет, нажмёт «Start» и станет админом.`,
    invRm: "🗑 Отозвать ссылку", invRemoved: "Ссылка отозвана", invList: "Активные ссылки", rmQ: (n) => `Забрать доступ у ${n}?`, rmYes: "Да, забрать", rmDone: "Доступ закрыт", kicked: "Ваш доступ к боту ADI SHOP закрыт.",
    newAdmin: (n) => `✅ ${n} теперь админ бота`, onlyMain: "Это только для главного админа", langSet: "Язык: русский 🇷🇺", added: (w, n) => `🆕 ${w} выложил(а) на сайт: <b>${n}</b>`,
    qAnswered: "👌", heard: (t) => `🎙 <i>${t}</i>`,
  },
  kk: {
    mNew: "➕ Жаңа тауар", mProducts: "📦 Тауарлар", mReviews: "⭐ Пікірлер", mSummary: "📊 Есеп", mLang: "🌐 Тіл", mAdmins: "👑 Әкімшілер",
    notAdmin: "Бұл бот тек ADI SHOP әкімшілеріне арналған. Сізге шақыру сілтемесі берілсе — соны қайта ашып, «Start» басыңыз.",
    badCode: "Шақыру сілтемесі жарамсыз немесе бұрын қолданылған. Жаңасын сұраңыз.",
    chooseLang: "Бот тілін таңдаңыз / Выберите язык бота",
    welcome: "Дайын, сіз ADI SHOP әкімшісісіз ✅\n\n<b>Тауар қосу:</b> фото мен видеоны жіберіңіз (альбоммен болады), сосын тауар туралы бәрін жазыңыз немесе дауыспен айтыңыз — не екені, бағасы, размерлері, неше дана. Мен өзім талдап, карточкасын көрсетемін, түсініксізін қайта сұраймын.\n\n<b>Қалдықты тез өзгерту:</b> «Люкс тройка 5» немесе «Люкс тройка 120 3».\n<b>Жеңілдік, баға, жасыру:</b> жай жазыңыз, мысалы «твид көйлекке 20% жеңілдік».\n\nМәзір төменде 👇",
    menu: "Мәзір 👇",
    newHint: "Тауардың фото мен видеосын жіберіңіз 📸 Альбоммен бірден жіберуге болады. Сосын не екенін, бағасын, размерлерін, санын жазыңыз немесе дауыспен айтыңыз.",
    got: (p, v) => `📥 Қабылданды: ${p} фото${v ? `, ${v} видео` : ""}.\nЕнді тауар туралы жазыңыз немесе дауыспен айтыңыз: не екені, бағасы, размерлері, неше дана.`,
    bParsePhoto: "🤖 Фотодан талдау", bForm: "📋 Қадаммен толтыру", bCancel: "✖️ Болдырмау",
    thinking: "🤖 Талдап жатырмын…", aiFail: "Нейрожелі қазір жауап бермеді 😕 Қадаммен толтырайық.", voiceFail: "Дауыстық хабарды түсінбедім 😕 Мәтінмен жазыңыз.",
    bigVideo: "⚠️ Видео 20 МБ-тан үлкен — Telegram ботқа мұндай файлды жүктеуге рұқсат бермейді. Қысқарақ не сығылған нұсқасын жіберіңіз.",
    draft: "🆕 <b>Тауар жобасы</b>", ask: "Бағасы сұрау бойынша", sizes: "Размерлер", total: "барлығы", pcs: "дана", noSbs: "размер бойынша көрсетілмеген", years: "жас", hiddenMark: "🙈 сайттан жасырылған",
    bName: "✏️ Атауы", bPrice: "💰 Бағасы", bSizes: "📏 Размер мен қалдық", bWho: "👧 Кімге", bType: "🏷 Түрі", bBadges: "🔥 Белгілер", bDesc: "📝 Сипаттама", bReparse: "🔁 Қайта талдау", bPublish: "🚀 Сайтқа шығару",
    needPhoto: "Кемінде бір фото керек 📸 Осында жіберіңіз.", needName: "Тауардың атауы жоқ — «✏️ Атауы» батырмасын басыңыз.",
    publishing: "⏳ Фото мен видеоны сайтқа жүктеп жатырмын…", published: "✅ <b>Сайтқа шықты!</b>", openSite: "🌐 Сайтта ашу", manage: "⚙️ Басқару",
    fName: "Атауын жазыңыз (бір тілде жазсаңыз болады — екіншісіне өзім аударамын).", fPrice: "Бағасын цифрмен жазыңыз, мысалы 8990. «0» — бағасы сұрау бойынша.",
    fSizes: "Размерлер мен санын жазыңыз, мысалы: «110-140 әрқайсысы 2» немесе «120-3, 130-1, 140-0».", fDesc: "Сипаттамасын немесе ондағы өзгерісті жазыңыз.", fEdit: "Жаңа атауын/сипаттамасын немесе нені өзгерту керегін жазыңыз.",
    voice: " Дауыспен де болады 🎙", whoQ: "Кімге арналған?", typeQ: "Қандай түрі?", badgesQ: "Белгілерді таңдап, «Дайын» басыңыз:", done: "✅ Дайын", other: "✍️ Басқа", writeAnswer: "Жауабын жазыңыз (дауыспен де болады 🎙)",
    cancelled: "Тоқтаттым 👌", draftExists: "Аяқталмаған тауар жобасы бар. Не істейміз?", bRestart: "🗑 Жаңадан бастау", bBack: "↩️ Жобаға оралу",
    s1: "1/6 · Тауардың атауы қандай?", s2: "2/6 · Бағасы? (0 — сұрау бойынша)", s3: "3/6 · Размерлері? Мысалы: 110-140, немесе 1-5 жас, немесе 110,120,130",
    s4: "4/6 · Әр размерден неше дана? Бір сан — барлығына, немесе «110-2, 120-3»", s5: "5/6 · Кімге арналған?", s6: "6/6 · Түрі қандай?",
    badNum: "Санды түсінбедім, цифрмен жазыңыз 🙏", badSizes: "Размерлерді түсінбедім, мысалы: 110-140 немесе 110,120,130",
    list: (n, p, pp) => `📦 <b>Тауарлар: ${n}</b> · ${p}/${pp} бет\nТауарды басыңыз:`, bSearch: "🔍 Іздеу", searchQ: "Атауының бір бөлігін жазыңыз:", notFound: "Ештеңе таппадым 🤷",
    pPrice: "💰 Бағасы", pDisc: "🏷 Жеңілдік", pStock: "📏 Қалдық", pEdit: "✏️ Атауы/сипаттамасы", pMedia: "📷 Фото/видео қосу", pHide: "🙈 Жасыру", pShow: "👁 Көрсету", pDel: "🗑 Жою", pList: "◀️ Тізімге",
    discQ: (cur) => `🏷 Қандай жеңілдік қоямыз? Қазір: ${cur}`, noDisc: "жеңілдіксіз", discRm: "❌ Жеңілдікті алып тастау", discOwn: "✍️ Өзіңіз жазу", discAsk: "Жеңілдікті %-бен (мысалы 15) немесе жаңа бағаны (мысалы 6990) жазыңыз.",
    needPrice: "Алдымен тауардың бағасын көрсетіңіз 💰",
    stockMenu: (n) => `📏 «${n}» қалдығы. Размерді басыңыз:`, stockNull: (t) => `Размер бойынша әлі толтырылмаған (қазір барлығы ${t} дана).\nҚалдықтарды бір хабармен жазыңыз, мысалы: <code>120-2, 130-1, 140-0</code>`,
    stockAll: "✍️ Бәрін бірден жазу", stockTotal: "🔢 Тек жалпы сан", sizeQ: (s) => `${s} размерінен неше дана қалды?`, totalQ: "Барлығы неше дана қалды?",
    saved: "✅ Сақталды", undo: "↩️ Қайтару", undone: "↩️ Бұрынғыдай қайтардым",
    delQ: (n) => `«${n}» сайттан біржола жойылсын ба? Оған жазылған пікірлер де өшеді.\nТауар жай таусылса — «🙈 Жасыру» дұрысырақ.`, delYes: "🗑 Иә, жою", deleted: "🗑 Жойылды",
    hidOk: "🙈 Сайттан жасырылды", shownOk: "👁 Қайта сайтта", mediaQ: "Осы тауарға фото/видео жіберіңіз. Біткен соң «Дайын» басыңыз.", mediaAdded: (n) => `📷 Тауарға қосылды: ${n}`,
    pickSize: (n, q) => `«${n}»: ${q} дананы қай размерге қоямыз?`, totalBtn: "🔢 Жалпы қалдық", stockSet: (n, w, q) => `✅ «${n}»${w ? ` — ${w}` : ""}: қалдық ${q} дана`,
    unknown: "Түсінбедім 🤔 Тауар қосу үшін фотосын жіберіңіз. Қалғаны — мәзірдегі батырмалармен.", manyFound: "Бірнешеуін таптым, таңдаңыз:",
    low: "⚠️ <b>Аз қалды</b>", out: "❌ <b>Таусылды</b>",
    newRev: "⭐ <b>Жаңа пікір</b>", prod: "Тауар", author: "Авторы", approve: "✅ Жариялау", reject: "❌ Қабылдамау", approved: "✅ Жарияланды", rejected: "❌ Қабылданбады", noPending: "Тексеруді күтіп тұрған пікір жоқ ✨", pendingN: (n) => `Тексерудегі пікірлер: ${n}`,
    sumT: "📊 <b>ADI SHOP есебі</b>", morning: "☀️ <b>Қайырлы таң! Бүгінгі есеп</b>", onSite: (n, h) => `Сайтта: ${n} тауар${h ? ` (жасырылған ${h})` : ""}`,
    outL: "❌ Таусылғандар", lowL: "⚠️ Аз қалғандар", revWait: (n) => `⭐ Тексеруді күтетін пікір: ${n}`, allGood: "Бәрі бар 👍", toRev: "⭐ Пікірлерге",
    admT: "👑 <b>Әкімшілер</b>", mainR: "бас", invBtn: "➕ Әкімші шақыру", invMsg: (l) => `Бір реттік шақыру сілтемесі (3 күн жарамды):\n${l}\n\nОны адамға жіберіңіз — ашып, «Start» басқан соң әкімші болады.`,
    invRm: "🗑 Сілтемені жою", invRemoved: "Сілтеме жойылды", invList: "Белсенді сілтемелер", rmQ: (n) => `${n} рұқсатын алып тастаймыз ба?`, rmYes: "Иә, алып тастау", rmDone: "Рұқсат жабылды", kicked: "ADI SHOP ботына рұқсатыңыз жабылды.",
    newAdmin: (n) => `✅ ${n} енді бот әкімшісі`, onlyMain: "Бұл тек бас әкімшіге арналған", langSet: "Тіл: қазақша 🇰🇿", added: (w, n) => `🆕 ${w} сайтқа шығарды: <b>${n}</b>`,
    qAnswered: "👌", heard: (t) => `🎙 <i>${t}</i>`,
  },
};
const MENU_KEYS = ["mNew", "mProducts", "mReviews", "mSummary", "mLang", "mAdmins"];

/* ================= utils ================= */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const money = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₸";
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json" } });
function b64(buf) {
  const u = new Uint8Array(buf); let s = "";
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
  return btoa(s);
}
async function sha(s) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function rnd(n = 10) {
  const a = "abcdefghjkmnpqrstuvwxyz23456789"; const r = crypto.getRandomValues(new Uint8Array(n));
  return [...r].map((x) => a[x % a.length]).join("");
}
const norm = (s) => String(s || "").toLowerCase().replace(/ё/g, "е").replace(/[«»"'.,!?()\-–—:;/]/g, " ").replace(/\s+/g, " ").trim();
const num = (s) => { const m = String(s).replace(/\s/g, "").replace(",", ".").match(/^(\d+(?:\.\d+)?)(к|k|мың)?/i); if (!m) return null; let n = parseFloat(m[1]); if (m[2]) n *= 1000; return Math.round(n); };

/* ================= telegram ================= */
async function tg(method, params = {}) {
  const r = await fetch(`${API}/${method}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(params) });
  const j = await r.json().catch(() => ({}));
  if (!j.ok && !/message is not modified/.test(j.description || "")) console.error("TG", method, j.description);
  return j;
}
const kb = (rows) => ({ inline_keyboard: rows.filter((r) => r && r.length) });
const btn = (text, data) => ({ text, callback_data: data });
const urlBtn = (text, url) => ({ text, url });
async function send(chat, text, markup, extra = {}) {
  const j = await tg("sendMessage", { chat_id: chat, text, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: markup, ...extra });
  return j.result;
}
async function sendCard(chat, photo, text, markup) {
  if (photo) {
    const j = await tg("sendPhoto", { chat_id: chat, photo, caption: text, parse_mode: "HTML", reply_markup: markup });
    if (j.ok) return { id: j.result.message_id, photo: true };
  }
  const m = await send(chat, text, markup);
  return { id: m?.message_id, photo: false };
}
async function editCard(chat, msgId, isPhoto, text, markup) {
  const j = isPhoto
    ? await tg("editMessageCaption", { chat_id: chat, message_id: msgId, caption: text, parse_mode: "HTML", reply_markup: markup })
    : await tg("editMessageText", { chat_id: chat, message_id: msgId, text, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: markup });
  return j.ok || /not modified/.test(j.description || "");
}
const typing = (chat) => tg("sendChatAction", { chat_id: chat, action: "typing" });
async function fileBytes(fileId) {
  const j = await tg("getFile", { file_id: fileId });
  if (!j.ok) throw new Error("getFile: " + j.description);
  const r = await fetch(`https://api.telegram.org/file/bot${TOKEN}/${j.result.file_path}`);
  if (!r.ok) throw new Error("download " + r.status);
  return { buf: await r.arrayBuffer(), path: j.result.file_path };
}

/* ================= db helpers ================= */
async function getAdmin(id) { const { data, error } = await sb.from("bot_admins").select("*").eq("tg_id", id).maybeSingle(); if (error) console.error("getAdmin", error); return data; }
async function allAdmins() { const { data } = await sb.from("bot_admins").select("*").order("created_at"); return data || []; }
async function getState(id) { const { data } = await sb.from("bot_state").select("*").eq("tg_id", id).maybeSingle(); return data || { mode: null, data: {} }; }
async function setState(id, mode, data = {}) { await sb.from("bot_state").upsert({ tg_id: id, mode, data, updated_at: new Date().toISOString() }); }
const clearState = (id) => setState(id, null, {});
async function getDraft(id) { const { data } = await sb.from("bot_drafts").select("*").eq("tg_id", id).maybeSingle(); return data; }
async function saveDraft(id, patch) { await sb.from("bot_drafts").upsert({ tg_id: id, ...patch, updated_at: new Date().toISOString() }); }
async function clearDraft(id) { await sb.from("bot_drafts").delete().eq("tg_id", id); }
async function kvGet(k) { const { data } = await sb.from("bot_kv").select("value").eq("key", k).maybeSingle(); return data?.value ?? null; }
async function kvSet(k, v) { await sb.from("bot_kv").upsert({ key: k, value: v }); }
async function getProduct(id) { const { data } = await sb.from("products").select("*").eq("id", id).maybeSingle(); return data; }
async function allProducts() { const { data } = await sb.from("products").select("*").order("sort"); return data || []; }

/* ================= product model ================= */
const P_TYPES = ["troika", "dvoika", "jacket", "dress", "set", "pants"];
const COLORS = ["white", "beige", "brown", "grey", "black", "pink", "red", "blue", "green", "yellow", "purple", "multi"];
const SEASONS = ["warm", "demi", "summer", "all"];
const COLOR_L = {
  ru: { white: "белый", beige: "бежевый", brown: "коричневый", grey: "серый", black: "чёрный", pink: "розовый", red: "красный", blue: "синий", green: "зелёный", yellow: "жёлтый", purple: "фиолетовый", multi: "разноцветный" },
  kk: { white: "ақ", beige: "бежевый", brown: "қоңыр", grey: "сұр", black: "қара", pink: "қызғылт", red: "қызыл", blue: "көк", green: "жасыл", yellow: "сары", purple: "күлгін", multi: "түрлі түсті" },
};
const SEASON_L = { ru: { warm: "тёплое", demi: "демисезон", summer: "летнее", all: "всесезон" }, kk: { warm: "жылы", demi: "демисезон", summer: "жазғы", all: "маусымсыз" } };
const SEASON_I = { warm: "❄️", demi: "🍂", summer: "☀️", all: "🔄" };
const pnum = (p) => String(parseInt(p.id, 10));
function matchNum(text) {
  const s = " " + text.toLowerCase() + " ";
  const m = s.match(/(?:№|#|n°)\s*(\d{1,3})/) || s.match(/\s(?:номер|нөмір)\S*\s*(\d{1,3})(?=\s)/) || s.match(/\s(\d{1,3})\s*-?\s*(?:ші|шы|нөмір\S*|номер\S*)(?=\s)/);
  return m ? { n: +m[1], raw: m[0] } : null;
}
function agesFromSizes(sizes, unit) {
  const s = new Set();
  for (const z of sizes || []) {
    const n = parseFloat(String(z));
    if (unit === "m") { s.add("a0"); continue; }
    if (unit === "eu") { s.add("a12"); continue; }
    if (isNaN(n)) continue;
    if (unit === "cm") s.add(n <= 80 ? "a0" : n <= 104 ? "a1" : n <= 128 ? "a4" : n <= 152 ? "a8" : "a12");
    else s.add(n < 1 ? "a0" : n < 4 ? "a1" : n < 8 ? "a4" : n < 12 ? "a8" : "a12");
  }
  const r = ["a0", "a1", "a4", "a8", "a12"].filter((a) => s.has(a));
  return r.length ? r : ["a4"];
}
function guessUnit(sizes) {
  const ns = sizes.map((x) => parseFloat(x)).filter((x) => !isNaN(x));
  if (sizes.some((x) => /m$/.test(x))) return "m";
  if (!ns.length) return "y";
  const mx = Math.max(...ns);
  return mx >= 50 ? "cm" : mx >= 30 ? "eu" : "y";
}
function sbsSum(o) { return o ? Object.values(o).reduce((a, b) => a + (+b || 0), 0) : null; }
function normP(p) {
  p = { ...p };
  p.who = ["girl", "boy", "baby", "uni"].includes(p.who) ? p.who : "uni";
  p.type = P_TYPES.includes(p.type) ? p.type : "set";
  p.price = p.price ? Math.round(+p.price) || null : null;
  p.old_price = p.old_price && p.price && +p.old_price > p.price ? Math.round(+p.old_price) : null;
  p.badges = [...new Set((p.badges || []).filter((b) => ["hit", "new", "sale"].includes(b)))];
  if (p.old_price && !p.badges.includes("sale")) p.badges.push("sale");
  if (!p.old_price) p.badges = p.badges.filter((b) => b !== "sale");
  p.sizes = (p.sizes || []).map(String).filter(Boolean);
  p.size_unit = ["cm", "y", "eu", "m"].includes(p.size_unit) ? p.size_unit : guessUnit(p.sizes);
  if (Array.isArray(p.stock_by_size)) p.stock_by_size = p.stock_by_size.length ? Object.fromEntries(p.stock_by_size.map((x) => [String(x.size), Math.max(0, +x.qty || 0)])) : null;
  if (p.stock_by_size && typeof p.stock_by_size === "object") {
    for (const z of Object.keys(p.stock_by_size)) if (!p.sizes.includes(z)) p.sizes.push(z);
    for (const z of p.sizes) if (!(z in p.stock_by_size)) p.stock_by_size[z] = 0;
    if (!Object.keys(p.stock_by_size).length) p.stock_by_size = null;
  } else p.stock_by_size = null;
  if (p.stock_by_size) {
    const o = {}; for (const z of p.sizes) o[z] = p.stock_by_size[z] ?? 0; p.stock_by_size = o;
    p.stock = sbsSum(o);
  } else p.stock = p.stock_total ?? p.stock ?? 0;
  delete p.stock_total;
  p.name_kk = (p.name_kk || p.name_ru || "").trim(); p.name_ru = (p.name_ru || p.name_kk || "").trim();
  p.promo = p.promo ? String(p.promo).slice(0, 20) : null;
  p.color = COLORS.includes(p.color) ? p.color : null;
  p.season = SEASONS.includes(p.season) ? p.season : null;
  p.tags = p.tags ? String(p.tags).toLowerCase().replace(/[,;]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 240) || null : null;
  return p;
}
const pName = (p, L) => (L === "kk" ? p.name_kk || p.name_ru : p.name_ru || p.name_kk) || "—";
function ageRange(ages) {
  const a = (ages || []).map((x) => AGES[x]).filter(Boolean); if (!a.length) return "";
  return Math.min(...a.map((x) => x[0])) + "–" + Math.max(...a.map((x) => x[1]));
}
function sizeLbl(z, unit, L) { return unit === "m" ? z.replace(/ m$/, " " + UNIT[L].m) : z; }
function stockLine(p, L) {
  const t = T[L], u = UNIT[L][p.size_unit] || "";
  if (!p.sizes?.length) return `📦 ${t.total} ${p.stock ?? 0} ${t.pcs}`;
  if (p.stock_by_size) {
    const parts = p.sizes.map((z) => { const q = p.stock_by_size[z] ?? 0; return `${sizeLbl(z, p.size_unit, L)} — ${q === 0 ? "<s>0</s>" : q <= 1 ? q + "❗" : q}`; });
    return `📏 ${t.sizes} (${u}): ${parts.join(", ")}\n📦 ${t.total} ${p.stock} ${t.pcs}`;
  }
  return `📏 ${t.sizes} (${u}): ${p.sizes.map((z) => sizeLbl(z, p.size_unit, L)).join(", ")}\n📦 ${t.total} ${p.stock ?? 0} ${t.pcs} (${t.noSbs})`;
}
function cardText(p, L, o = {}) {
  const t = T[L], other = L === "kk" ? p.name_ru : p.name_kk;
  const lines = [];
  lines.push(o.draft ? t.draft : (p.hidden ? `${t.hiddenMark} · №${pnum(p)}` : `🌐 №${pnum(p)}`));
  lines.push(`<b>${esc(pName(p, L))}</b>` + (other && other !== pName(p, L) ? `\n<i>${esc(other)}</i>` : ""));
  lines.push(p.price ? `💰 <b>${money(p.price)}</b>` + (p.old_price ? ` <s>${money(p.old_price)}</s> −${Math.round((1 - p.price / p.old_price) * 100)}%` : "") : `💰 ${t.ask}`);
  const ages = p.ages || agesFromSizes(p.sizes, p.size_unit);
  lines.push(`👤 ${WHO[L][p.who] || p.who} · ${TYPES[L][p.type] || p.type} · ${ageRange(ages)} ${t.years}`);
  if (p.color || p.season) lines.push([p.color ? `🎨 ${COLOR_L[L][p.color]}` : "", p.season ? `${SEASON_I[p.season]} ${SEASON_L[L][p.season]}` : ""].filter(Boolean).join(" · "));
  lines.push(stockLine(p, L));
  const b = (p.badges || []).map((x) => BDG[L][x]).join(", ");
  if (b || p.promo) lines.push(`🔥 ${b}${p.promo ? (b ? " · " : "") + "🎁 " + esc(p.promo) : ""}`);
  let d = L === "kk" ? p.desc_kk || p.desc_ru : p.desc_ru || p.desc_kk;
  if (o.media) lines.push(`📷 ${o.media.p} · 🎬 ${o.media.v}`);
  let txt = lines.join("\n");
  if (d) { const room = 1000 - txt.length - 10; if (room > 40) txt += `\n\n📝 ${esc(d.length > room ? d.slice(0, room - 1) + "…" : d)}`; }
  return txt;
}
function productPhoto(p) { return p.image_url || `${SITE}img/${p.id}.jpg`; }

/* ================= Gemini ================= */
const MODELS = [...new Set([GMODEL, "gemini-3.8-flash", "gemini-flash-lite-latest", "gemini-flash-latest", "gemini-3.8-flash-lite"].filter(Boolean))];
const DEAD = new Set();
async function gemini(parts, { schema, system, temperature = 0.2 } = {}) {
  if (!GKEY) throw new Error("no GEMINI_API_KEY");
  const body = { contents: [{ role: "user", parts }], generationConfig: { temperature } };
  if (system) body.systemInstruction = { parts: [{ text: system }] };
  if (schema) { body.generationConfig.responseMimeType = "application/json"; body.generationConfig.responseSchema = schema; }
  let last;
  const t0 = Date.now();
  for (let round = 0; round < 4 && Date.now() - t0 < 60000; round++) {
    if (round) await sleep(700 * round);
    for (const m of MODELS) {
      if (DEAD.has(m)) continue;
      let r;
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
          method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": GKEY }, body: JSON.stringify(body),
          signal: AbortSignal.timeout(30000),
        });
      } catch (e) { last = e; console.error("gemini", m, String(e)); continue; }
      if (r.ok) {
        const j = await r.json();
        const txt = (j.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
        if (!txt) { last = new Error("empty " + m); continue; }
        try { return schema ? JSON.parse(txt.replace(/^```json\s*|```$/g, "")) : txt; } catch (e) { last = e; continue; }
      }
      last = new Error(`gemini ${m} ${r.status} ${(await r.text()).slice(0, 200)}`);
      console.error(last.message);
      if (r.status === 404) DEAD.add(m);
      if (r.status === 400) throw last;
    }
  }
  throw last;
}
const S = (type, extra = {}) => ({ type, ...extra });
const PRODUCT_SCHEMA = S("OBJECT", {
  properties: {
    name_kk: S("STRING"), name_ru: S("STRING"), desc_kk: S("STRING"), desc_ru: S("STRING"),
    who: S("STRING", { enum: ["girl", "boy", "baby", "uni"] }), type: S("STRING", { enum: P_TYPES }),
    price: S("INTEGER", { nullable: true }), old_price: S("INTEGER", { nullable: true }),
    badges: S("ARRAY", { items: S("STRING", { enum: ["hit", "new", "sale"] }) }),
    size_unit: S("STRING", { enum: ["cm", "y", "eu", "m"] }), sizes: S("ARRAY", { items: S("STRING") }),
    stock_by_size: S("ARRAY", { items: S("OBJECT", { properties: { size: S("STRING"), qty: S("INTEGER") }, required: ["size", "qty"] }) }),
    stock_total: S("INTEGER", { nullable: true }), promo: S("STRING", { nullable: true }),
    color: S("STRING", { enum: COLORS }), season: S("STRING", { enum: SEASONS }), tags: S("STRING"),
    questions: S("ARRAY", { items: S("OBJECT", { properties: {
      q_ru: S("STRING"), q_kk: S("STRING"),
      options: S("ARRAY", { items: S("OBJECT", { properties: { label_ru: S("STRING"), label_kk: S("STRING"), patch_json: S("STRING") }, required: ["label_ru", "label_kk", "patch_json"] }) }),
    }, required: ["q_ru", "q_kk", "options"] }) }),
  },
  required: ["name_kk", "name_ru", "desc_kk", "desc_ru", "who", "type", "price", "old_price", "badges", "size_unit", "sizes", "stock_by_size", "stock_total", "promo", "color", "season", "tags", "questions"],
});
const PRODUCT_SYS = `You are the product-entry assistant of ADI SHOP, a kids' clothing shop in Atakent, Kazakhstan (Turkish luxury-quality clothes, ages 0–16). The owner sends product photos (and video thumbnails) plus a free-form description in Kazakh, Russian or a mix — often a transcribed voice message, so expect typos and spoken numbers. Build a product card.

Fields:
- name_kk, name_ru: short catalog names, 2–5 words, shop style. Examples (kk / ru): "Хит тройка" / "Хит-тройка"; "Ақ твид көйлек" / "Белое твидовое платье"; "Moncler стиліндегі куртка" / "Куртка в стиле Moncler"; "Утеплённый шалбар" / "Утеплённые штаны"; "Садикке дайын образ" / "Готовый образ в садик". Kazakh must be correct Kazakh with proper letters (ә ғ қ ң ө ұ ү һ і); shop loanwords like тройка, двойка, худи, лонгслив, утеплёнка, жилетка are fine.
- desc_kk, desc_ru: 1–2 warm sentences for parents using only facts from the input and what is clearly visible (set contents, fabric, colours, ages, season). Never invent fabric or brand claims.
- who: girl | boy | baby (newborns/months) | uni (fits both). Use what the owner says; otherwise judge from the clothes (bows, dresses, pink → girl).
- type: troika (3-piece set), dvoika (2-piece set/tracksuit), jacket (coats, jackets, outerwear), dress, set (other kits, cardigans, sweaters, single items), pants.
- price: integer tenge, or null if not given. "9к", "9 мың" = 9000; "8 990" = 8990; "сегіз мың тоғыз жүз" = 8900.
- old_price: price before a discount, or null. "Скидка 20%" / "20% жеңілдік" with a price: old_price = that price, price = discounted price rounded to 10. "Было 9500, сейчас 7000": old_price 9500, price 7000.
- badges: subset of hit, new, sale. Default ["new"] for a new item. "хит", "көп сатылатын", "ходовой" → add hit. Add sale when old_price is set.
- size_unit: cm (heights 56–176), y (ages in years "жас/лет", 1–16), eu (adult-like 34–46), m (baby months, labels like "0–3 m", "3–6 m").
- sizes: size labels as strings, ascending. Expand ranges: cm ranges step 10 ("110-140" → 110,120,130,140) unless the owner lists other steps; year ranges step 1. Keep exactly what was listed when listed one by one.
- stock_by_size: [{size, qty}] for every size when quantities are known. "по 2", "әрқайсысы 2", "бәрінен 2-ден" → qty 2 for each size. Otherwise [].
- stock_total: total count when given without a per-size split, else null.
- promo: short promo label like "1+1", else null.
- color: dominant colour of the clothes in the photos: white | beige (also cream, milk) | brown | grey | black | pink | red (also burgundy) | blue (also navy, light blue) | green | yellow | purple | multi (several colours, none dominant).
- season: warm (fleece-lined, insulated, winter jackets, thick knit) | demi (spring/autumn: light jackets, cardigans, ordinary tracksuits and sets) | summer (thin, short sleeves, summer dresses) | all (fits any season, e.g. a festive dress).
- tags: 6–14 lowercase search keywords in BOTH Russian and Kazakh separated by spaces: colour words, the pieces of the set (кардиган, юбка, худи, жилетка, брюки…), fabric/texture only if clearly visible or said (твид, начёс, трикотаж), style. Do not repeat words of the name.
- Names must be distinct: if EXISTING CATALOG NAMES are given and your name equals or is confusingly close to one of them, append a short visible distinguishing detail after an em dash — colour and/or the key piece. Example: "Тёплая двойка — серая, с кардиганом" / "Жылы двойка — сұр, кардиганмен".
- questions: ONLY for important things that are genuinely ambiguous or missing — max 3. Typical: a bare number whose meaning is unclear ("300" — price or quantity?), price not mentioned, sizes not mentioned, counts unclear. Each: q_ru, q_kk (short, friendly, correct Kazakh) and 2–4 options; each option has label_ru, label_kk (very short button text) and patch_json — a JSON object string with the product fields to set, e.g. {"price":300} or {"stock_by_size":[{"size":"110","qty":3}]} or {"price":null}. Never ask about what you can see or infer confidently. Do not ask about descriptions or names.

If a CURRENT PRODUCT JSON is provided, apply the new instruction to it and return the FULL updated product, keeping every other field unchanged (keep the name unless the instruction changes it; fill color/season/tags if they are empty) (still translate name/desc into the other language if only one changed). Questions in that case only if the instruction itself is ambiguous.`;

async function aiProduct({ images = [], texts = [], current = null, hint = "", existing = "" }) {
  const parts = [];
  for (const im of images.slice(0, 4)) parts.push({ inline_data: { mime_type: "image/jpeg", data: im } });
  let t = "";
  if (current) t += "CURRENT PRODUCT JSON:\n" + JSON.stringify(current) + "\n\n";
  if (hint) t += "FOCUS: " + hint + "\n\n";
  if (existing) t += "EXISTING CATALOG NAMES (ru / kk):\n" + existing + "\n\n";
  t += (current ? "INSTRUCTION:\n" : "OWNER'S DESCRIPTION:\n") + (texts.filter(Boolean).join("\n") || "(no text — use only the photos; ask for price and sizes)");
  parts.push({ text: t });
  const r = await gemini(parts, { schema: PRODUCT_SCHEMA, system: PRODUCT_SYS });
  const q = (r.questions || []).filter((x) => x.options?.length).slice(0, 3);
  return { p: normP(r), questions: q };
}
async function transcribe(fileId) {
  const { buf } = await fileBytes(fileId);
  const txt = await gemini([{ inline_data: { mime_type: "audio/ogg", data: b64(buf) } }, { text: "Transcribe this voice message verbatim. It is Kazakh, Russian or a mix. Write numbers as digits. Output only the transcript." }], { temperature: 0 });
  return txt.replace(/^["«]|["»]$/g, "").trim();
}
const INTENT_SCHEMA = S("OBJECT", {
  properties: {
    action: S("STRING", { enum: ["new_product", "set_stock", "set_price", "discount", "remove_discount", "hide", "show", "delete", "open", "search", "summary", "reviews", "unknown"] }),
    product_id: S("STRING", { nullable: true }), size: S("STRING", { nullable: true }), value: S("INTEGER", { nullable: true }),
    percent: S("INTEGER", { nullable: true }), query: S("STRING", { nullable: true }),
  },
  required: ["action", "product_id", "size", "value", "percent", "query"],
});
async function aiIntent(text, products) {
  const cat = products.map((p) => `${p.id} | ${p.name_ru} | ${p.name_kk} | ${[p.color, p.season].filter(Boolean).join(" ")} | sizes:${(p.sizes || []).join(",")} | stock:${p.stock}${p.hidden ? " | hidden" : ""}`).join("\n");
  const sys = `You route messages from the admin of ADI SHOP (kids' clothing) to an action. Message is Kazakh, Russian or mixed (maybe transcribed voice). Catalog lines: id | name_ru | name_kk | sizes | stock.
Actions: new_product (describes a NEW item to add), set_stock (value = remaining quantity; size if a size is mentioned and exists in that product, else null), set_price (value = new price in tenge), discount (percent, or value = new discounted price), remove_discount, hide, show, delete, open (show/edit a product), search (query = words), summary (stock overview, what is running out), reviews, unknown.
The admin may name a product by its number (\"№7\" or \"7-ші\" = id \"07\") or describe it by colour/season. product_id must be an id from the catalog matching the product the message refers to (fuzzy, either language), or null if none fits. Never guess wildly.`;
  return await gemini([{ text: "CATALOG:\n" + cat + "\n\nMESSAGE:\n" + text }], { schema: INTENT_SCHEMA, system: sys, temperature: 0 });
}

/* ================= catalog names & attributes ================= */
Object.assign(T.ru, {
  bNames: "🏷 Навести порядок в названиях", namesWait: "⏳ Смотрю фото всех товаров, придумываю понятные названия и определяю цвет и сезон… Это 1–2 минуты.",
  namesHead: (n) => `🏷 <b>Предлагаю переименовать: ${n}</b>`, namesNone: "🏷 Названия и так понятные, переименовывать нечего 👍",
  namesAttr: (n) => `🎨 Цвет, сезон и слова для поиска определил у ${n} товаров — по ним будет искать сайт и бот.`,
  namesOk: "✅ Принять всё", namesAttrOnly: "🎨 Только цвет и сезон", namesNo: "❌ Отмена",
  namesDone: (n, m) => `✅ Готово: переименовал ${n}, обновил цвет/сезон у ${m}. Изменить отдельный товар — через «⚙️ Управление».`,
  namesCancel: "Отменил 👌", namesFail: "⚠️ ИИ сейчас перегружен, попробуйте через пару минут.", namesOld: "Этот список устарел, запустите заново.",
});
Object.assign(T.kk, {
  bNames: "🏷 Атауларды ретке келтіру", namesWait: "⏳ Барлық тауардың фотосын қарап, түсінікті атау ойлап, түсі мен маусымын анықтап жатырмын… 1–2 минут.",
  namesHead: (n) => `🏷 <b>Атауын өзгертуді ұсынамын: ${n}</b>`, namesNone: "🏷 Атаулар онсыз да түсінікті, өзгертетін ештеңе жоқ 👍",
  namesAttr: (n) => `🎨 ${n} тауардың түсін, маусымын және іздеу сөздерін анықтадым — сайт пен бот солар бойынша іздейді.`,
  namesOk: "✅ Бәрін қабылдау", namesAttrOnly: "🎨 Тек түсі мен маусымы", namesNo: "❌ Бас тарту",
  namesDone: (n, m) => `✅ Дайын: ${n} тауардың атауы өзгерді, ${m} тауардың түсі/маусымы жаңарды. Жеке тауарды «⚙️ Басқару» арқылы өзгертуге болады.`,
  namesCancel: "Тоқтаттым 👌", namesFail: "⚠️ ЖИ қазір бос емес, бірнеше минуттан кейін қайталаңыз.", namesOld: "Бұл тізім ескірді, қайта іске қосыңыз.",
});
const ATTR_SCHEMA = S("ARRAY", { items: S("OBJECT", { properties: {
  id: S("STRING"), name_ru: S("STRING"), name_kk: S("STRING"), color: S("STRING", { enum: COLORS }), season: S("STRING", { enum: SEASONS }), tags: S("STRING"),
}, required: ["id", "name_ru", "name_kk", "color", "season", "tags"] }) });
const NAMES_SYS = `You tidy the catalog of ADI SHOP, a kids' clothing shop in Kazakhstan. You get product photos (each preceded by "PRODUCT <id>:") and the FULL CATALOG list. For EVERY shown product return: id; color — dominant colour of the clothes: white | beige (cream, milk) | brown | grey | black | pink | red (burgundy) | blue (navy, light blue) | green | yellow | purple | multi; season — warm (insulated, fleece, winter, thick knit) | demi (spring/autumn) | summer | all; tags — 6–14 lowercase search keywords in BOTH Russian and Kazakh separated by spaces (colour words, pieces of the set like кардиган юбка худи жилетка брюки, visible texture like твид начёс, style), not repeating the name.
Names (name_ru, name_kk): the owner gets confused when several products have the same or very similar names. Compare with the FULL CATALOG. If the current name is already clearly distinct from all others, return it UNCHANGED, character for character. If it is identical or confusingly close to another product's name (same main words, e.g. two "Тройка …" that differ by one vague word, or two "Двойка"), keep the current wording and append " — " plus a short distinguishing detail clearly visible in the photo: colour and/or the key piece, 1–3 words. Example: "Тёплая двойка — серая, с кардиганом" / "Жылы двойка — сұр, кардиганмен". Kazakh must be correct Kazakh (ә ғ қ ң ө ұ ү і). Never invent brands or fabrics.`;
async function namesJob(a, chat) {
  const L = a.lang, t = T[L];
  if (!GKEY) return send(chat, t.aiFail);
  const wait = await send(chat, t.namesWait);
  try {
    const all = await allProducts();
    const roster = all.map((p) => `${p.id} | ${p.name_ru} | ${p.name_kk} | ${TYPES.ru[p.type] || p.type} | ${p.who}`).join("\n");
    const chunks = []; for (let i = 0; i < all.length; i += 8) chunks.push(all.slice(i, i + 8));
    const res = await Promise.all(chunks.map(async (ch) => {
      const parts = [];
      for (const p of ch) {
        let ok = false;
        try {
          const r = await fetch(productPhoto(p), { signal: AbortSignal.timeout(15000) });
          if (r.ok) { const buf = new Uint8Array(await r.arrayBuffer()); if (buf.length < 3e6) { parts.push({ text: `PRODUCT ${p.id}:` }, { inline_data: { mime_type: (r.headers.get("content-type") || "image/jpeg").split(";")[0], data: b64(buf) } }); ok = true; } }
        } catch (_) {}
        if (!ok) parts.push({ text: `PRODUCT ${p.id}: (no photo — use name and description: ${p.desc_ru || ""})` });
      }
      parts.push({ text: "FULL CATALOG (id | name_ru | name_kk | type | who):\n" + roster + "\n\nReturn exactly one entry for each PRODUCT shown above." });
      for (let k = 0; k < 2; k++) { try { return await gemini(parts, { schema: ATTR_SCHEMA, system: NAMES_SYS, temperature: 0.1 }); } catch (e) { console.error("names", e); } }
      return [];
    }));
    const byId = Object.fromEntries(all.map((p) => [p.id, p]));
    const items = res.flat().filter((x) => x && byId[x.id]).map((x) => {
      const p = byId[x.id], n = normP({ ...p, ...x, stock_by_size: null, stock_total: p.stock });
      return { id: x.id, name_ru: (x.name_ru || p.name_ru).trim(), name_kk: (x.name_kk || p.name_kk).trim(), color: n.color, season: n.season, tags: n.tags };
    });
    if (wait) tg("deleteMessage", { chat_id: chat, message_id: wait.message_id });
    if (!items.length) return send(chat, t.namesFail);
    const token = rnd(6);
    await kvSet("names:" + a.tg_id, JSON.stringify({ token, items }));
    const ch = items.filter((x) => x.name_ru !== byId[x.id].name_ru || x.name_kk !== byId[x.id].name_kk);
    const lines = ch.map((x) => `№${pnum(byId[x.id])} ${esc(pName(byId[x.id], L))}\n   → <b>${esc(L === "kk" ? x.name_kk : x.name_ru)}</b>`);
    const head = (ch.length ? t.namesHead(ch.length) : t.namesNone) + "\n\n";
    const tail = "\n\n" + t.namesAttr(items.filter((x) => x.color || x.season).length);
    const msgs = []; let cur = head;
    for (const l of lines) { if ((cur + l).length > 3500) { msgs.push(cur); cur = ""; } cur += l + "\n"; }
    msgs.push(cur + tail);
    for (let i = 0; i < msgs.length - 1; i++) await send(chat, msgs[i]);
    await send(chat, msgs[msgs.length - 1], kb([
      ...(ch.length ? [[btn(t.namesOk, "nmok:" + token)]] : []),
      [btn(t.namesAttrOnly, "nmattr:" + token)], [btn(t.namesNo, "nmno:" + token)],
    ]));
  } catch (e) {
    console.error("namesJob", e);
    if (wait) tg("deleteMessage", { chat_id: chat, message_id: wait.message_id });
    await send(chat, t.namesFail);
  }
}
async function namesApply(a, chat, msg, k, tok) {
  const L = a.lang, t = T[L];
  const raw = await kvGet("names:" + a.tg_id); const data = raw ? JSON.parse(raw) : null;
  if (!data || tok !== data.token) { tg("editMessageReplyMarkup", { chat_id: chat, message_id: msg.message_id, reply_markup: kb([]) }); return send(chat, t.namesOld); }
  await kvSet("names:" + a.tg_id, "");
  tg("editMessageReplyMarkup", { chat_id: chat, message_id: msg.message_id, reply_markup: kb([]) });
  if (k === "nmno") return send(chat, t.namesCancel);
  let nn = 0, na = 0;
  const all = Object.fromEntries((await allProducts()).map((p) => [p.id, p]));
  for (const x of data.items) {
    const p = all[x.id]; if (!p) continue;
    const patch = {};
    for (const f of ["color", "season", "tags"]) if (x[f] && x[f] !== p[f]) patch[f] = x[f];
    if (Object.keys(patch).length) na++;
    if (k === "nmok" && (x.name_ru !== p.name_ru || x.name_kk !== p.name_kk)) { patch.name_ru = x.name_ru; patch.name_kk = x.name_kk; nn++; }
    if (Object.keys(patch).length) { const { error } = await sb.from("products").update(patch).eq("id", x.id); if (error) console.error("names apply", error); }
  }
  return send(chat, t.namesDone(nn, na));
}

/* ================= menus ================= */
function menuKb(a) {
  const t = T[a.lang];
  const rows = [[{ text: t.mNew }, { text: t.mProducts }], [{ text: t.mReviews }, { text: t.mSummary }], [{ text: t.mLang }]];
  if (a.role === "main") rows[2].push({ text: t.mAdmins });
  return { keyboard: rows, resize_keyboard: true, is_persistent: true };
}
function menuAction(text) {
  for (const L of ["ru", "kk"]) for (const k of MENU_KEYS) if (T[L][k] === text) return k;
  return null;
}
const langKb = () => kb([[btn("🇰🇿 Қазақша", "lang:kk"), btn("🇷🇺 Русский", "lang:ru")]]);

/* ================= drafts ================= */
function mediaCount(d) { const m = d?.media || []; return { p: m.filter((x) => x.kind === "photo").length, v: m.filter((x) => x.kind === "video").length }; }
function draftKb(L) {
  const t = T[L];
  return kb([
    [btn(t.bName, "d:f:name"), btn(t.bPrice, "d:f:price")],
    [btn(t.bSizes, "d:f:sizes"), btn(t.bDesc, "d:f:desc")],
    [btn(t.bWho, "d:who"), btn(t.bType, "d:type"), btn(t.bBadges, "d:bdg")],
    [btn(t.bReparse, "d:reparse"), btn(t.bCancel, "d:cancel")],
    [btn(t.bPublish, "d:pub")],
  ]);
}
function mediaItem(msg) {
  if (msg.photo) { const ph = msg.photo[msg.photo.length - 1]; return { kind: "photo", file_id: ph.file_id, size: ph.file_size || 0 }; }
  const v = msg.video || msg.animation || (msg.document?.mime_type?.startsWith("video/") ? msg.document : null);
  if (v) return { kind: "video", file_id: v.file_id, size: v.file_size || 0, mime: v.mime_type || "video/mp4", thumb: (v.thumbnail || v.thumb)?.file_id || null };
  if (msg.document?.mime_type?.startsWith("image/")) return { kind: "photo", file_id: msg.document.file_id, size: msg.document.file_size || 0, mime: msg.document.mime_type };
  if (msg.video_note) return { kind: "video", file_id: msg.video_note.file_id, size: msg.video_note.file_size || 0, mime: "video/mp4", thumb: msg.video_note.thumbnail?.file_id || null };
  return null;
}
async function draftImages(d) {
  const out = [];
  for (const m of d.media || []) {
    if (out.length >= 4) break;
    const id = m.kind === "photo" ? m.file_id : m.thumb;
    if (!id) continue;
    try { out.push(b64((await fileBytes(id)).buf)); } catch (e) { console.error(e); }
  }
  return out;
}
async function showDraft(a, chat, d, fresh = false) {
  const L = a.lang;
  const text = cardText(d.product, L, { draft: true, media: mediaCount(d) });
  if (!fresh && d.card_msg && (await editCard(chat, d.card_msg, d.card_photo, text, draftKb(L)))) return;
  const ph = (d.media || []).find((m) => m.kind === "photo");
  const r = await sendCard(chat, ph?.file_id, text, draftKb(L));
  await saveDraft(a.tg_id, { card_msg: r.id, card_photo: r.photo });
}
async function askQuestionOrCard(a, chat, d) {
  const L = a.lang, q = (d.questions || [])[0];
  if (!q) return showDraft(a, chat, d, true);
  const rows = q.options.map((o, j) => [btn(L === "kk" ? o.label_kk : o.label_ru, "q:" + j)]);
  rows.push([btn(T[L].other, "q:x")]);
  await send(chat, "❓ " + esc(L === "kk" ? q.q_kk : q.q_ru), kb(rows));
}
async function parseDraft(a, chat, d) {
  const L = a.lang;
  if (!GKEY) { await send(chat, T[L].aiFail); return startForm(a, chat); }
  const wait = await send(chat, T[L].thinking); typing(chat);
  try {
    const imgs = await draftImages(d);
    const existing = d.product ? "" : (await allProducts()).map((x) => `${x.name_ru} / ${x.name_kk}`).join("\n");
    const { p, questions } = await aiProduct({ images: imgs, texts: d.texts || [], current: d.product || null, existing });
    if (!p.badges.length) p.badges = ["new"];
    d.product = p; d.questions = questions;
    await saveDraft(a.tg_id, { product: p, questions, card_msg: null });
    if (wait) tg("deleteMessage", { chat_id: chat, message_id: wait.message_id });
    await askQuestionOrCard(a, chat, { ...d, card_msg: null });
  } catch (e) {
    console.error("parse", e);
    if (wait) tg("deleteMessage", { chat_id: chat, message_id: wait.message_id });
    await send(chat, T[L].aiFail);
    await startForm(a, chat);
  }
}
async function onMedia(a, chat, msg) {
  const L = a.lang, item = mediaItem(msg);
  if (!item) return;
  if (item.kind === "video" && item.size > 20 * 1024 * 1024) return send(chat, T[L].bigVideo);
  const st = await getState(a.tg_id);
  if (st.mode === "media_add") return addMediaToProduct(a, chat, st.data.id, item);
  const { data, error } = await sb.rpc("bot_draft_push", { p_tg: a.tg_id, p_media: item, p_text: msg.caption || null });
  if (error) { console.error(error); return; }
  const n = data?.[0]?.n ?? data?.n;
  await sleep(1800); // let the rest of an album arrive
  const d = await getDraft(a.tg_id);
  if (!d || (d.media || []).length !== n) return; // a later item will handle it
  if (st.mode && st.mode.startsWith("form")) return; // form in progress: media just stored
  if (d.product) return showDraft(a, chat, d, true);
  if ((d.texts || []).length) return parseDraft(a, chat, d);
  const c = mediaCount(d), t = T[L];
  const m = await send(chat, t.got(c.p, c.v), kb([[btn(t.bParsePhoto, "d:parse")], [btn(t.bForm, "d:form"), btn(t.bCancel, "d:cancel")]]));
  if (d.status_msg) tg("deleteMessage", { chat_id: chat, message_id: d.status_msg });
  await saveDraft(a.tg_id, { status_msg: m?.message_id || null });
}
async function onDraftText(a, chat, d, text) {
  if (d.product) {
    // card exists -> treat as edit instruction
    return editDraftAI(a, chat, d, text, "");
  }
  await sb.rpc("bot_draft_push", { p_tg: a.tg_id, p_media: null, p_text: text });
  const nd = await getDraft(a.tg_id);
  if (nd.status_msg) tg("deleteMessage", { chat_id: chat, message_id: nd.status_msg });
  return parseDraft(a, chat, nd);
}
async function editDraftAI(a, chat, d, text, hint) {
  const L = a.lang;
  if (!GKEY) return send(chat, T[L].aiFail);
  typing(chat);
  try {
    const cur = { ...d.product, stock_by_size: d.product.stock_by_size ? Object.entries(d.product.stock_by_size).map(([size, qty]) => ({ size, qty })) : [] };
    const { p, questions } = await aiProduct({ texts: [text], current: cur, hint });
    d.product = p; d.questions = questions;
    await saveDraft(a.tg_id, { product: p, questions, texts: [...(d.texts || []), text] });
    if (questions.length) return askQuestionOrCard(a, chat, d);
    await showDraft(a, chat, d, true);
  } catch (e) { console.error(e); await send(chat, T[L].aiFail); }
}
function applyPatch(p, patch) {
  const np = { ...p };
  for (const [k, v] of Object.entries(patch || {})) {
    if (k === "stock_by_size" && Array.isArray(v)) np.stock_by_size = { ...(np.stock_by_size || {}), ...Object.fromEntries(v.map((x) => [String(x.size), +x.qty || 0])) };
    else np[k] = v;
  }
  return normP(np);
}

/* ---------- step-by-step form ---------- */
async function startForm(a, chat) {
  await setState(a.tg_id, "form", { step: 1, p: {} });
  await send(chat, T[a.lang].s1);
}
function parseSizes(s) {
  s = s.replace(/жас|лет|л\b|ж\b|см|cm/gi, " ").trim();
  const m = s.match(/^(\d+)\s*[-–—]\s*(\d+)$/);
  if (m) {
    const a = +m[1], b = +m[2]; if (b < a) return null;
    const step = a >= 50 ? (b - a) % 10 === 0 ? 10 : 6 : 1; const out = [];
    for (let x = a; x <= b && out.length < 30; x += step) out.push(String(x));
    return out;
  }
  const l = s.split(/[,\s;]+/).filter(Boolean);
  return l.length && l.every((x) => /^\d+$/.test(x)) ? l : null;
}
function parsePairs(s, sizes) {
  const re = /([0-9]+(?:\s*[–-]\s*[0-9]+\s*m)?)\s*(?:размер\w*|р\.?)?\s*[:=–—-]\s*(\d+)/gi; const o = {}; let m, ok = false;
  while ((m = re.exec(s))) { o[m[1].trim()] = +m[2]; ok = true; }
  if (!ok || Object.values(o).some((v) => v > 99)) return null;
  if (sizes?.length && !Object.keys(o).every((k) => sizes.includes(k))) return null;
  return o;
}
async function formStep(a, chat, st, text, cbVal) {
  const L = a.lang, t = T[L], d = st.data, p = d.p;
  const next = (step, msg, markup) => setState(a.tg_id, "form", { step, p }).then(() => send(chat, msg, markup));
  switch (d.step) {
    case 1: if (!text) return; p.name_kk = p.name_ru = text.trim(); return next(2, t.s2);
    case 2: { const n = num(text); if (n === null) return send(chat, t.badNum); p.price = n || null; return next(3, t.s3); }
    case 3: { const s = parseSizes(text || ""); if (!s) return send(chat, t.badSizes); p.sizes = s; p.size_unit = guessUnit(s); return next(4, t.s4); }
    case 4: {
      const one = /^\s*\d+\s*$/.test(text || "") ? +text : null; const pr = one === null ? parsePairs(text || "", p.sizes) : null;
      if (one === null && !pr) return send(chat, t.badNum);
      p.stock_by_size = one !== null ? Object.fromEntries(p.sizes.map((z) => [z, one])) : pr;
      return next(5, t.s5, kb([["girl", "boy"], ["baby", "uni"]].map((r) => r.map((w) => btn(WHO[L][w], "fw:" + w)))));
    }
    case 5: if (!cbVal) return; p.who = cbVal; return next(6, t.s6, kb([P_TYPES.slice(0, 3), P_TYPES.slice(3)].map((r) => r.map((x) => btn(TYPES[L][x], "ft:" + x)))));
    case 6: {
      if (!cbVal) return; p.type = cbVal; p.badges = ["new"];
      await clearState(a.tg_id);
      let np = normP(p);
      if (GKEY) { try { typing(chat); np = (await aiProduct({ current: { ...np, stock_by_size: Object.entries(np.stock_by_size || {}).map(([size, qty]) => ({ size, qty })) }, texts: ["Translate the name into the other language and write a short description in both languages from the name and photos. Change nothing else."] })).p; } catch (e) { console.error(e); } }
      await saveDraft(a.tg_id, { product: np, questions: [], card_msg: null });
      const dd = await getDraft(a.tg_id);
      return showDraft(a, chat, dd, true);
    }
  }
}

/* ---------- publish ---------- */
async function uploadMedia(item, pid, i) {
  const { buf, path } = await fileBytes(item.file_id);
  const ext = item.kind === "video" ? "mp4" : (path.split(".").pop() || "jpg").toLowerCase().replace("jpeg", "jpg");
  const ct = item.kind === "video" ? (item.mime === "video/quicktime" ? "video/quicktime" : "video/mp4") : ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
  const key = `${pid}/${Date.now()}-${i}.${item.kind === "video" && ct === "video/quicktime" ? "mov" : ext}`;
  const { error } = await sb.storage.from(BUCKET).upload(key, buf, { contentType: ct, upsert: true });
  if (error) throw error;
  return sb.storage.from(BUCKET).getPublicUrl(key).data.publicUrl;
}
async function nextId() {
  const { data } = await sb.from("products").select("id,sort");
  const ids = (data || []).map((r) => parseInt(r.id)).filter((n) => !isNaN(n));
  const sorts = (data || []).map((r) => r.sort ?? 0);
  return { id: String((ids.length ? Math.max(...ids) : -1) + 1).padStart(2, "0"), sort: (sorts.length ? Math.min(...sorts) : 0) - 1 };
}
async function publishDraft(a, chat, d) {
  const L = a.lang, t = T[L], p = d.product;
  if (!(d.media || []).some((m) => m.kind === "photo")) return send(chat, t.needPhoto);
  if (!p?.name_kk) return send(chat, t.needName);
  const wait = await send(chat, t.publishing);
  try {
    const { id, sort } = await nextId();
    const photos = [], videos = [];
    let i = 0;
    for (const m of d.media) { const u = await uploadMedia(m, id, i++); (m.kind === "video" ? videos : photos).push(u); }
    const row = {
      id, sort, name_kk: p.name_kk, name_ru: p.name_ru, desc_kk: p.desc_kk || null, desc_ru: p.desc_ru || null, who: p.who, ages: agesFromSizes(p.sizes, p.size_unit), type: p.type,
      price: p.price, old_price: p.old_price, badges: p.badges, sizes: p.sizes, size_unit: p.size_unit, stock_by_size: p.stock_by_size, stock: p.stock ?? 0,
      image_url: photos[0], photos, video_url: videos[0] || null, preview_url: videos[0] || null, promo: p.promo, hidden: false,
      color: p.color || null, season: p.season || null, tags: p.tags || null,
    };
    const { error } = await sb.from("products").insert(row);
    if (error) throw error;
    await clearDraft(a.tg_id);
    if (wait) tg("deleteMessage", { chat_id: chat, message_id: wait.message_id });
    const text = t.published + "\n\n" + cardText({ ...row }, L);
    if (d.card_msg) await editCard(chat, d.card_msg, d.card_photo, text, kb([[urlBtn(t.openSite, `${SITE}#p/${id}`)], [btn(t.manage, "p:" + id)]]));
    else await sendCard(chat, photos[0], text, kb([[urlBtn(t.openSite, `${SITE}#p/${id}`)], [btn(t.manage, "p:" + id)]]));
    for (const ad of await allAdmins()) if (ad.tg_id !== a.tg_id) send(ad.tg_id, T[ad.lang].added(esc(a.name || "Админ"), esc(pName(row, ad.lang))), kb([[urlBtn(T[ad.lang].openSite, `${SITE}#p/${id}`)]]));
  } catch (e) {
    console.error("publish", e);
    if (wait) tg("deleteMessage", { chat_id: chat, message_id: wait.message_id });
    await send(chat, "⚠️ " + esc(String(e.message || e)).slice(0, 300));
  }
}

/* ================= products management ================= */
function productKb(p, L) {
  const t = T[L];
  return kb([
    [btn(t.pPrice, `pe:${p.id}:price`), btn(t.pDisc, `pd:${p.id}`)],
    [btn(t.pStock, `ps:${p.id}`), btn(t.pEdit, `pe:${p.id}:name`)],
    [btn(t.pMedia, `pm:${p.id}`), btn(p.hidden ? t.pShow : t.pHide, `ph:${p.id}`)],
    [urlBtn(t.openSite, `${SITE}#p/${p.id}`), btn(t.pDel, `px:${p.id}`)],
    [btn(t.pList, "pl:0")],
  ]);
}
async function showProduct(a, chat, id, editMsg) {
  const p = await getProduct(id); if (!p) return send(chat, T[a.lang].notFound);
  const text = cardText(p, a.lang);
  if (editMsg && (await editCard(chat, editMsg.message_id, !!editMsg.photo, text, productKb(p, a.lang)))) return;
  await sendCard(chat, productPhoto(p), text, productKb(p, a.lang));
}
async function listProducts(a, chat, page, editMsg, list) {
  const L = a.lang, t = T[L];
  const all = list || (await allProducts());
  const pages = Math.max(1, Math.ceil(all.length / PAGE)); page = Math.min(Math.max(0, page), pages - 1);
  const rows = all.slice(page * PAGE, page * PAGE + PAGE).map((p) => [btn(`${p.hidden ? "🙈 " : p.stock <= 0 ? "❌ " : p.stock <= 3 ? "⚠️ " : ""}№${pnum(p)} ${pName(p, L)} · ${p.stock ?? 0} ${t.pcs}${p.price ? " · " + money(p.price) : ""}`.slice(0, 60), "p:" + p.id)]);
  if (!list) rows.push([...(page > 0 ? [btn("◀️", "pl:" + (page - 1))] : []), btn(t.bSearch, "srch"), ...(page < pages - 1 ? [btn("▶️", "pl:" + (page + 1))] : [])]);
  if (!list) rows.push([btn(t.bNames, "nm")]);
  const text = list ? t.manyFound : t.list(all.length, page + 1, pages);
  if (editMsg && !editMsg.photo && (await editCard(chat, editMsg.message_id, false, text, kb(rows)))) return;
  await send(chat, text, kb(rows));
}
function fuzzy(products, q) {
  const SW = new Set(["для", "на", "и", "с", "в", "у", "по", "мен", "және", "үшін"]);
  q = norm(q).split(" ").filter((w) => !SW.has(w)).join(" "); if (!q) return [];
  const qt = q.split(" ");
  return products.map((p) => {
    let best = 0;
    for (const n of [p.name_ru, p.name_kk].map((x) => norm(x).split(" ").filter((w) => !SW.has(w)).join(" "))) {
      if (!n) continue;
      if (n === q) best = Math.max(best, 1);
      else if (n.includes(q) || q.includes(n)) best = Math.max(best, 0.9);
      else { const nt = n.split(" "); const hit = qt.filter((w) => w.length > 2 && nt.some((x) => x.startsWith(w.slice(0, Math.max(3, w.length - 2))))).length; best = Math.max(best, hit / Math.max(qt.length, nt.length)); }
    }
    const qw = qt.filter((w) => w.length > 2);
    if (best < 0.75 && qw.length) {
      const hay = norm([p.name_ru, p.name_kk, p.tags, p.color && COLOR_L.ru[p.color], p.color && COLOR_L.kk[p.color], p.season && SEASON_L.ru[p.season], p.season && SEASON_L.kk[p.season]].filter(Boolean).join(" ")).split(" ");
      if (qw.every((w) => hay.some((x) => x.startsWith(w.slice(0, Math.max(3, w.length - 2)))))) best = 0.75;
    }
    return { p, s: best };
  }).filter((x) => x.s >= 0.5).sort((a, b) => b.s - a.s);
}
async function updateProduct(a, chat, id, patch, opts = {}) {
  const before = await getProduct(id); if (!before) return null;
  const { data: after, error } = await sb.from("products").update(patch).eq("id", id).select().single();
  if (error) { await send(chat, "⚠️ " + esc(error.message)); return null; }
  const prev = Object.fromEntries(Object.keys(patch).map((k) => [k, before[k]]));
  if ("stock_by_size" in patch) prev.stock = before.stock;
  await kvSet("undo:" + a.tg_id, JSON.stringify({ id, prev }));
  if (!opts.silent) await stockAlerts(before, after);
  return after;
}
async function stockAlerts(b, p) {
  const lows = [], outs = [];
  if (p.stock_by_size && b.stock_by_size) {
    for (const z of p.sizes) { const was = b.stock_by_size?.[z] ?? 99, now = p.stock_by_size[z] ?? 0; if (now < was && now <= 1) (now === 0 ? outs : lows).push(z); }
  } else if (p.stock_by_size && !b.stock_by_size) {
    for (const z of p.sizes) { const now = p.stock_by_size[z] ?? 0; if (now <= 1) (now === 0 ? outs : lows).push(z); }
  }
  const totOut = p.stock <= 0 && b.stock > 0, totLow = !p.stock_by_size && p.stock > 0 && p.stock <= 3 && b.stock > 3;
  if (!lows.length && !outs.length && !totOut && !totLow) return;
  for (const ad of await allAdmins()) {
    const L = ad.lang, t = T[L], u = p.size_unit;
    const lines = [];
    if (totOut) lines.push(`${t.out}: ${esc(pName(p, L))}`);
    else {
      if (outs.length) lines.push(`${t.out}: ${esc(pName(p, L))} — ${outs.map((z) => sizeLbl(z, u, L)).join(", ")}`);
      if (lows.length) lines.push(`${t.low}: ${esc(pName(p, L))} — ${lows.map((z) => sizeLbl(z, u, L) + ": 1").join(", ")}`);
      if (totLow) lines.push(`${t.low}: ${esc(pName(p, L))} — ${p.stock} ${t.pcs}`);
    }
    send(ad.tg_id, lines.join("\n"), kb([[btn(t.pStock, "ps:" + p.id)]]));
  }
}
const undoKb = (L) => kb([[btn(T[L].undo, "undo")]]);
async function setStock(a, chat, id, size, qty) {
  const L = a.lang, t = T[L], p = await getProduct(id); if (!p) return;
  let patch, what = "";
  if (size && p.sizes.includes(size)) {
    if (!p.stock_by_size) return send(chat, t.stockNull(p.stock), kb([[btn(t.stockAll, "psx:" + id)]]));
    patch = { stock_by_size: { ...p.stock_by_size, [size]: qty } }; what = sizeLbl(size, p.size_unit, L);
  } else patch = { stock_by_size: null, stock: qty };
  const np = await updateProduct(a, chat, id, patch); if (!np) return;
  await send(chat, t.stockSet(esc(pName(np, L)), what, qty) + "\n" + stockLine(np, L), kb([[btn(t.undo, "undo"), btn(t.manage, "p:" + id)]]));
}
async function stockMenu(a, chat, id, msg) {
  const L = a.lang, t = T[L], p = await getProduct(id); if (!p) return;
  if (!p.stock_by_size && p.sizes?.length) {
    await setState(a.tg_id, "stock_text", { id });
    return send(chat, t.stockNull(p.stock), kb([[btn(t.stockTotal, "pst:" + id)]]));
  }
  const rows = []; let row = [];
  (p.sizes || []).forEach((z, i) => { row.push(btn(`${sizeLbl(z, p.size_unit, L)} · ${p.stock_by_size?.[z] ?? 0}`, `pss:${id}:${i}`)); if (row.length === 3) { rows.push(row); row = []; } });
  if (row.length) rows.push(row);
  rows.push([btn(t.stockAll, "psx:" + id), btn(t.stockTotal, "pst:" + id)]);
  rows.push([btn("◀️", "p:" + id)]);
  await send(chat, t.stockMenu(esc(pName(p, L))) + "\n" + stockLine(p, L), kb(rows));
}
async function applyDiscount(a, chat, id, pct, newPrice) {
  const L = a.lang, t = T[L], p = await getProduct(id); if (!p) return;
  const base = p.old_price || p.price;
  if (!base) return send(chat, t.needPrice);
  let patch;
  if (!pct && !newPrice) patch = { price: base, old_price: null, badges: (p.badges || []).filter((b) => b !== "sale") };
  else {
    const price = newPrice || Math.round((base * (100 - pct)) / 100 / 10) * 10;
    if (price >= base) return send(chat, t.badNum);
    patch = { price, old_price: base, badges: [...new Set([...(p.badges || []), "sale"])] };
  }
  const np = await updateProduct(a, chat, id, patch); if (!np) return;
  await sendCard(chat, productPhoto(np), t.saved + "\n\n" + cardText(np, L), kb([[btn(t.undo, "undo")], ...productKb(np, L).inline_keyboard]));
}
async function editProductAI(a, chat, id, text, hint) {
  const L = a.lang, p = await getProduct(id); if (!p) return;
  if (!GKEY) return send(chat, T[L].aiFail);
  typing(chat);
  try {
    const cur = { name_kk: p.name_kk, name_ru: p.name_ru, desc_kk: p.desc_kk, desc_ru: p.desc_ru, who: p.who, type: p.type, price: p.price, old_price: p.old_price, badges: p.badges, size_unit: p.size_unit, sizes: p.sizes, stock_by_size: p.stock_by_size ? Object.entries(p.stock_by_size).map(([size, qty]) => ({ size, qty })) : [], stock_total: p.stock_by_size ? null : p.stock, promo: p.promo, color: p.color, season: p.season, tags: p.tags };
    const { p: np } = await aiProduct({ current: cur, texts: [text], hint });
    const patch = {};
    for (const k of ["name_kk", "name_ru", "desc_kk", "desc_ru", "who", "type", "price", "old_price", "badges", "sizes", "size_unit", "promo", "color", "season", "tags"]) if (JSON.stringify(np[k] ?? null) !== JSON.stringify(p[k] ?? null)) patch[k] = np[k];
    if (JSON.stringify(np.stock_by_size) !== JSON.stringify(p.stock_by_size)) patch.stock_by_size = np.stock_by_size;
    if (!np.stock_by_size && np.stock !== p.stock) patch.stock = np.stock;
    if ("sizes" in patch || "size_unit" in patch) patch.ages = agesFromSizes(np.sizes, np.size_unit);
    if (!Object.keys(patch).length) return send(chat, "🤷");
    const after = await updateProduct(a, chat, id, patch); if (!after) return;
    await sendCard(chat, productPhoto(after), T[L].saved + "\n\n" + cardText(after, L), kb([[btn(T[L].undo, "undo")], ...productKb(after, L).inline_keyboard]));
  } catch (e) { console.error(e); await send(chat, T[L].aiFail); }
}
async function addMediaToProduct(a, chat, id, item) {
  const p = await getProduct(id); if (!p) return;
  try {
    const u = await uploadMedia(item, id, rnd(4));
    const patch = item.kind === "video"
      ? { video_url: u, preview_url: u }
      : { photos: [...(p.photos?.length ? p.photos : p.image_url ? [p.image_url] : []), u], ...(p.image_url ? {} : { image_url: u }) };
    await sb.from("products").update(patch).eq("id", id);
    const st = await getState(a.tg_id); const n = (st.data.n || 0) + 1;
    await setState(a.tg_id, "media_add", { id, n });
    if (n === 1 || !st.data.msg) { const m = await send(chat, T[a.lang].mediaAdded(n), kb([[btn(T[a.lang].done, "pmd:" + id)]])); await setState(a.tg_id, "media_add", { id, n, msg: m?.message_id }); }
    else editCard(chat, st.data.msg, false, T[a.lang].mediaAdded(n), kb([[btn(T[a.lang].done, "pmd:" + id)]]));
  } catch (e) { console.error(e); send(chat, "⚠️ " + esc(String(e.message || e))); }
}

/* ---------- free text (no draft, no state) ---------- */
async function quickStock(a, chat, text, products) {
  const m = text.trim().match(/^(.+?)\s+(\d{1,3})(?:\s+(\d{1,3}))?\s*(?:шт\.?|штук|дана)?$/i);
  if (!m) return false;
  let name = m[1], n1 = m[2], n2 = m[3];
  const found = fuzzy(products, name);
  if (!found.length || (found.length > 1 && found[0].s === found[1].s && found[0].s < 1)) {
    // maybe "name size qty" where name ends with size word
    if (found.length > 1 && found[0].s === found[1].s) {
      const top = found.filter((x) => x.s === found[0].s).slice(0, 8);
      await send(chat, T[a.lang].manyFound, kb(top.map((x) => [btn(`№${pnum(x.p)} ${pName(x.p, a.lang)} · ${x.p.stock} ${T[a.lang].pcs}`.slice(0, 60), `qp:${x.p.id}:${n2 !== undefined ? n1 + ":" + n2 : n1}`)])));
      return true;
    }
    return false;
  }
  const p = found[0].p;
  if (found[0].s < 0.6) return false;
  if (n2 !== undefined) { if (!p.sizes.includes(n1)) return false; await setStock(a, chat, p.id, n1, +n2); return true; }
  return askStockSize(a, chat, p, +n1);
}
async function askStockSize(a, chat, p, q) {
  if (p.stock_by_size && p.sizes.length) {
    const L = a.lang, t = T[L], rows = []; let row = [];
    p.sizes.forEach((z, i) => { row.push(btn(sizeLbl(z, p.size_unit, L), `qs:${p.id}:${i}:${q}`)); if (row.length === 4) { rows.push(row); row = []; } });
    if (row.length) rows.push(row);
    rows.push([btn(t.totalBtn, `qs:${p.id}:t:${q}`)]);
    await send(chat, t.pickSize(esc(pName(p, L)), q), kb(rows));
    return true;
  }
  await setStock(a, chat, p.id, null, q);
  return true;
}
// fast commands without AI: "<name> скидка 20%", "цена <name> 9990", "скрыть <name>", "удалить <name>"
async function quickCmd(a, chat, text, products) {
  const L = a.lang, t = T[L];
  const s = " " + text.toLowerCase().replace(/ё/g, "е") + " ";
  if (/(ссылк|сілтеме|линк|link|адрес)/.test(s) && /(сайт|site)/.test(s) && !/\d/.test(s)) { await send(chat, `🌐 ${SITE}`, kb([[urlBtn(t.openSite, SITE)]])); return true; }
  let act = null, pct = null, val = null;
  const pm = s.match(/(\d{1,2})\s*%/);
  if (/(убери|убрать|сними|снять|без|отмени|алып таста|алу)\s*(скидк|жеңілдік)/.test(s) || /(скидк\S*|жеңілдік\S*)\s*(убрать|снять|нет|жоқ|алу)/.test(s)) act = "nodisc";
  else if (/скидк|жеңілдік|sale/.test(s) && pm) { act = "disc"; pct = +pm[1]; }
  else if (/\s(цена|цену|баға|бағасы|бағасын)\s/.test(s)) { const m = s.match(/(\d[\d\s]{2,7}\d)\s*(₸|тг|тенге|теңге)?\s*$/) || s.match(/(?:цена|цену|баға\S*)\D{0,12}(\d[\d\s]{2,7}\d)/); if (m) { act = "price"; val = +m[1].replace(/\s/g, ""); } }
  else if (/\s(скрыть|спрячь|спрятать|убери с сайта|жасыр\S*)\s/.test(s)) act = "hide";
  else if (/\s(показать|верни на сайт|вернуть на сайт|покажи на сайте|көрсет\S*)\s/.test(s)) act = "show";
  else if (/\s(удали|удалить|өшір\S*|жой\S*)\s/.test(s)) act = "del";
  if (!act) return false;
  const q = s.replace(/\d[\d\s]*\s*(%|₸|тг|тенге|теңге)?/g, " ")
    .replace(/(?<=\s)(измени\S*|изменить|поменя\S*|смени\S*|исправ\S*|установи\S*|обнови\S*|өзгерт\S*|ауыстыр\S*|түзет\S*|қойыңыз|убери|убрать|сними|снять|без|отмени|поставь|поставить|сделай|сделать|скидк\S*|жеңілдік\S*|sale|цен\S*|баға\S*|скрыть|спрячь|спрятать|убери с сайта|жасыр\S*|показать|верни на сайт|вернуть на сайт|покажи на сайте|көрсет\S*|удали|удалить|өшір\S*|жой\S*|на|для|у|в|с|қой|жаса|алып таста|алу|нет|жоқ|товар\S*)(?=\s)/g, " ")
    .replace(/[^\p{L}\d ]/gu, " ").replace(/\s+/g, " ").trim();
  if (q.length < 3) return false;
  const f = fuzzy(products, q);
  if (!f.length) return false;
  if (f.length > 1 && f[0].s < 1 && f[0].s - f[1].s < 0.15 || f.length > 1 && f[0].s === 1 && f[1].s === 1) { await listProducts(a, chat, 0, null, f.slice(0, 8).map((x) => x.p)); return true; }
  const p = f[0].p;
  if (act === "disc") { if (pct < 1 || pct > 90) return false; await applyDiscount(a, chat, p.id, pct, null); return true; }
  if (act === "nodisc") { await applyDiscount(a, chat, p.id, 0, null); return true; }
  if (act === "price") {
    if (!val || val < 100) return false;
    const np = await updateProduct(a, chat, p.id, { price: val, old_price: p.old_price && p.old_price > val ? p.old_price : null });
    if (np) await send(chat, `${t.saved}: ${esc(pName(np, L))} — ${money(np.price)}`, kb([[btn(t.undo, "undo"), btn(t.manage, "p:" + p.id)]]));
    return true;
  }
  if (act === "hide" || act === "show") {
    const np = await updateProduct(a, chat, p.id, { hidden: act === "hide" }, { silent: true });
    if (np) await send(chat, `${np.hidden ? t.hidOk : t.shownOk}: ${esc(pName(np, L))}`, kb([[btn(t.undo, "undo"), btn(t.manage, "p:" + p.id)]]));
    return true;
  }
  if (act === "del") { await send(chat, t.delQ(esc(pName(p, L))), kb([[btn(t.delYes, "pxx:" + p.id), btn(t.pHide, "ph:" + p.id)]])); return true; }
  return false;
}
async function freeText(a, chat, text) {
  const L = a.lang, t = T[L];
  let products = await allProducts();
  const nm = matchNum(text);
  if (nm) {
    const p = products.find((x) => parseInt(x.id, 10) === nm.n);
    if (!p) return send(chat, `${t.notFound} (№${nm.n})`);
    const rest = (" " + text.toLowerCase() + " ").replace(nm.raw, " ").trim();
    if (!rest.replace(/[^\p{L}\d]/gu, "")) return showProduct(a, chat, p.id);
    text = (p.name_ru || p.name_kk) + " " + rest; products = [p];
  }
  if (await quickCmd(a, chat, text, products)) return;
  if (await quickStock(a, chat, text, products)) return;
  if (!GKEY) { const f = fuzzy(products, text); return f.length ? listProducts(a, chat, 0, null, f.slice(0, 8).map((x) => x.p)) : send(chat, t.unknown); }
  typing(chat);
  let it;
  try { it = await aiIntent(text, products); } catch (e) { console.error(e); return send(chat, t.unknown); }
  const p = it.product_id ? products.find((x) => x.id === it.product_id) : null;
  const needP = ["set_stock", "set_price", "discount", "remove_discount", "hide", "show", "delete", "open"].includes(it.action);
  if (needP && !p) { const f = fuzzy(products, it.query || text); return f.length ? listProducts(a, chat, 0, null, f.slice(0, 8).map((x) => x.p)) : send(chat, t.notFound); }
  switch (it.action) {
    case "new_product":
      await sb.rpc("bot_draft_push", { p_tg: a.tg_id, p_media: null, p_text: text });
      return parseDraft(a, chat, await getDraft(a.tg_id));
    case "set_stock": return it.value == null ? stockMenu(a, chat, p.id) : setStock(a, chat, p.id, it.size, it.value);
    case "set_price": {
      if (!it.value) return send(chat, t.badNum);
      const np = await updateProduct(a, chat, p.id, { price: it.value, old_price: p.old_price && p.old_price > it.value ? p.old_price : null });
      return np && send(chat, `${t.saved}: ${esc(pName(np, L))} — ${money(np.price)}`, kb([[btn(t.undo, "undo"), btn(t.manage, "p:" + p.id)]]));
    }
    case "discount": return applyDiscount(a, chat, p.id, it.percent || 0, it.percent ? null : it.value);
    case "remove_discount": return applyDiscount(a, chat, p.id, 0, null);
    case "hide": case "show": {
      const np = await updateProduct(a, chat, p.id, { hidden: it.action === "hide" }, { silent: true });
      return np && send(chat, `${np.hidden ? t.hidOk : t.shownOk}: ${esc(pName(np, L))}`, kb([[btn(t.undo, "undo"), btn(t.manage, "p:" + p.id)]]));
    }
    case "delete": return send(chat, t.delQ(esc(pName(p, L))), kb([[btn(t.delYes, "pxx:" + p.id), btn(t.pHide, "ph:" + p.id)]]));
    case "open": return showProduct(a, chat, p.id);
    case "search": { const f = fuzzy(products, it.query || text); return f.length ? listProducts(a, chat, 0, null, f.slice(0, 8).map((x) => x.p)) : send(chat, t.notFound); }
    case "summary": return send(chat, await buildSummary(L), await summaryKb(L));
    case "reviews": return pendingReviews(a, chat);
    default: return send(chat, t.unknown);
  }
}

/* ================= reviews ================= */
function reviewText(r, prod, L) {
  const t = T[L];
  return `${t.newRev}\n${"⭐".repeat(r.rating)}${"☆".repeat(5 - r.rating)}\n${t.prod}: <b>${esc(prod ? pName(prod, L) : r.product_id)}</b>\n${t.author}: ${esc(r.author_name || "—")}\n\n${esc(r.text || "")}${(r.photos || []).length ? `\n\n📷 ${r.photos.length}` : ""}`;
}
const reviewKb = (id, L) => kb([[btn(T[L].approve, `rv:${id}:a`), btn(T[L].reject, `rv:${id}:r`)]]);
async function sendReview(ad, r, prod) {
  const L = ad.lang;
  if ((r.photos || []).length > 1) await tg("sendMediaGroup", { chat_id: ad.tg_id, media: r.photos.slice(0, 4).map((u) => ({ type: "photo", media: u })) });
  const m = (r.photos || []).length === 1
    ? (await tg("sendPhoto", { chat_id: ad.tg_id, photo: r.photos[0], caption: reviewText(r, prod, L), parse_mode: "HTML", reply_markup: reviewKb(r.id, L) })).result
    : await send(ad.tg_id, reviewText(r, prod, L), reviewKb(r.id, L));
  if (m) await sb.from("bot_notes").insert({ kind: "review", ref: r.id, chat_id: ad.tg_id, message_id: m.message_id, is_photo: !!m.photo });
}
async function onReviewEvent(id) {
  const { data: r } = await sb.from("reviews").select("*").eq("id", id).maybeSingle();
  if (!r || r.status !== "pending") return;
  const prod = await getProduct(r.product_id);
  for (const ad of await allAdmins()) await sendReview(ad, r, prod);
}
async function pendingReviews(a, chat) {
  const { data } = await sb.from("reviews").select("*").eq("status", "pending").order("created_at").limit(10);
  if (!data?.length) return send(chat, T[a.lang].noPending);
  await send(chat, T[a.lang].pendingN(data.length));
  for (const r of data) await sendReview(a, r, await getProduct(r.product_id));
}
async function reviewAction(a, id, act) {
  const status = act === "a" ? "approved" : "rejected";
  const { data: r } = await sb.from("reviews").update({ status }).eq("id", id).select().maybeSingle();
  if (!r) return;
  const prod = await getProduct(r.product_id);
  const { data: notes } = await sb.from("bot_notes").select("*").eq("kind", "review").eq("ref", id);
  const admins = Object.fromEntries((await allAdmins()).map((x) => [x.tg_id, x]));
  for (const n of notes || []) {
    const L = admins[n.chat_id]?.lang || "ru", t = T[L];
    const mark = `${status === "approved" ? t.approved : t.rejected} · ${esc(a.name || "")}`;
    await editCard(n.chat_id, n.message_id, n.is_photo, reviewText(r, prod, L).replace(t.newRev, mark), kb([]));
  }
  await sb.from("bot_notes").delete().eq("kind", "review").eq("ref", id);
}

/* ================= summary ================= */
async function buildSummary(L, morning = false) {
  const t = T[L], ps = await allProducts();
  const vis = ps.filter((p) => !p.hidden), hid = ps.length - vis.length;
  const outs = vis.filter((p) => (p.stock ?? 0) <= 0);
  const lows = vis.filter((p) => p.stock > 0 && (p.stock_by_size ? Object.values(p.stock_by_size).some((q) => q <= 1) : p.stock <= 3));
  const { count } = await sb.from("reviews").select("id", { count: "exact", head: true }).eq("status", "pending");
  const lines = [morning ? t.morning : t.sumT, "", t.onSite(vis.length, hid)];
  if (outs.length) lines.push("", `<b>${t.outL} (${outs.length}):</b>`, ...outs.map((p) => "• " + esc(pName(p, L))));
  if (lows.length) {
    lines.push("", `<b>${t.lowL} (${lows.length}):</b>`);
    for (const p of lows) {
      const det = p.stock_by_size ? p.sizes.filter((z) => (p.stock_by_size[z] ?? 0) <= 1).map((z) => `${sizeLbl(z, p.size_unit, L)}: ${p.stock_by_size[z] ?? 0}`).join(", ") : `${p.stock} ${t.pcs}`;
      lines.push(`• ${esc(pName(p, L))} — ${det}`);
    }
  }
  if (!outs.length && !lows.length) lines.push("", t.allGood);
  if (count) lines.push("", t.revWait(count));
  return lines.join("\n").slice(0, 4000);
}
async function summaryKb(L) {
  const { count } = await sb.from("reviews").select("id", { count: "exact", head: true }).eq("status", "pending");
  return count ? kb([[btn(T[L].toRev, "revs")]]) : undefined;
}
async function morning() {
  for (const ad of await allAdmins()) await send(ad.tg_id, await buildSummary(ad.lang, true), await summaryKb(ad.lang));
}

/* ================= admins ================= */
async function adminsMenu(a, chat, editMsg) {
  const L = a.lang, t = T[L];
  if (a.role !== "main") return send(chat, t.onlyMain);
  const list = await allAdmins();
  const { data: inv } = await sb.from("bot_invites").select("*").is("used_by", null).gt("expires_at", new Date().toISOString()).eq("role", "admin");
  const lines = [t.admT, ""];
  for (const x of list) lines.push(`${x.role === "main" ? "👑" : "👤"} ${esc(x.name || x.tg_id)}${x.username ? " @" + esc(x.username) : ""}${x.role === "main" ? ` (${t.mainR})` : ""}`);
  if (inv?.length) lines.push("", `${t.invList}: ${inv.length}`);
  const rows = list.filter((x) => x.role !== "main").map((x) => [btn("❌ " + (x.name || x.tg_id), "ad:rm:" + x.tg_id)]);
  for (const i of inv || []) rows.push([btn(`${t.invRm} · ${i.code.slice(4, 8)}…`, "ad:ix:" + i.code)]);
  rows.unshift([btn(t.invBtn, "ad:inv")]);
  if (editMsg && (await editCard(chat, editMsg.message_id, false, lines.join("\n"), kb(rows)))) return;
  await send(chat, lines.join("\n"), kb(rows));
}
async function redeem(from, chat, code) {
  const { data: inv, error } = await sb.from("bot_invites").update({ used_by: from.id, used_at: new Date().toISOString() })
    .eq("code", code).is("used_by", null).gt("expires_at", new Date().toISOString()).select().maybeSingle();
  if (error) console.error("redeem", error);
  if (!inv) return send(chat, T.ru.badCode + "\n\n" + T.kk.badCode);
  if (inv.role === "main") { const { count } = await sb.from("bot_admins").select("tg_id", { count: "exact", head: true }).eq("role", "main"); if (count) return send(chat, T.ru.badCode); }
  const name = [from.first_name, from.last_name].filter(Boolean).join(" ") || from.username || String(from.id);
  const lang = /^kk/.test(from.language_code || "") ? "kk" : "ru";
  await sb.from("bot_admins").upsert({ tg_id: from.id, role: inv.role, name, username: from.username || null, lang, added_by: inv.created_by });
  await send(chat, T.ru.chooseLang, langKb());
  for (const ad of await allAdmins()) if (ad.role === "main" && ad.tg_id !== from.id) send(ad.tg_id, T[ad.lang].newAdmin(esc(name)));
}

/* ================= handlers ================= */
async function handleMessage(msg) {
  if (msg.chat.type !== "private") return;
  const chat = msg.chat.id, from = msg.from, text = (msg.text || "").trim();
  let a = await getAdmin(from.id);
  if (!a) {
    const code = text.startsWith("/start ") ? text.slice(7).trim() : /^(inv|main)_[a-z0-9]+$/.test(text) ? text : null;
    if (code) return redeem(from, chat, code);
    return send(chat, T.ru.notAdmin + "\n\n" + T.kk.notAdmin);
  }
  if (from.first_name && a.name !== [from.first_name, from.last_name].filter(Boolean).join(" ")) {
    a.name = [from.first_name, from.last_name].filter(Boolean).join(" "); await sb.from("bot_admins").update({ name: a.name, username: from.username || null }).eq("tg_id", a.tg_id);
  }
  const L = a.lang, t = T[L];

  // commands & menu
  const cmd = text.startsWith("/") ? text.split(/[\s@]/)[0].toLowerCase() : null;
  const act = menuAction(text);
  if (cmd === "/start" || cmd === "/help") { await clearState(a.tg_id); return send(chat, t.welcome, menuKb(a)); }
  if (cmd === "/cancel") { await clearState(a.tg_id); await clearDraft(a.tg_id); return send(chat, t.cancelled, menuKb(a)); }
  if (cmd === "/lang" || act === "mLang") return send(chat, t.chooseLang, langKb());
  if (cmd === "/new" || act === "mNew") {
    await clearState(a.tg_id);
    const d = await getDraft(a.tg_id);
    if (d && ((d.media || []).length || d.product)) return send(chat, t.draftExists, kb([[btn(t.bRestart, "d:restart"), btn(t.bBack, "d:back")]]));
    return send(chat, t.newHint);
  }
  if (cmd === "/products" || act === "mProducts") { await clearState(a.tg_id); return listProducts(a, chat, 0); }
  if (cmd === "/reviews" || act === "mReviews") return pendingReviews(a, chat);
  if (cmd === "/summary" || act === "mSummary") return send(chat, await buildSummary(L), await summaryKb(L));
  if (cmd === "/admins" || act === "mAdmins") return adminsMenu(a, chat);

  // media
  if (msg.photo || msg.video || msg.animation || msg.document || msg.video_note) return onMedia(a, chat, msg);

  // voice -> text
  let input = text;
  if (msg.voice || msg.audio) {
    if (!GKEY) return send(chat, t.voiceFail);
    typing(chat);
    try { input = await transcribe((msg.voice || msg.audio).file_id); } catch (e) { console.error(e); return send(chat, t.voiceFail); }
    if (!input) return send(chat, t.voiceFail);
    await send(chat, t.heard(esc(input)));
  }
  if (!input) return;

  // stateful
  const st = await getState(a.tg_id);
  if (st.mode === "form") return formStep(a, chat, st, input);
  if (st.mode) await clearState(a.tg_id);
  switch (st.mode) {
    case "d_field": {
      const d = await getDraft(a.tg_id); if (!d?.product) break;
      if (st.data.field === "price") { const n = num(input); if (n !== null) { d.product = normP({ ...d.product, price: n || null, old_price: null }); await saveDraft(a.tg_id, { product: d.product }); return showDraft(a, chat, d, true); } }
      const hints = { name: "Change only name_kk and name_ru (translate to the other language).", desc: "Change only desc_kk and desc_ru.", sizes: "Change only sizes, size_unit, stock_by_size, stock_total.", price: "Change only price/old_price." };
      return editDraftAI(a, chat, d, input, hints[st.data.field] || "");
    }
    case "d_answer": {
      const d = await getDraft(a.tg_id); if (!d?.product) break;
      const q = (d.questions || [])[0]; d.questions = (d.questions || []).slice(1);
      await saveDraft(a.tg_id, { questions: d.questions });
      return editDraftAI(a, chat, d, (q ? `Answer to "${q.q_ru}": ` : "") + input, "");
    }
    case "p_price": {
      const n = num(input); if (n === null) return send(chat, t.badNum);
      const p = await getProduct(st.data.id);
      const np = await updateProduct(a, chat, st.data.id, { price: n || null, old_price: p?.old_price && n && p.old_price > n ? p.old_price : null, badges: n && p?.old_price > n ? p.badges : (p?.badges || []).filter((b) => b !== "sale") });
      return np && sendCard(chat, productPhoto(np), t.saved + "\n\n" + cardText(np, L), kb([[btn(t.undo, "undo")], ...productKb(np, L).inline_keyboard]));
    }
    case "p_disc": {
      const n = num(input); if (n === null) return send(chat, t.badNum);
      return n <= 90 && !/₸|тг|тенге|теңге/.test(input) ? applyDiscount(a, chat, st.data.id, n, null) : applyDiscount(a, chat, st.data.id, 0, n);
    }
    case "p_edit": return editProductAI(a, chat, st.data.id, input, "Change only what the instruction asks (name/description usually). Keep other fields.");
    case "p_size": { const n = num(input); if (n === null) return send(chat, t.badNum); return setStock(a, chat, st.data.id, st.data.size, n); }
    case "p_total": { const n = num(input); if (n === null) return send(chat, t.badNum); return setStock(a, chat, st.data.id, null, n); }
    case "stock_text": {
      const p = await getProduct(st.data.id); if (!p) break;
      const pr = parsePairs(input, p.sizes);
      if (pr) {
        const o = Object.fromEntries(p.sizes.map((z) => [z, p.stock_by_size?.[z] ?? 0])); Object.assign(o, pr);
        if (!p.stock_by_size) for (const z of p.sizes) if (!(z in pr)) o[z] = 0;
        const np = await updateProduct(a, chat, p.id, { stock_by_size: o }); if (!np) return;
        return send(chat, t.saved + "\n" + stockLine(np, L), kb([[btn(t.undo, "undo"), btn(t.manage, "p:" + p.id)]]));
      }
      return editProductAI(a, chat, p.id, input, "Change only sizes / stock_by_size / stock_total. Sizes not mentioned keep their current quantity (0 if unknown).");
    }
    case "search": {
      const f = fuzzy(await allProducts(), input);
      return f.length ? listProducts(a, chat, 0, null, f.slice(0, 8).map((x) => x.p)) : send(chat, t.notFound);
    }
  }

  // active draft?
  const d = await getDraft(a.tg_id);
  if (d && ((d.media || []).length || d.product)) return onDraftText(a, chat, d, input);
  return freeText(a, chat, input);
}

async function handleCallback(cb) {
  const chat = cb.message?.chat.id, msg = cb.message, data = cb.data || "";
  const a = await getAdmin(cb.from.id);
  if (!a) {
    if (data.startsWith("lang:")) { /* fallthrough not allowed */ }
    return tg("answerCallbackQuery", { callback_query_id: cb.id, text: T.ru.notAdmin.slice(0, 190), show_alert: true });
  }
  tg("answerCallbackQuery", { callback_query_id: cb.id });
  const L = a.lang, t = T[L];
  const [k, x, y, z] = data.split(":");

  if (k === "lang") {
    await sb.from("bot_admins").update({ lang: x }).eq("tg_id", a.tg_id); a.lang = x;
    await editCard(chat, msg.message_id, false, T[x].langSet, kb([]));
    return send(chat, T[x].welcome, menuKb(a));
  }
  if (k === "d") {
    let d = await getDraft(a.tg_id);
    if (x === "restart") { await clearDraft(a.tg_id); return send(chat, t.newHint); }
    if (!d) return;
    if (x === "back") return d.product ? showDraft(a, chat, d, true) : send(chat, t.got(mediaCount(d).p, mediaCount(d).v));
    if (x === "cancel") { await clearDraft(a.tg_id); await clearState(a.tg_id); return editCard(chat, msg.message_id, !!msg.photo, t.cancelled, kb([])); }
    if (x === "parse" || x === "reparse") { if (x === "reparse") { d.product = null; await saveDraft(a.tg_id, { product: null, questions: [] }); } return parseDraft(a, chat, d); }
    if (x === "form") return startForm(a, chat);
    if (x === "pub") return publishDraft(a, chat, d);
    if (!d.product) return;
    if (x === "f") { await setState(a.tg_id, "d_field", { field: y }); return send(chat, ({ name: t.fName, price: t.fPrice, sizes: t.fSizes, desc: t.fDesc }[y] || "") + t.voice); }
    if (x === "who") {
      if (y) { d.product = normP({ ...d.product, who: y }); await saveDraft(a.tg_id, { product: d.product }); tg("deleteMessage", { chat_id: chat, message_id: msg.message_id }); return showDraft(a, chat, d); }
      return send(chat, t.whoQ, kb([["girl", "boy"], ["baby", "uni"]].map((r) => r.map((w) => btn((d.product.who === w ? "✅ " : "") + WHO[L][w], "d:who:" + w)))));
    }
    if (x === "type") {
      if (y) { d.product = normP({ ...d.product, type: y }); await saveDraft(a.tg_id, { product: d.product }); tg("deleteMessage", { chat_id: chat, message_id: msg.message_id }); return showDraft(a, chat, d); }
      return send(chat, t.typeQ, kb([P_TYPES.slice(0, 3), P_TYPES.slice(3)].map((r) => r.map((w) => btn((d.product.type === w ? "✅ " : "") + TYPES[L][w], "d:type:" + w)))));
    }
    if (x === "bdg") {
      if (y === "ok") { tg("deleteMessage", { chat_id: chat, message_id: msg.message_id }); return showDraft(a, chat, d); }
      if (y) {
        const b = new Set(d.product.badges || []); b.has(y) ? b.delete(y) : b.add(y);
        d.product = { ...d.product, badges: [...b] }; await saveDraft(a.tg_id, { product: d.product });
      }
      const rows = [["hit", "new", "sale"].map((w) => btn(((d.product.badges || []).includes(w) ? "✅ " : "▫️ ") + BDG[L][w], "d:bdg:" + w)), [btn(t.done, "d:bdg:ok")]];
      if (y) return editCard(chat, msg.message_id, false, t.badgesQ, kb(rows));
      return send(chat, t.badgesQ, kb(rows));
    }
    return;
  }
  if (k === "q") {
    const d = await getDraft(a.tg_id); if (!d?.product) return;
    const q = (d.questions || [])[0]; if (!q) return showDraft(a, chat, d, true);
    if (x === "x") { await setState(a.tg_id, "d_answer", {}); return editCard(chat, msg.message_id, false, "❓ " + esc(L === "kk" ? q.q_kk : q.q_ru) + "\n\n" + t.writeAnswer, kb([])); }
    const o = q.options[+x]; let patch = {};
    try { patch = JSON.parse(o.patch_json || "{}"); } catch (_) {}
    d.product = applyPatch(d.product, patch); d.questions = d.questions.slice(1);
    await saveDraft(a.tg_id, { product: d.product, questions: d.questions });
    await editCard(chat, msg.message_id, false, "❓ " + esc(L === "kk" ? q.q_kk : q.q_ru) + "\n→ <b>" + esc(L === "kk" ? o.label_kk : o.label_ru) + "</b>", kb([]));
    return askQuestionOrCard(a, chat, d);
  }
  if (k === "fw" || k === "ft") { const st = await getState(a.tg_id); if (st.mode === "form") { editCard(chat, msg.message_id, false, msg.text + " → " + (k === "fw" ? WHO[L][x] : TYPES[L][x]), kb([])); return formStep(a, chat, st, null, x); } return; }

  // products
  if (k === "pl") return listProducts(a, chat, +x, msg);
  if (k === "srch") { await setState(a.tg_id, "search", {}); return send(chat, t.searchQ); }
  if (k === "nm") return namesJob(a, chat);
  if (k === "nmok" || k === "nmattr" || k === "nmno") return namesApply(a, chat, msg, k, x);
  if (k === "p") return showProduct(a, chat, x);
  if (k === "pe") { await setState(a.tg_id, y === "price" ? "p_price" : "p_edit", { id: x }); return send(chat, (y === "price" ? t.fPrice : t.fEdit) + t.voice); }
  if (k === "pd") {
    if (y === "x") { await setState(a.tg_id, "p_disc", { id: x }); return send(chat, t.discAsk); }
    if (y !== undefined) return applyDiscount(a, chat, x, +y, null);
    const p = await getProduct(x); if (!p) return;
    if (!p.price && !p.old_price) return send(chat, t.needPrice);
    const cur = p.old_price ? `${money(p.price)} (−${Math.round((1 - p.price / p.old_price) * 100)}%)` : t.noDisc;
    return send(chat, t.discQ(cur), kb([[10, 15, 20].map((n) => btn(`−${n}%`, `pd:${x}:${n}`)), [25, 30, 50].map((n) => btn(`−${n}%`, `pd:${x}:${n}`)), [btn(t.discOwn, `pd:${x}:x`)], p.old_price ? [btn(t.discRm, `pd:${x}:0`)] : []]));
  }
  if (k === "ps") return stockMenu(a, chat, x, msg);
  if (k === "pss") {
    const p = await getProduct(x); if (!p) return; const size = p.sizes[+y];
    await setState(a.tg_id, "p_size", { id: x, size });
    return send(chat, t.sizeQ(sizeLbl(size, p.size_unit, L)), kb([[0, 1, 2, 3, 4, 5].map((n) => btn(String(n), `psv:${x}:${y}:${n}`))]));
  }
  if (k === "psv") { await clearState(a.tg_id); const p = await getProduct(x); if (!p) return; editCard(chat, msg.message_id, false, msg.text + " → " + z, kb([])); return setStock(a, chat, x, p.sizes[+y], +z); }
  if (k === "psx") { await setState(a.tg_id, "stock_text", { id: x }); const p = await getProduct(x); return send(chat, t.fSizes + t.voice + (p ? "\n\n" + stockLine(p, L) : "")); }
  if (k === "pst") { await setState(a.tg_id, "p_total", { id: x }); return send(chat, t.totalQ); }
  if (k === "qp") {
    const p = await getProduct(x); if (!p) return; editCard(chat, msg.message_id, false, "✓ " + esc(pName(p, L)), kb([]));
    if (z !== undefined) return p.sizes.includes(y) ? setStock(a, chat, x, y, +z) : send(chat, t.badSizes);
    return askStockSize(a, chat, p, +y);
  }
  if (k === "qs") { const p = await getProduct(x); if (!p) return; editCard(chat, msg.message_id, false, msg.text + " ✓", kb([])); return setStock(a, chat, x, y === "t" ? null : p.sizes[+y], +z); }
  if (k === "ph") {
    const p = await getProduct(x); if (!p) return;
    const np = await updateProduct(a, chat, x, { hidden: !p.hidden }, { silent: true }); if (!np) return;
    if (msg.photo || msg.caption) return editCard(chat, msg.message_id, true, cardText(np, L), productKb(np, L));
    return send(chat, `${np.hidden ? t.hidOk : t.shownOk}: ${esc(pName(np, L))}`, kb([[btn(t.undo, "undo"), btn(t.manage, "p:" + x)]]));
  }
  if (k === "px") { const p = await getProduct(x); if (!p) return; return send(chat, t.delQ(esc(pName(p, L))), kb([[btn(t.delYes, "pxx:" + x), btn(t.pHide, "ph:" + x)], [btn("◀️", "p:" + x)]])); }
  if (k === "pxx") {
    const p = await getProduct(x); if (!p) return;
    const { data: files } = await sb.storage.from(BUCKET).list(x);
    if (files?.length) await sb.storage.from(BUCKET).remove(files.map((f) => `${x}/${f.name}`));
    await sb.from("products").delete().eq("id", x);
    return editCard(chat, msg.message_id, false, `${t.deleted}: ${esc(pName(p, L))}`, kb([[btn(t.pList, "pl:0")]]));
  }
  if (k === "pm") { await setState(a.tg_id, "media_add", { id: x, n: 0 }); return send(chat, t.mediaQ, kb([[btn(t.done, "pmd:" + x)]])); }
  if (k === "pmd") { await clearState(a.tg_id); editCard(chat, msg.message_id, false, msg.text || t.saved, kb([])); return showProduct(a, chat, x); }
  if (k === "undo") {
    const u = JSON.parse((await kvGet("undo:" + a.tg_id)) || "null"); if (!u) return;
    await sb.from("products").update(u.prev).eq("id", u.id);
    await kvSet("undo:" + a.tg_id, "null");
    const up = await getProduct(u.id);
    editCard(chat, msg.message_id, !!msg.photo, `${t.undone}: ${esc(up ? pName(up, L) : u.id)}`, kb([[btn(t.manage, "p:" + u.id)]]));
    return;
  }

  // reviews
  if (k === "rv") return reviewAction(a, x, y);
  if (k === "revs") return pendingReviews(a, chat);

  // admins
  if (k === "ad") {
    if (a.role !== "main") return send(chat, t.onlyMain);
    if (x === "inv") {
      const code = "inv_" + rnd(10);
      await sb.from("bot_invites").insert({ code, role: "admin", created_by: a.tg_id });
      await send(chat, t.invMsg(`https://t.me/${BOT_USER}?start=${code}`), kb([[btn(t.invRm, "ad:ix:" + code)]]));
      return;
    }
    if (x === "ix") { await sb.from("bot_invites").delete().eq("code", y).is("used_by", null); await send(chat, t.invRemoved); return adminsMenu(a, chat); }
    if (x === "rm") { const ad = await getAdmin(+y); if (!ad) return; return send(chat, t.rmQ(esc(ad.name || y)), kb([[btn(t.rmYes, "ad:rmok:" + y), btn("✖️", "ad:list")]])); }
    if (x === "rmok") {
      const ad = await getAdmin(+y); if (!ad || ad.role === "main") return;
      await sb.from("bot_admins").delete().eq("tg_id", +y); await sb.from("bot_state").delete().eq("tg_id", +y); await sb.from("bot_drafts").delete().eq("tg_id", +y);
      send(+y, T[ad.lang].kicked, { remove_keyboard: true });
      await editCard(chat, msg.message_id, false, `${t.rmDone}: ${esc(ad.name || y)}`, kb([]));
      return adminsMenu(a, chat);
    }
    if (x === "list") return adminsMenu(a, chat, msg);
  }
}

async function handle(u) {
  try {
    if (u.message) await handleMessage(u.message);
    else if (u.callback_query) await handleCallback(u.callback_query);
  } catch (e) { console.error("handle", e?.stack || e); }
}

/* ================= server ================= */
Deno.serve(async (req) => {
  const url = new URL(req.url);
  if (req.method === "GET") {
    if (url.searchParams.get("setup") === "1") {
      const r = await tg("setWebhook", { url: FN_URL, secret_token: (await sha("adi:" + TOKEN)).slice(0, 48), allowed_updates: ["message", "callback_query"], max_connections: 40 });
      const me = await tg("getMe");
      return json({ webhook: r, bot: me.result?.username, gemini: !!GKEY });
    }
    return new Response("ADI SHOP bot is running");
  }
  const ev = url.searchParams.get("event");
  if (ev) {
    const key = await kvGet("cron_key");
    if (!key || req.headers.get("x-cron-key") !== key) return new Response("forbidden", { status: 403 });
    const body = await req.json().catch(() => ({}));
    const job = ev === "review" ? onReviewEvent(body.id) : ev === "morning" ? morning() : Promise.resolve();
    // @ts-ignore
    if (globalThis.EdgeRuntime?.waitUntil) EdgeRuntime.waitUntil(job); else await job;
    return json({ ok: true });
  }
  if (req.headers.get("x-telegram-bot-api-secret-token") !== (await sha("adi:" + TOKEN)).slice(0, 48)) return new Response("unauthorized", { status: 401 });
  const upd = await req.json().catch(() => null);
  if (!upd) return new Response("ok");
  const job = handle(upd);
  // @ts-ignore
  if (globalThis.EdgeRuntime?.waitUntil) EdgeRuntime.waitUntil(job); else await job;
  return new Response("ok");
});
