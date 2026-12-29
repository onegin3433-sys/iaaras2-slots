(() => {
"use strict";
const tg=window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
const $=id=>document.getElementById(id);
const symbols=['<img class="reel-symbol-image cherry-symbol-image" src="/cherry-transparent.webp?v=20261130-4" alt="">','<img class="reel-symbol-image lemon-symbol-image" src="/lemon-slot.webp?v=1" alt="">', '<img class="reel-symbol-image grape-symbol-image" src="/grape-v2.webp?v=20261130-6" alt="">' ,'<img class="reel-symbol-image clover-symbol-image" src="/diamond-girl.webp" alt="">','<img class="reel-symbol-image bell-symbol-image" src="/bell-girl-v4.webp?v=20261130-1" alt="">','<img class="reel-symbol-image joker-symbol-image" src="/joker-girl.webp" alt="JOKER">','<img class="reel-symbol-image diamond-symbol-image" src="/clover-girl.webp?v=20261130-new1" alt="DIAMOND">','<img class="reel-symbol-image seven-girl-symbol-image" src="/seven-girl.webp?v=3" alt="">'];
const I18N={"ru":{"welcome":"ТВОЯ УДАЧА НАЧИНАЕТСЯ ЗДЕСЬ","balance":"ТВОИ СПИНЫ","pointsTab":"SHOP","pointsLabel":"Iaaras2 Points","topup":"＋ ПОПОЛНИТЬ","lines":"5 ЛИНИЙ ВЫИГРЫША","three":"3 В РЯД = ПОБЕДА","result":"СОВПАДЕНИЕ ТРЁХ СИМВОЛОВ НА ЛИНИИ — ПОБЕДА","bet":"ОБЩАЯ СТАВКА","spin":"КРУТИТЬ БАРАБАНЫ","note":"Один спин — одна попытка. Выигрыш начисляется в Iaaras2 Points.","game":"ИГРА","shop":"МАГАЗИН","top":"ТОП","bonus":"БОНУСЫ","profile":"ПРОФИЛЬ","shopTitle":"МАГАЗИН СПИНОВ","shopDesc":"Покупай спины и VIP за Telegram Stars.","legal":"Покупки оплачиваются Telegram Stars. VIP навсегда удваивает все выигрыши.","topTitle":"ТОП ИГРОКОВ","topDesc":"Рейтинг по Iaaras2 Points", "topAll":"ВСЁ ВРЕМЯ","topMonth":"ЗА МЕСЯЦ","topWeek":"ЗА НЕДЕЛЮ","topAllNote":"Общий рейтинг за всё время","topMonthNote":"Обновляется автоматически 1-го числа каждого месяца","topWeekNote":"Обновляется автоматически каждый понедельник","loading":"ЗАГРУЗКА РЕЙТИНГА…","empty":"ПОКА НЕТ ИГРОКОВ В РЕЙТИНГЕ","leader":"LEADERBOARD","offer":"EXCLUSIVE OFFERS","yourLuck":"ТВОЯ УДАЧА НАЧИНАЕТСЯ ЗДЕСЬ","virtual":"✦ виртуальные монеты","openTelegram":"Открой игру через Telegram","insufficient":"Недостаточно монет","spinning":"БАРАБАНЫ ВРАЩАЮТСЯ…","win":"ПОБЕДА!","next":"В СЛЕДУЮЩИЙ РАЗ ПОВЕЗЁТ!","try":"ПОПРОБУЙ ЕЩЁ РАЗ","server":"Ошибка сервера","request":"Не удалось выполнить запрос","badGrid":"Некорректный ответ барабанов","topError":"Не удалось загрузить рейтинг","paidFail":"Платёж не прошёл","bonuses":"Бонусы появятся в следующем обновлении","profileSoon":"Профиль появится в следующем обновлении","soundOn":"🔊 ЗВУК ВКЛ","soundOff":"🔇 ЗВУК ВЫКЛ","upper":"ВЕРХНЯЯ","middle":"СРЕДНЯЯ","lower":"НИЖНЯЯ","diagDown":"ДИАГОНАЛЬ ↘","diagUp":"ДИАГОНАЛЬ ↗","coins":"монет","chat":"ЧАТ"},"en":{"welcome":"YOUR LUCK STARTS HERE","balance":"YOUR SPINS","pointsTab":"SHOP","topup":"＋ TOP UP","lines":"5 WINNING LINES","three":"3 IN A ROW = WIN","result":"MATCH THREE SYMBOLS ON A LINE TO WIN","bet":"TOTAL BET","spin":"SPIN THE REELS","note":"One spin is one try. Winnings are credited as Iaaras2 Points.","game":"GAME","shop":"SHOP","top":"TOP","bonus":"BONUSES","profile":"PROFILE","shopTitle":"SPIN SHOP","shopDesc":"Buy spins and VIP with Telegram Stars.","legal":"Purchases are paid with Telegram Stars. Permanent VIP doubles all winnings.","topTitle":"TOP PLAYERS","topDesc":"Ranking by Iaaras2 Points", "topAll":"ALL TIME","topMonth":"MONTH","topWeek":"WEEK","topAllNote":"Overall ranking for all time","topMonthNote":"Resets automatically on the 1st of each month","topWeekNote":"Resets automatically every Monday","loading":"LOADING LEADERBOARD…","empty":"NO PLAYERS IN THE LEADERBOARD YET","leader":"LEADERBOARD","offer":"EXCLUSIVE OFFERS","yourLuck":"YOUR LUCK STARTS HERE","virtual":"✦ virtual coins","openTelegram":"Open the game through Telegram","insufficient":"Not enough coins","spinning":"REELS SPINNING…","win":"YOU WIN!","next":"BETTER LUCK NEXT TIME!","try":"PLEASE TRY AGAIN","server":"Server error","request":"Request failed","badGrid":"Invalid reels response","topError":"Could not load leaderboard","paidFail":"Payment failed","bonuses":"Bonuses are coming in a future update","profileSoon":"Profile is coming in a future update","soundOn":"🔊 SOUND ON","soundOff":"🔇 SOUND OFF","upper":"TOP","middle":"MIDDLE","lower":"BOTTOM","diagDown":"DIAGONAL ↘","diagUp":"DIAGONAL ↗","coins":"coins","chat":"CHAT"},"es":{"welcome":"TU SUERTE EMPIEZA AQUÍ","balance":"TUS GIROS","pointsTab":"TIENDA","topup":"＋ RECARGAR","lines":"5 LÍNEAS GANADORAS","three":"3 EN LÍNEA = PREMIO","result":"ALINEÁ TRES SÍMBOLOS EN UNA LÍNEA PARA GANAR","bet":"APUESTA TOTAL","spin":"GIRAR RODILLOS","note":"Un giro es un intento. Los premios se acreditan en Iaaras2 Points.","game":"JUEGO","shop":"TIENDA","top":"TOP","bonus":"BONOS","profile":"PERFIL","shopTitle":"TIENDA DE GIROS","shopDesc":"Comprá giros y VIP con Telegram Stars.","legal":"Las compras se pagan con Telegram Stars. El VIP permanente duplica todos los premios.","topTitle":"MEJORES JUGADORES","topDesc":"Ranking por Iaaras2 Points", "topAll":"HISTÓRICO","topMonth":"DEL MES","topWeek":"DE LA SEMANA","topAllNote":"Ranking general de todos los tiempos","topMonthNote":"Se reinicia automáticamente el día 1 de cada mes","topWeekNote":"Se reinicia automáticamente cada lunes","loading":"CARGANDO CLASIFICACIÓN…","empty":"TODAVÍA NO HAY JUGADORES EN EL RANKING","leader":"CLASIFICACIÓN","offer":"OFERTAS EXCLUSIVAS","yourLuck":"TU SUERTE EMPIEZA AQUÍ","virtual":"✦ monedas virtuales","openTelegram":"Abrí el juego desde Telegram","insufficient":"No tenés suficientes monedas","spinning":"GIRANDO LOS RODILLOS…","win":"¡GANASTE!","next":"¡LA PRÓXIMA SERÁ!","try":"INTENTÁ DE NUEVO","server":"Error del servidor","request":"No se pudo completar la solicitud","badGrid":"Respuesta de rodillos inválida","topError":"No se pudo cargar el ranking","paidFail":"El pago no se realizó","bonuses":"Los bonos llegarán en una próxima actualización","profileSoon":"El perfil llegará en una próxima actualización","soundOn":"🔊 SONIDO ACTIVADO","soundOff":"🔇 SONIDO DESACTIVADO","upper":"SUPERIOR","middle":"CENTRAL","lower":"INFERIOR","diagDown":"DIAGONAL ↘","diagUp":"DIAGONAL ↗","coins":"monedas","chat":"CHAT"}};
let language=["ru","en","es"].includes(localStorage.getItem("iaaras2-language"))?localStorage.getItem("iaaras2-language"):"es";
const tr=key=>I18N[language]?.[key]||I18N.ru[key]||key;
const RULES_I18N={
ru:{title:"ПРАВИЛА ИГРЫ",intro:"Собери три одинаковых символа на одной из пяти линий и получи Iaaras2 Points!",how:"КАК НАЧИСЛЯЮТСЯ POINTS",step1:"Каждый запуск барабанов расходует один спин.",step2:"На каждой из пяти линий проверяются три символа.",step3:"За совпадение начисляются Points по коэффициенту символа.",step4:"Выигрыши по нескольким линиям складываются.",example:"<b>Пример:</b> три 🍒 на линии = <strong>8 Iaaras2 Points</strong> за один спин.",table:"ТАБЛИЦА ВЫИГРЫШЕЙ",cherry:"Вишни",lemon:"Лимон",grape:"Виноград",clover:"Клевер",bell:"Колокольчик",diamond:"Бриллиант",seven:"Семёрка",joker:"Джокер",jokerInfo:"<b>🃏 Джокер — универсальный символ.</b> Он заменяет недостающий символ. Если на линии выпали только джокеры, комбинация рассчитывается как семёрка — ×45.",foot:"Points начисляются только за выигрыш. Если комбинации нет, игрок не получает Points, но спин расходуется. Points нельзя тратить на спины или ставки."},
en:{title:"GAME RULES",intro:"Match three identical symbols on any of the five paylines to earn Iaaras2 Points!",how:"HOW POINTS ARE AWARDED",step1:"Each spin uses one available spin.",step2:"Three symbols are checked on each of the five paylines.",step3:"Matching symbols award Points using the symbol multiplier.",step4:"Points from multiple winning lines are added together.",example:"<b>Example:</b> three 🍒 on a line = <strong>8 Iaaras2 Points</strong> for one spin.",table:"PAYOUT TABLE",cherry:"Cherries",lemon:"Lemon",grape:"Grapes",clover:"Clover",bell:"Bell",diamond:"Diamond",seven:"Seven",joker:"Joker",jokerInfo:"<b>🃏 The Joker is a wild symbol.</b> It replaces a missing symbol. If a payline contains only Jokers, the combination pays as Seven — ×45.",foot:"Points are awarded only for winning combinations. If there is no win, no Points are earned, but the spin is still used. Points cannot be spent on spins or bets."},
es:{title:"REGLAS DEL JUEGO",intro:"¡Alineá tres símbolos iguales en cualquiera de las cinco líneas para ganar Iaaras2 Points!",how:"CÓMO SE OTORGAN LOS POINTS",step1:"Cada giro consume un giro disponible.",step2:"Se comprueban tres símbolos en cada una de las cinco líneas.",step3:"Las combinaciones ganadoras otorgan Points según el multiplicador del símbolo.",step4:"Los Points de varias líneas ganadoras se suman.",example:"<b>Ejemplo:</b> tres 🍒 en una línea = <strong>8 Iaaras2 Points</strong> por un giro.",table:"TABLA DE PREMIOS",cherry:"Cerezas",lemon:"Limón",grape:"Uvas",clover:"Trébol",bell:"Campana",diamond:"Diamante",seven:"Siete",joker:"Comodín",jokerInfo:"<b>🃏 El comodín es un símbolo universal.</b> Reemplaza el símbolo que falta. Si una línea tiene solo comodines, paga como Siete — ×45.",foot:"Los Points se otorgan solo por combinaciones ganadoras. Si no hay premio, no se reciben Points, pero el giro se consume. Los Points no se pueden usar para jugar ni apostar."}
};

function applyLanguage(){
 document.documentElement.lang=language;
 const map={
 ".hero p":"welcome","#balance-label":"balance","#points-label":"pointsLabel","#shop-open":"topup",
 ".payline-legend span:first-child":"lines",".payline-legend span:last-child":"three",
 "#result":"result",".bet-value small":"bet","#spin small":"spin",
 ".machine-note":"note","#nav-game .nav-label":"game","#nav-shop .nav-label":"shop","#nav-top .nav-label":"top",
 "#nav-bonus .nav-label":"bonus","#nav-profile .nav-label":"profile",
 "#shop-modal .eyebrow":"offer","#shop-modal h2":"shopTitle","#shop-modal .muted":"shopDesc",
 "#shop-modal .legal":"legal","#top-modal .eyebrow":"leader","#top-modal h2":"topTitle",
 "#top-modal .muted":"topDesc",".chat-link":"chat"
 };
 for(const [selector,key] of Object.entries(map)){const el=document.querySelector(selector);if(el){if(selector==="#spin small")el.textContent=tr(key);else el.textContent=tr(key);}}
 const navTranslations=[["nav-game","game"],["nav-shop","pointsTab"],["nav-top","top"],["nav-bonus","bonus"],["nav-profile","profile"]];
 navTranslations.forEach(([id,key])=>{const button=$(id);const label=button?.querySelector(".nav-label");if(label)label.textContent=tr(key);});
 document.querySelectorAll("[data-pack]").forEach((el,i)=>{const amount=["1 000","5 500","15 000"][i];const stars=["50","200","500"][i];el.innerHTML="<b>✦ "+amount+" "+tr("coins")+"</b><span>⭐ "+stars+" Stars</span>";});
 refreshUtilityButtons();
 document.querySelectorAll("[data-rule]").forEach(el=>{const key=el.dataset.rule;const value=RULES_I18N[language]?.[key]??RULES_I18N.en[key];if(value!==undefined)el.innerHTML=value;});
 $("language-select").value=language;
 localizeExtended();
}

const EXTRA_I18N={
ru:{shopDesc:"Пополняй спины или открывай VIP с постоянным множителем ×2.",payLegal:"Оплата проходит через Telegram Stars. Спины и VIP начисляются только после подтверждения платежа.",bonusTitle:"БОНУСЫ И ЗАДАНИЯ",bonusDesc:"Забирай ежедневные спины и выполняй одноразовые задания.",streak:"ТВОЯ СЕРИЯ:",daily:"ЕЖЕДНЕВНЫЙ БОНУС",claim:"ЗАБРАТЬ БОНУС",subscribe:"ПОДПИШИСЬ НА КАНАЛ",subscribe2:"ПОДПИШИСЬ НА ВТОРОЙ КАНАЛ",join:"ВСТУПИ В НАШ ЧАТ",bot:"ПЕРЕЙДИ В НАШ БОТ",oneTime:"Одноразовое задание · награда выдаётся только один раз",invite:"ПРИГЛАСИ ДРУГА",profileTitle:"МОЙ ПРОФИЛЬ",profileDesc:"Выбери нужный раздел",stats:"СТАТИСТИКА",referrals:"МОИ РЕФЕРАЛЫ",rules:"ПРАВИЛА",topTitle:"ТОП ИГРОКОВ",all:"ВСЁ ВРЕМЯ",month:"ЗА МЕСЯЦ",week:"ЗА НЕДЕЛЮ",copy:"КОПИРОВАТЬ"},
en:{shopDesc:"Top up your spins or unlock VIP with a permanent ×2 multiplier.",payLegal:"Payments are made with Telegram Stars. Spins and VIP are credited only after payment confirmation.",bonusTitle:"BONUSES & TASKS",bonusDesc:"Claim daily spins and complete one-time tasks.",streak:"YOUR STREAK:",daily:"DAILY BONUS",claim:"CLAIM BONUS",subscribe:"SUBSCRIBE TO THE CHANNEL",subscribe2:"SUBSCRIBE TO THE SECOND CHANNEL",join:"JOIN OUR CHAT",bot:"VISIT OUR BOT",oneTime:"One-time task · reward can only be claimed once",invite:"INVITE A FRIEND",profileTitle:"MY PROFILE",profileDesc:"Choose a section",stats:"STATISTICS",referrals:"MY REFERRALS",rules:"RULES",topTitle:"TOP PLAYERS",all:"ALL TIME",month:"THIS MONTH",week:"THIS WEEK",copy:"COPY"},
es:{shopDesc:"Recargá tus giros o desbloqueá VIP con multiplicador permanente ×2.",payLegal:"Los pagos se realizan con Telegram Stars. Los giros y el VIP se acreditan solo después de confirmar el pago.",bonusTitle:"BONOS Y TAREAS",bonusDesc:"Reclamá giros diarios y completá tareas de una sola vez.",streak:"TU RACHA:",daily:"BONO DIARIO",claim:"RECLAMAR BONO",subscribe:"SUSCRIBITE AL CANAL",subscribe2:"SUSCRIBITE AL SEGUNDO CANAL",join:"UNITE A NUESTRO CHAT",bot:"VISITÁ NUESTRO BOT",oneTime:"Tarea única · la recompensa se puede reclamar una sola vez",invite:"INVITÁ A UN AMIGO",profileTitle:"MI PERFIL",profileDesc:"Elegí una sección",stats:"ESTADÍSTICAS",referrals:"MIS REFERIDOS",rules:"REGLAS",topTitle:"MEJORES JUGADORES",all:"HISTÓRICO",month:"ESTE MES",week:"ESTA SEMANA",copy:"COPIAR"}
};

Object.assign(EXTRA_I18N.ru,{autoSpin:"АВТОСПИН",autoChoose:"ВЫБЕРИ КОЛИЧЕСТВО СПИНОВ",autoRemaining:"АВТОСПИН: {n} ОСТАЛОСЬ",autoStopping:"ОСТАНОВКА ПОСЛЕ ТЕКУЩЕГО СПИНА…",spinsEnded:"Спины закончились",collectionSummary:"ФОТО · 9 УРОВНЕЙ",photoLabel:"ФОТО №{n}",notOwned:"ЕЩЁ НЕТ",craftButton:"СОЗДАТЬ №{n} · 4 ШТ. · 100 IP",maxLevel:"МАКСИМАЛЬНЫЙ УРОВЕНЬ",craftHint:"Для крафта нужны 4 одинаковые фотографии и 100 IP. Нажми на фото, чтобы открыть его крупно.",collectionLoading:"ЗАГРУЗКА КОЛЛЕКЦИИ…",collectionError:"Ошибка загрузки",photoUnavailable:"Фото недоступно",photoOpen:"Открыть фото {n}",photoTitle:"ФОТО №{n}",ownedCount:"В наличии: {n}",craftDone:"Крафт выполнен: создана фотография следующего уровня. Списано 100 IP.",craftFailed:"Не удалось выполнить крафт",noPhotoAccess:"Нет доступа к фотографии"});
Object.assign(EXTRA_I18N.en,{autoSpin:"AUTO SPIN",autoChoose:"CHOOSE NUMBER OF SPINS",autoRemaining:"AUTO SPIN: {n} LEFT",autoStopping:"STOPPING AFTER THE CURRENT SPIN…",spinsEnded:"No spins left",collectionSummary:"PHOTOS · 9 LEVELS",photoLabel:"PHOTO #{n}",notOwned:"NOT YET",craftButton:"CREATE #{n} · 4 PCS · 100 IP",maxLevel:"MAXIMUM LEVEL",craftHint:"Crafting requires 4 identical photos and 100 IP. Tap a photo to view it larger.",collectionLoading:"LOADING COLLECTION…",collectionError:"Loading error",photoUnavailable:"Photo unavailable",photoOpen:"Open photo {n}",photoTitle:"PHOTO #{n}",ownedCount:"Owned: {n}",craftDone:"Craft complete: next-level photo created. 100 IP deducted.",craftFailed:"Could not complete crafting",noPhotoAccess:"No access to this photo"});
Object.assign(EXTRA_I18N.es,{autoSpin:"GIRO AUTOMÁTICO",autoChoose:"ELEGÍ LA CANTIDAD DE GIROS",autoRemaining:"GIRO AUTOMÁTICO: QUEDAN {n}",autoStopping:"SE DETENDRÁ DESPUÉS DEL GIRO ACTUAL…",spinsEnded:"No te quedan giros",collectionSummary:"FOTOS · 9 NIVELES",photoLabel:"FOTO N.º {n}",notOwned:"TODAVÍA NO",craftButton:"CREAR N.º {n} · 4 UNID. · 100 IP",maxLevel:"NIVEL MÁXIMO",craftHint:"Para crear el siguiente nivel necesitás 4 fotos iguales y 100 IP. Tocá una foto para verla ampliada.",collectionLoading:"CARGANDO COLECCIÓN…",collectionError:"Error al cargar",photoUnavailable:"Foto no disponible",photoOpen:"Abrir foto {n}",photoTitle:"FOTO N.º {n}",ownedCount:"En posesión: {n}",craftDone:"¡Creación completada! Se creó la foto del siguiente nivel. Se descontaron 100 IP.",craftFailed:"No se pudo completar la creación",noPhotoAccess:"No tenés acceso a esta foto"});

Object.assign(EXTRA_I18N.ru,{albumPhoto:"ФОТО {n}",albumCount:"{n} / 3"});
Object.assign(EXTRA_I18N.en,{albumPhoto:"PHOTO {n}",albumCount:"{n} / 3"});
Object.assign(EXTRA_I18N.es,{albumPhoto:"FOTO {n}",albumCount:"{n} / 3"});
const fmtI18n=(key,n)=>xt(key).replace("{n}",String(n));

const xt=k=>EXTRA_I18N[language]?.[k]||EXTRA_I18N.en[k]||k;

/* Extended static-screen labels */
Object.assign(EXTRA_I18N.ru,{shopHeading:"МАГАЗИН СПИНОВ",vipForever:"👑 VIP НАВСЕГДА",vipDesc:"×2 ко всем выигрышам · золотое выделение профиля в ТОПе · навсегда",pack:"Пакет спинов",discount5:"Скидка 5%",discount10:"Скидка 10%",discount15:"Скидка 15%",discount20:"Скидка 20%",dailyLegal:"Не пропускай дни: бонус растёт до 65 спинов в день.",goChannel:"ПЕРЕЙТИ В КАНАЛ ↗",goChat:"ПЕРЕЙТИ В ЧАТ ↗",goBot:"ПЕРЕЙТИ В БОТ ↗",check:"ПРОВЕРИТЬ ПОДПИСКУ",checkJoin:"ПРОВЕРИТЬ УЧАСТИЕ",claim30:"ЗАБРАТЬ 30 СПИНОВ",refTitle:"МОИ РЕФЕРАЛЫ",statsTitle:"МОЯ СТАТИСТИКА",rulesTitle:"ПРАВИЛА ИГРЫ",periodLabel:"Период рейтинга",channelTask:"Подпишись и нажми «Проверить подписку»",chatTask:"Вступи в чат и нажми «Проверить участие»",botTask:"Перейди в бот и нажми «Забрать 30 спинов»",claimStatus:"НАГРАДА ПОЛУЧЕНА: +30 СПИНОВ",bonusStatus:"Не пропускай дни — серия продолжается до 65 спинов",refExplain:"За каждого друга, который впервые войдёт по твоей ссылке: ему +30 спинов и тебе +30 спинов. Дополнительно ты получаешь +5 спинов за каждые 500 Points, которые он заработает. Награды за каждый порог начисляются один раз.",yourPlayers:"ТВОИ ИГРОКИ",invited:"ПРИГЛАШЕНО",active:"АКТИВНЫЕ",refPoints:"POINTS РЕФЕРАЛОВ",earned:"ЗАРАБОТАНО",activity:"ТВОЙ БОНУС ЗА АКТИВНОСТЬ",nextReward:"СЛЕДУЮЩАЯ НАГРАДА",noPlayers:"ПОКА НЕТ ПРИГЛАШЁННЫХ ИГРОКОВ",statsSpins:"ОСТАЛОСЬ СПИНОВ",statsTotal:"ВСЕГО СПИНОВ",statsWins:"ВЫИГРЫШНЫХ СПИНОВ",statsWon:"ВСЕГО ВЫИГРАНО",statsBiggest:"КРУПНЕЙШИЙ ВЫИГРЫШ",heroEyebrow:"ДОБРО ПОЖАЛОВАТЬ В КЛУБ",pointsWins:"ТВОИ ВЫИГРЫШИ",jackpot:"✦ ROYAL JACKPOT ✦",storeEyebrow:"МАГАЗИН",shopHeading:"МАГАЗИН <span>СПИНОВ</span>",payLegal:"Оплата проходит через Telegram Stars. Спины и VIP начисляются только после подтверждения платежа.",bonusEyebrow:"НАГРАДЫ И ЗАДАНИЯ",bonusTitle:"БОНУСЫ <span>И ЗАДАНИЯ</span>",streak:"ТВОЯ СЕРИЯ:",daily:"ЕЖЕДНЕВНЫЙ БОНУС",claim:"ЗАБРАТЬ БОНУС",bonusStatus:"Не пропускай дни — бонус растёт до 65 спинов в день.",ladder:"День 1 — 20 · День 2 — 25 · День 3 — 30 · День 4 — 35 · День 5 — 40 · День 6 — 45 · День 7 — 50 · День 8 — 55 · День 9 — 60 · День 10+ — 65 спинов",subscribe:"ПОДПИШИСЬ НА КАНАЛ",oneTime:"Одноразовое задание · награда выдаётся только один раз",goChannel:"ПЕРЕЙТИ В КАНАЛ ↗",checkSubscription:"ПРОВЕРИТЬ ПОДПИСКУ",checkMembership:"ПРОВЕРИТЬ УЧАСТИЕ",channelTask:"Подпишись и нажми «Проверить подписку»",chatTask:"Вступи в чат и нажми «Проверить участие»",claim30Button:"ЗАБРАТЬ 30 СПИНОВ",botTask:"Перейди в бот и нажми «Забрать 30 спинов»",invite:"ПРИГЛАСИ ДРУГА",leader:"LEADERBOARD",topTitle:"ТОП <span>ИГРОКОВ</span>",topDesc:"Рейтинг по Iaaras2 Points",all:"ВСЁ ВРЕМЯ",month:"ЗА МЕСЯЦ",week:"ЗА НЕДЕЛЮ",profileEyebrow:"ПРОФИЛЬ",profileTitle:"МОЙ <span>ПРОФИЛЬ</span>",profileDesc:"Выбери нужный раздел",stats:"СТАТИСТИКА",referrals:"МОИ РЕФЕРАЛЫ",rules:"ПРАВИЛА",refTitle:"МОИ <span>РЕФЕРАЛЫ</span>",statsTitle:"МОЯ <span>СТАТИСТИКА</span>",rulesTitle:"ПРАВИЛА <span>ИГРЫ</span>",vipForever:"👑 VIP НАВСЕГДА",vipDesc:"×2 ко всем выигрышам · золотое выделение профиля в ТОПе · навсегда",spinWord:"СПИНОВ",pack:"Пакет спинов",discount5:"Скидка 5%",discount10:"Скидка 10%",discount15:"Скидка 15%",discount20:"Скидка 20%",subscribe2:"ПОДПИШИСЬ НА ВТОРОЙ КАНАЛ",join:"ВСТУПИ В НАШ ЧАТ",bot:"ПЕРЕЙДИ В НАШ БОТ",goChat:"ПЕРЕЙТИ В ЧАТ ↗",goBot:"ПЕРЕЙТИ В БОТ ↗",received:"ПОЛУЧЕНО ✓",claimed:"УЖЕ ПОЛУЧЕНО",todaySpins:"Сегодня: +{n} спинов",bonusToday:"Бонус уже получен сегодня",comeTomorrow:"Возвращайся завтра за новым бонусом",refInvite:"За каждого друга, который впервые войдёт по твоей ссылке: ему +30 спинов и тебе +30 спинов. Дополнительно ты получаешь +5 спинов за каждые 500 Points, которые он заработает. Например, 1 000 Points = ещё 10 спинов тебе. Награды за каждый порог начисляются один раз.",invited:"ПРИГЛАШЕНО",active:"АКТИВНЫЕ",refPoints:"POINTS РЕФЕРАЛОВ",earned:"ЗАРАБОТАНО",activity:"ТВОЙ БОНУС ЗА АКТИВНОСТЬ",nextReward:"СЛЕДУЮЩАЯ НАГРАДА",noPlayers:"ПОКА НЕТ ПРИГЛАШЁННЫХ ИГРОКОВ",statsSpins:"ОСТАЛОСЬ СПИНОВ",statsTotal:"ВСЕГО СПИНОВ",statsWins:"ВЫИГРЫШНЫХ СПИНОВ",statsWon:"ВСЕГО ВЫИГРАНО",statsBiggest:"КРУПНЕЙШИЙ ВЫИГРЫШ",bonusCountdown:"УЖЕ ПОЛУЧЕНО · {time}",bonusNext:"Отлично! Завтра следующий бонус будет больше.",refInvite:"За каждого друга, который впервые войдёт по твоей ссылке: ему +30 спинов и тебе +30 спинов. Дополнительно ты получаешь +5 спинов за каждые 500 Points, которые он заработает. Например, 1 000 Points = ещё 10 спинов тебе. Награды за каждый порог начисляются один раз.",yourPlayers:"ТВОИ ИГРОКИ",vipActive:"VIP АКТИВЕН",vipMultiplier:"Постоянный множитель ×2",purchased:"КУПЛЕНО",unknownProduct:"Неизвестный товар",subscribeFirst:"Сначала подпишись на канал, затем нажми «Проверить подписку».",badSpinRequest:"Некорректный запрос спина",spinAlreadyUsed:"Этот спин уже использован. Попробуй ещё раз."});
Object.assign(EXTRA_I18N.en,{shopHeading:"SPIN SHOP",vipForever:"👑 VIP FOREVER",vipDesc:"×2 on all wins · gold profile highlight on the leaderboard · forever",pack:"Spin pack",discount5:"5% discount",discount10:"10% discount",discount15:"15% discount",discount20:"20% discount",dailyLegal:"Keep your streak going: your bonus grows up to 65 spins a day.",goChannel:"OPEN CHANNEL ↗",goChat:"OPEN CHAT ↗",goBot:"OPEN BOT ↗",check:"CHECK SUBSCRIPTION",checkJoin:"CHECK MEMBERSHIP",claim30:"CLAIM 30 SPINS",refTitle:"MY REFERRALS",statsTitle:"MY STATISTICS",rulesTitle:"GAME RULES",periodLabel:"Ranking period",channelTask:"Subscribe, then tap “Check subscription”",chatTask:"Join the chat, then tap “Check membership”",botTask:"Visit the bot, then tap “Claim 30 spins”",claimStatus:"REWARD RECEIVED: +30 SPINS",bonusStatus:"Keep your streak going to earn up to 65 spins a day",refExplain:"For each friend who joins through your link for the first time, they get 30 spins and you get 30 spins. You also earn 5 spins for every 500 Points they collect. Each milestone reward is granted once.",yourPlayers:"YOUR PLAYERS",invited:"INVITED",active:"ACTIVE",refPoints:"REFERRAL POINTS",earned:"EARNED",activity:"YOUR ACTIVITY BONUS",nextReward:"NEXT REWARD",noPlayers:"NO INVITED PLAYERS YET",statsSpins:"SPINS LEFT",statsTotal:"TOTAL SPINS",statsWins:"WINNING SPINS",statsWon:"TOTAL WON",statsBiggest:"BIGGEST WIN",heroEyebrow:"WELCOME TO THE CLUB",pointsWins:"YOUR WINNINGS",jackpot:"✦ ROYAL JACKPOT ✦",storeEyebrow:"STORE",shopHeading:"SPIN <span>SHOP</span>",payLegal:"Payments are made with Telegram Stars. Spins and VIP are credited only after payment confirmation.",bonusEyebrow:"REWARDS & TASKS",bonusTitle:"BONUSES <span>& TASKS</span>",streak:"YOUR STREAK:",daily:"DAILY BONUS",claim:"CLAIM BONUS",bonusStatus:"Keep your streak going to earn up to 65 spins a day.",ladder:"Day 1 — 20 · Day 2 — 25 · Day 3 — 30 · Day 4 — 35 · Day 5 — 40 · Day 6 — 45 · Day 7 — 50 · Day 8 — 55 · Day 9 — 60 · Day 10+ — 65 spins",subscribe:"SUBSCRIBE TO THE CHANNEL",oneTime:"One-time task · reward can only be claimed once",goChannel:"OPEN CHANNEL ↗",checkSubscription:"CHECK SUBSCRIPTION",checkMembership:"CHECK MEMBERSHIP",channelTask:"Subscribe, then tap “Check subscription”",chatTask:"Join the chat, then tap “Check membership”",claim30Button:"CLAIM 30 SPINS",botTask:"Visit the bot, then tap “Claim 30 spins”",invite:"INVITE A FRIEND",leader:"LEADERBOARD",topTitle:"TOP <span>PLAYERS</span>",topDesc:"Ranking by Iaaras2 Points",all:"ALL TIME",month:"THIS MONTH",week:"THIS WEEK",profileEyebrow:"PROFILE",profileTitle:"MY <span>PROFILE</span>",profileDesc:"Choose a section",stats:"STATISTICS",referrals:"MY REFERRALS",rules:"RULES",refTitle:"MY <span>REFERRALS</span>",statsTitle:"MY <span>STATISTICS</span>",rulesTitle:"GAME <span>RULES</span>",vipForever:"👑 VIP FOREVER",vipDesc:"×2 on all wins · gold profile highlight on the leaderboard · forever",spinWord:"SPINS",pack:"Spin pack",discount5:"5% discount",discount10:"10% discount",discount15:"15% discount",discount20:"20% discount",subscribe2:"SUBSCRIBE TO THE SECOND CHANNEL",join:"JOIN OUR CHAT",bot:"VISIT OUR BOT",goChat:"OPEN CHAT ↗",goBot:"OPEN BOT ↗",received:"CLAIMED ✓",claimed:"ALREADY CLAIMED",todaySpins:"Today: +{n} spins",bonusToday:"Today's bonus has already been claimed",comeTomorrow:"Come back tomorrow for a new bonus",refInvite:"For each friend who joins through your link for the first time, they get 30 spins and you get 30 spins. You also earn 5 spins for every 500 Points they collect. For example, 1,000 Points = 10 extra spins for you. Each milestone reward is granted once.",invited:"INVITED",active:"ACTIVE",refPoints:"REFERRAL POINTS",earned:"EARNED",activity:"YOUR ACTIVITY BONUS",nextReward:"NEXT REWARD",noPlayers:"NO INVITED PLAYERS YET",statsSpins:"SPINS LEFT",statsTotal:"TOTAL SPINS",statsWins:"WINNING SPINS",statsWon:"TOTAL WON",statsBiggest:"BIGGEST WIN",bonusCountdown:"ALREADY CLAIMED · {time}",bonusNext:"Great! Your next bonus will be bigger if you return tomorrow.",refInvite:"For each friend who joins through your link for the first time, they get 30 spins and you get 30 spins. You also earn 5 spins for every 500 Points they collect. For example, 1,000 Points = 10 extra spins for you. Each milestone reward is granted once.",yourPlayers:"YOUR PLAYERS",vipActive:"VIP ACTIVE",vipMultiplier:"Permanent ×2 multiplier",purchased:"PURCHASED",unknownProduct:"Unknown product",subscribeFirst:"Subscribe to the channel first, then tap “Check subscription”.",badSpinRequest:"Invalid spin request",spinAlreadyUsed:"This spin request has already been used. Please try again."});
Object.assign(EXTRA_I18N.es,{shopHeading:"TIENDA DE GIROS",vipForever:"👑 VIP PARA SIEMPRE",vipDesc:"×2 en todos los premios · perfil destacado en dorado en el TOP · para siempre",pack:"Paquete de giros",discount5:"5% de descuento",discount10:"10% de descuento",discount15:"15% de descuento",discount20:"20% de descuento",dailyLegal:"Mantené la racha: el bono aumenta hasta 65 giros por día.",goChannel:"IR AL CANAL ↗",goChat:"IR AL CHAT ↗",goBot:"IR AL BOT ↗",check:"VERIFICAR SUSCRIPCIÓN",checkJoin:"VERIFICAR PARTICIPACIÓN",claim30:"RECLAMAR 30 GIROS",refTitle:"MIS REFERIDOS",statsTitle:"MIS ESTADÍSTICAS",rulesTitle:"REGLAS DEL JUEGO",periodLabel:"Período del ranking",channelTask:"Suscribite y tocá «Verificar suscripción»",chatTask:"Unite al chat y tocá «Verificar participación»",botTask:"Entrá al bot y tocá «Reclamar 30 giros»",claimStatus:"PREMIO RECIBIDO: +30 GIROS",bonusStatus:"Mantené la racha para llegar hasta 65 giros por día",refExplain:"Por cada amigo que entre por primera vez desde tu enlace, esa persona recibe 30 giros y vos recibís 30. Además, ganás 5 giros por cada 500 Points que consiga. Cada recompensa por objetivo se acredita una sola vez.",yourPlayers:"TUS JUGADORES",invited:"INVITADOS",active:"ACTIVOS",refPoints:"POINTS DE TUS REFERIDOS",earned:"POINTS GANADOS",activity:"TU BONO POR ACTIVIDAD",nextReward:"PRÓXIMO PREMIO",noPlayers:"TODAVÍA NO INVITASTE A NINGÚN JUGADOR",statsSpins:"GIROS DISPONIBLES",statsTotal:"GIROS TOTALES",statsWins:"GIROS GANADORES",statsWon:"TOTAL GANADO",statsBiggest:"MAYOR PREMIO",heroEyebrow:"TE DAMOS LA BIENVENIDA AL CLUB",pointsWins:"TUS PREMIOS",jackpot:"✦ BOTE REAL ✦",storeEyebrow:"TIENDA",shopHeading:"TIENDA <span>DE GIROS</span>",payLegal:"Los pagos se realizan con Telegram Stars. Los giros y el VIP se acreditan solo después de confirmar el pago.",bonusEyebrow:"PREMIOS Y TAREAS",bonusTitle:"BONOS <span>Y TAREAS</span>",streak:"TU RACHA:",daily:"BONO DIARIO",claim:"RECLAMAR BONO",bonusStatus:"Mantené la racha para ganar hasta 65 giros por día.",ladder:"Día 1 — 20 · Día 2 — 25 · Día 3 — 30 · Día 4 — 35 · Día 5 — 40 · Día 6 — 45 · Día 7 — 50 · Día 8 — 55 · Día 9 — 60 · Día 10+ — 65 giros",subscribe:"SUSCRIBITE AL CANAL",oneTime:"Tarea única · se puede reclamar una sola vez",goChannel:"IR AL CANAL ↗",checkSubscription:"VERIFICAR SUSCRIPCIÓN",checkMembership:"VERIFICAR PARTICIPACIÓN",channelTask:"Suscribite y tocá «Verificar suscripción»",chatTask:"Unite al chat y tocá «Verificar participación»",claim30Button:"RECLAMAR 30 GIROS",botTask:"Entrá al bot y tocá «Reclamar 30 giros»",invite:"INVITÁ A UN AMIGO",leader:"CLASIFICACIÓN",topTitle:"MEJORES <span>JUGADORES</span>",topDesc:"Ranking por Iaaras2 Points",all:"HISTÓRICO",month:"ESTE MES",week:"ESTA SEMANA",profileEyebrow:"PERFIL",profileTitle:"MI <span>PERFIL</span>",profileDesc:"Elegí una sección",stats:"ESTADÍSTICAS",referrals:"MIS REFERIDOS",rules:"REGLAS",refTitle:"MIS <span>REFERIDOS</span>",statsTitle:"MIS <span>ESTADÍSTICAS</span>",rulesTitle:"REGLAS <span>DEL JUEGO</span>",vipForever:"👑 VIP PARA SIEMPRE",vipDesc:"×2 en todos los premios · perfil destacado en dorado en el TOP · para siempre",spinWord:"GIROS",pack:"Paquete de giros",discount5:"5% de descuento",discount10:"10% de descuento",discount15:"15% de descuento",discount20:"20% de descuento",subscribe2:"SUSCRIBITE AL SEGUNDO CANAL",join:"UNITE A NUESTRO CHAT",bot:"VISITÁ NUESTRO BOT",goChat:"IR AL CHAT ↗",goBot:"IR AL BOT ↗",received:"GIROS RECIBIDOS ✓",claimed:"YA RECLAMADO",todaySpins:"Hoy: +{n} giros",bonusToday:"Ya reclamaste el bono de hoy",comeTomorrow:"Volvé mañana por un nuevo bono",refInvite:"Por cada amigo que entre por primera vez desde tu enlace, esa persona recibe 30 giros y vos recibís 30. Además, ganás 5 giros por cada 500 Points que consiga. Por ejemplo, 1.000 Points = 10 giros extra para vos. Cada premio por objetivo se acredita una sola vez.",invited:"INVITADOS",active:"ACTIVOS",refPoints:"POINTS DE REFERIDOS",earned:"GANADOS",activity:"TU BONO POR ACTIVIDAD",nextReward:"PRÓXIMO PREMIO",noPlayers:"TODAVÍA NO INVITASTE A NINGÚN JUGADOR",statsSpins:"GIROS DISPONIBLES",statsTotal:"GIROS TOTALES",statsWins:"GIROS GANADORES",statsWon:"TOTAL GANADO",statsBiggest:"MAYOR PREMIO",bonusCountdown:"YA RECLAMASTE EL BONO · {time}",bonusNext:"¡Buenísimo! Tu próximo bono será mayor si volvés mañana.",refInvite:"Por cada amigo que entre por primera vez desde tu enlace, esa persona recibe 30 giros y vos recibís 30. Además, ganás 5 giros por cada 500 Points que consiga. Por ejemplo, 1.000 Points = 10 giros extra para vos. Cada premio por objetivo se acredita una sola vez.",yourPlayers:"TUS JUGADORES",vipActive:"VIP ACTIVO",vipMultiplier:"Multiplicador permanente ×2",purchased:"COMPRADO",unknownProduct:"Producto desconocido",subscribeFirst:"Primero suscribite al canal y después tocá «Verificar suscripción».",badSpinRequest:"Solicitud de giro inválida",spinAlreadyUsed:"Este giro ya se usó. Intentá de nuevo."});


Object.assign(EXTRA_I18N.ru,{noSpins:"Нет спинов. Забери ежедневный бонус!",bonusClaimed:"Бонус уже получен сегодня",claimStatus:"НАГРАДА ПОЛУЧЕНА: +30 СПИНОВ",channelTask:"Подпишись и нажми «Проверить подписку»",chatTask:"Вступи в чат и нажми «Проверить участие»",botTask:"Перейди в бот и нажми «Забрать 30 спинов»",claimed:"УЖЕ ПОЛУЧЕНО",received:"ПОЛУЧЕНО ✓",rewardAdded:"Награда начислена: +30 спинов",alreadyReward:"Эта награда уже была получена",checkFail:"Не удалось проверить подписку",comeTomorrow:"Возвращайся завтра за новым бонусом",bonusStreak:"Не пропускай дни — серия продолжается до 65 спинов",copied:"Реферальная ссылка скопирована",copyFail:"Не удалось скопировать ссылку"});
Object.assign(EXTRA_I18N.en,{noSpins:"No spins left. Claim your daily bonus!",bonusClaimed:"Today's bonus has already been claimed",claimStatus:"REWARD RECEIVED: +30 SPINS",channelTask:"Subscribe, then tap “Check subscription”",chatTask:"Join the chat, then tap “Check membership”",botTask:"Visit the bot, then tap “Claim 30 spins”",claimed:"ALREADY CLAIMED",received:"CLAIMED ✓",rewardAdded:"Reward added: +30 spins",alreadyReward:"This reward has already been claimed",checkFail:"Could not verify subscription",comeTomorrow:"Come back tomorrow for a new bonus",bonusStreak:"Keep your streak going to earn up to 65 spins",copied:"Referral link copied",copyFail:"Could not copy the link"});
Object.assign(EXTRA_I18N.es,{noSpins:"No te quedan giros. ¡Reclamá el bono diario!",bonusClaimed:"Ya reclamaste el bono de hoy",claimStatus:"PREMIO RECIBIDO: +30 GIROS",channelTask:"Suscribite y tocá «Verificar suscripción»",chatTask:"Unite al chat y tocá «Verificar participación»",botTask:"Entrá al bot y tocá «Reclamar 30 giros»",claimed:"YA RECLAMADO",received:"RECIBIDO ✓",rewardAdded:"Premio acreditado: +30 giros",alreadyReward:"Este premio ya fue reclamado",checkFail:"No se pudo verificar la suscripción",comeTomorrow:"Volvé mañana por un nuevo bono",bonusStreak:"Mantené la racha para llegar hasta 65 giros",copied:"Se copió el enlace de referido",copyFail:"No se pudo copiar el enlace"});


Object.assign(EXTRA_I18N.ru,{lines:"ЛИНИИ",three:"ПЯТЬ",brand:"SLOTS CLUB",jackpot:"✦ ROYAL JACKPOT ✦",live:"● LIVE",pointsWins:"ТВОИ ВЫИГРЫШИ",spinButton:"SPIN",ruleMatch:"СОВПАДЕНИЕ ТРЁХ СИМВОЛОВ НА ЛИНИИ — ПОБЕДА",ladder:"День 1 — 20 · День 2 — 25 · День 3 — 30 · День 4 — 35 · День 5 — 40 · День 6 — 45 · День 7 — 50 · День 8 — 55 · День 9 — 60 · День 10+ — 65 спинов",channelPrompt:"Подпишись и нажми «Проверить подписку»",chatPrompt:"Вступи в чат и нажми «Проверить участие»"});
Object.assign(EXTRA_I18N.en,{lines:"LINES",three:"FIVE",brand:"SLOTS CLUB",jackpot:"✦ ROYAL JACKPOT ✦",live:"● LIVE",pointsWins:"YOUR WINNINGS",spinButton:"SPIN",ruleMatch:"MATCH THREE SYMBOLS ON A PAYLINE TO WIN",ladder:"Day 1 — 20 · Day 2 — 25 · Day 3 — 30 · Day 4 — 35 · Day 5 — 40 · Day 6 — 45 · Day 7 — 50 · Day 8 — 55 · Day 9 — 60 · Day 10+ — 65 spins",channelPrompt:"Subscribe, then tap “Check subscription”",chatPrompt:"Join the chat, then tap “Check membership”"});
Object.assign(EXTRA_I18N.es,{lines:"LÍNEAS",three:"CINCO",brand:"SLOTS CLUB",jackpot:"✦ BOTE REAL ✦",live:"● EN VIVO",pointsWins:"TUS PREMIOS",spinButton:"GIRAR",ruleMatch:"ALINEÁ TRES SÍMBOLOS EN UNA LÍNEA PARA GANAR",ladder:"Día 1 — 20 · Día 2 — 25 · Día 3 — 30 · Día 4 — 35 · Día 5 — 40 · Día 6 — 45 · Día 7 — 50 · Día 8 — 55 · Día 9 — 60 · Día 10+ — 65 giros",channelPrompt:"Suscribite y tocá «Verificar suscripción»",chatPrompt:"Unite al chat y tocá «Verificar participación»"});


Object.assign(EXTRA_I18N.ru,{loader:"ЗАГРУЗКА ИГРЫ",heroEyebrow:"ДОБРО ПОЖАЛОВАТЬ В КЛУБ",spinLeft:"ОСТАЛОСЬ: {n} СПИНОВ",freeSpins:"БЕСПЛАТНЫХ СПИНОВ",soundEnabled:"Звук включён",soundDisabled:"Звук выключен",vibEnabled:"Вибрация включена",vibDisabled:"Вибрация выключена",avatar:"Аватар",vipActive:"VIP АКТИВЕН",vipMultiplier:"Постоянный множитель ×2",purchased:"КУПЛЕНО",openTelegramPay:"Открой игру в Telegram, чтобы оплатить Stars",vipActivated:"VIP активирован! Перезапусти игру.",paymentSuccess:"Оплата прошла! Спины скоро появятся.",alreadyClaimed:"УЖЕ ПОЛУЧЕНО",bonusToday:"Бонус уже получен сегодня",todaySpins:"Сегодня: +{n} спинов",receivedSpins:"Получено: +{n} спинов",claimButton:"ЗАБРАТЬ БОНУС",checkSubscription:"ПРОВЕРИТЬ ПОДПИСКУ",checkMembership:"ПРОВЕРИТЬ УЧАСТИЕ",claim30Button:"ЗАБРАТЬ 30 СПИНОВ",loading:"ЗАГРУЗКА…",copy:"КОПИРОВАТЬ",errorBonus:"Не удалось загрузить бонус",errorReferrals:"Не удалось загрузить рефералов",errorStats:"Не удалось загрузить статистику",refCopied:"Реферальная ссылка скопирована",refCopyFail:"Не удалось скопировать ссылку",noSpins:"Нет спинов. Забери ежедневный бонус!",bonusReceived:"Ежедневный бонус уже получен",comeBack:"Возвращайся завтра за новым бонусом",nextBonus:xt("nextBonus"),dayWord:"ДНЕЙ",dayWordSingular:"ДЕНЬ"});
Object.assign(EXTRA_I18N.en,{loader:"LOADING GAME",heroEyebrow:"WELCOME TO THE CLUB",spinLeft:"LEFT: {n} SPINS",freeSpins:"FREE SPINS",soundEnabled:"Sound on",soundDisabled:"Sound off",vibEnabled:"Vibration on",vibDisabled:"Vibration off",avatar:"Avatar",vipActive:"VIP ACTIVE",vipMultiplier:"Permanent ×2 multiplier",purchased:"PURCHASED",openTelegramPay:"Open the game in Telegram to pay with Stars",vipActivated:"VIP activated! Restart the game.",paymentSuccess:"Payment successful! Spins will appear shortly.",alreadyClaimed:"ALREADY CLAIMED",bonusToday:"Today's bonus has already been claimed",todaySpins:"Today: +{n} spins",receivedSpins:"Received: +{n} spins",claimButton:"CLAIM BONUS",checkSubscription:"CHECK SUBSCRIPTION",checkMembership:"CHECK MEMBERSHIP",claim30Button:"CLAIM 30 SPINS",loading:"LOADING…",copy:"COPY",errorBonus:"Could not load the bonus",errorReferrals:"Could not load referrals",errorStats:"Could not load statistics",refCopied:"Referral link copied",refCopyFail:"Could not copy the link",noSpins:"No spins left. Claim your daily bonus!",bonusReceived:"Today's daily bonus has already been claimed",comeBack:"Come back tomorrow for a new bonus",nextBonus:"Great! Your next bonus will be bigger if you return tomorrow.",dayWord:"DAYS",dayWordSingular:"DAY"});
Object.assign(EXTRA_I18N.es,{loader:"CARGANDO EL JUEGO",heroEyebrow:"TE DAMOS LA BIENVENIDA AL CLUB",spinLeft:"TE QUEDAN: {n} GIROS",freeSpins:"GIROS GRATIS",soundEnabled:"Sonido activado",soundDisabled:"Sonido desactivado",vibEnabled:"Vibración activada",vibDisabled:"Vibración desactivada",avatar:"Avatar",vipActive:"VIP ACTIVO",vipMultiplier:"Multiplicador permanente ×2",purchased:"COMPRADO",openTelegramPay:"Abrí el juego en Telegram para pagar con Stars",vipActivated:"¡VIP activado! Reiniciá el juego.",paymentSuccess:"¡Pago realizado! Los giros aparecerán en breve.",alreadyClaimed:"YA RECLAMADO",bonusToday:"Ya reclamaste el bono de hoy",todaySpins:"Hoy: +{n} giros",receivedSpins:"Recibiste: +{n} giros",claimButton:"RECLAMAR BONO",checkSubscription:"VERIFICAR SUSCRIPCIÓN",checkMembership:"VERIFICAR PARTICIPACIÓN",claim30Button:"RECLAMAR 30 GIROS",loading:"CARGANDO…",copy:"COPIAR",errorBonus:"No se pudo cargar el bono",errorReferrals:"No se pudieron cargar los referidos",errorStats:"No se pudieron cargar las estadísticas",refCopied:"Se copió el enlace de referido",refCopyFail:"No se pudo copiar el enlace",noSpins:"No te quedan giros. ¡Reclamá el bono diario!",bonusReceived:"Ya reclamaste el bono diario de hoy",comeBack:"Volvé mañana por un nuevo bono",nextBonus:"¡Buenísimo! Tu próximo bono será mayor si volvés mañana.",dayWord:"DÍAS",dayWordSingular:"DÍA"});



Object.assign(EXTRA_I18N.ru,{heroEyebrow:"ДОБРО ПОЖАЛОВАТЬ В КЛУБ",spinWord:"СПИНОВ",loader:"ЗАГРУЗКА ИГРЫ"});
Object.assign(EXTRA_I18N.en,{heroEyebrow:"WELCOME TO THE CLUB",spinWord:"SPINS",loader:"LOADING GAME"});
Object.assign(EXTRA_I18N.es,{heroEyebrow:"TE DAMOS LA BIENVENIDA AL CLUB",spinWord:"GIROS",loader:"CARGANDO EL JUEGO"});


Object.assign(EXTRA_I18N.ru,{autoLabel:"AUTO",collectionIntro:"Собирай фотографии и создавай следующий уровень: 4 одинаковые → 1 следующая. Стоимость крафта — 100 IP."});
Object.assign(EXTRA_I18N.en,{autoLabel:"AUTO",collectionIntro:"Collect photos and craft the next level: 4 identical photos → 1 next-level photo. Crafting costs 100 IP."});
Object.assign(EXTRA_I18N.es,{autoLabel:"AUTO",collectionIntro:"Reuní fotos y creá el siguiente nivel: 4 fotos iguales → 1 del nivel siguiente. Cada creación cuesta 100 IP."});

Object.assign(EXTRA_I18N.ru,{wheelNav:"КОЛЕСО",wheelCollectionName:"РАЗДЕНЬ IAARAS2",wheelCollectionSummary:"9 ФОТО · 9 УРОВНЕЙ",wheelOpen:"ОТКРЫТЬ ›",wheelPrize:"ТВОЙ ПРИЗ",collectionTitle:"РАЗДЕНЬ <span>IAARAS2</span>",collectionDescription:"Собирай фотографии и создавай следующий уровень: 4 одинаковые → 1 следующая. Стоимость крафта — 100 IP."});
Object.assign(EXTRA_I18N.en,{wheelNav:"WHEEL",wheelCollectionName:"UNDRESS IAARAS2",wheelCollectionSummary:"9 PHOTOS · 9 LEVELS",wheelOpen:"OPEN ›",wheelPrize:"YOUR PRIZE",collectionTitle:"UNDRESS <span>IAARAS2</span>",collectionDescription:"Collect photos and craft the next level: 4 identical photos → 1 next-level photo. Crafting costs 100 IP."});
Object.assign(EXTRA_I18N.es,{wheelNav:"RULETA",wheelCollectionName:"DESVESTIR A IAARAS2",wheelCollectionSummary:"9 FOTOS · 9 NIVELES",wheelOpen:"ABRIR ›",wheelPrize:"TU PREMIO",collectionTitle:"DESVESTIR A <span>IAARAS2</span>",collectionDescription:"Reuní fotos y creá el siguiente nivel: 4 fotos iguales → 1 del nivel siguiente. Cada creación cuesta 100 IP."});

Object.assign(EXTRA_I18N.ru,{autoStop:"■ СТОП",autoStopAria:"Остановить автоспин"});
Object.assign(EXTRA_I18N.en,{autoStop:"■ STOP",autoStopAria:"Stop auto spin"});
Object.assign(EXTRA_I18N.es,{autoStop:"■ DETENER",autoStopAria:"Detener el giro automático"});
Object.assign(EXTRA_I18N.ru,{topPhotoLevel:"УРОВЕНЬ ФОТО {n}"});
Object.assign(EXTRA_I18N.en,{topPhotoLevel:"PHOTO LEVEL {n}"});
Object.assign(EXTRA_I18N.es,{topPhotoLevel:"NIVEL DE FOTO {n}"});

function localizeExtended(){
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(key)el.textContent=xt(key);});
 document.querySelectorAll("[data-i18n-html]").forEach(el=>{const key=el.dataset.i18nHtml;if(key)el.innerHTML=xt(key);});
 document.querySelectorAll("[data-i18n-title]").forEach(el=>{const key=el.dataset.i18nTitle;if(key)el.title=xt(key);});
 const text=(selector,key)=>{const el=document.querySelector(selector);if(el)el.textContent=xt(key);};
 const html=(selector,key)=>{const el=document.querySelector(selector);if(el)el.innerHTML=xt(key);};
 const autoLabel=$(".spin-action-row .auto-spin-button small");if(autoLabel)autoLabel.textContent=xt("autoLabel");
 const profileBonus=$("profile-bonus")?.querySelector("span");if(profileBonus)profileBonus.textContent=tr("bonus").toLocaleUpperCase();
 const navBonus=$("nav-bonus")?.querySelector(".nav-label");if(navBonus)navBonus.textContent=tr("bonus").toLocaleUpperCase();
 const navWheel=$("nav-wheel")?.querySelector(".nav-label");if(navWheel)navWheel.textContent=xt("wheelNav");
 const wheelCollectionButton=$("wheel-collection-open");if(wheelCollectionButton){const b=wheelCollectionButton.querySelector("b"),s=wheelCollectionButton.querySelector("small"),o=wheelCollectionButton.querySelector("strong");if(b)b.textContent=xt("wheelCollectionName");if(s)s.textContent=xt("wheelCollectionSummary");if(o)o.textContent=xt("wheelOpen");}
 const collectionTitle=document.querySelector("#wheel-collection-modal h2");if(collectionTitle)collectionTitle.innerHTML=xt("collectionTitle");
 const collectionDesc=document.querySelector("#wheel-collection-modal p.muted");if(collectionDesc)collectionDesc.textContent=xt("collectionDescription");
 const wheelResult=$("wheel-result");if(wheelResult&&wheelResult.dataset.prizeLabel)wheelResult.dataset.prizeLabel=xt("wheelPrize");
 const autoButton=$("auto-spin");if(autoButton)autoButton.setAttribute("aria-label",xt("autoSpin"));
 const autoOptions=document.querySelector("#auto-spin-options>span");if(autoOptions)autoOptions.textContent=xt("autoChoose");
 const autoStop=$("auto-spin-stop");if(autoStop){autoStop.textContent=xt("autoStop");autoStop.setAttribute("aria-label",xt("autoStopAria"));}
 text(".wheel-collection-card>p","collectionIntro");
 const wheelText=wheelCopy();if($("wheel-title"))$("wheel-title").innerHTML=wheelText.title;if($("wheel-subtitle"))$("wheel-subtitle").textContent=wheelText.subtitle;if($("wheel-balance-label"))$("wheel-balance-label").textContent=wheelText.balance;if($("wheel-spin-label"))$("wheel-spin-label").textContent=wheelText.spin;if($("wheel-cost-label"))$("wheel-cost-label").textContent=wheelText.cost;if($("wheel-legal"))$("wheel-legal").textContent=wheelText.legal;
 text(".loader-caption span","loader");text(".hero .eyebrow","heroEyebrow");text(".points-panel span","pointsWins");text(".machine-top>span","jackpot");
 text(".payline-legend span:first-child","lines");text(".payline-legend span:last-child","three");
 text("#points-modal .eyebrow","storeEyebrow");html("#points-modal h2","shopHeading");text("#points-modal .muted","shopDesc");text("#points-modal .legal","payLegal");
 text("#bonus-modal .eyebrow","bonusEyebrow");html("#bonus-modal h2","bonusTitle");text("#bonus-modal .muted","bonusDesc");
 updateBonusStreak($("bonus-streak")?.textContent||0);
 html(".referral-invite-card p","refExplain");
 const referralInput=$("bonus-referral-link");if(referralInput&&referralInput.value==="ЗАГРУЗКА ССЫЛКИ")referralInput.value=xt("loading");
 text(".bonus-daily-label","daily");text("#bonus-claim","claim");text("#bonus-status","bonusStatus");text(".bonus-ladder","ladder");
 const taskTitles=["subscribe","subscribe2","join","bot"];
 document.querySelectorAll(".bonus-task-card").forEach((card,i)=>{const title=card.querySelector(".bonus-task-heading b"),note=card.querySelector(".bonus-task-heading small"),link=card.querySelector(".bonus-channel-link");if(title)title.textContent=xt(taskTitles[i]||"subscribe");if(note)note.textContent=xt("oneTime");if(link)link.textContent=xt(i===0?"goChannel":i===1?"goChannel":i===2?"goChat":"goBot");});
 [["#channel-task-claim","checkSubscription"],["#private-channel-task-claim","checkSubscription"],["#chat-task-claim","checkMembership"],["#bot-task-claim","claim30Button"],["#channel-task-status","channelTask"],["#private-channel-task-status","channelTask"],["#chat-task-status","chatTask"],["#bot-task-status","botTask"],[".referral-invite-title","invite"],["#bonus-referral-copy","copy"]].forEach(([sel,key])=>text(sel,key));
 text("#top-modal .eyebrow","leader");html("#top-modal h2","topTitle");text("#top-modal .muted","topDesc");
 document.querySelectorAll("[data-top-period]").forEach(b=>{b.textContent=xt(b.dataset.topPeriod==="all"?"all":b.dataset.topPeriod);});
 text("#profile-modal .eyebrow","profileEyebrow");html("#profile-modal h2","profileTitle");text("#profile-modal .muted","profileDesc");
 text("#profile-stats span","stats");text("#profile-referrals span","referrals");text("#profile-rules span","rules");
 html("#referrals-modal h2","refTitle");html("#stats-modal h2","statsTitle");html("#rules-modal h2","rulesTitle");
 const rulesAlt=["cherry","lemon","grape","clover","bell","diamond","seven","joker"];document.querySelectorAll(".rules-symbol img").forEach((img,i)=>{if(rulesAlt[i])img.alt=xt(rulesAlt[i]);});
 const periodLabel=document.querySelector(".top-period-tabs");if(periodLabel)periodLabel.setAttribute("aria-label",xt("periodLabel"));
 document.querySelectorAll(".shop-offer").forEach(el=>{const code=el.dataset.product;const b=el.querySelector("b"),small=el.querySelector("small");if(code==="vip"){if(b)b.textContent=xt("vipForever");if(small)small.textContent=xt("vipDesc");}else{const count=code?.split("_")[1];if(b)b.textContent=(count||"")+" "+xt("spinWord");if(small)small.textContent=xt(code==="spins_100"?"pack":code==="spins_200"?"discount5":code==="spins_300"?"discount10":code==="spins_400"?"discount15":"discount20");}});
 const copy=$("referrals-copy");if(copy)copy.textContent=xt("copy");
}
function updateBonusStreak(value){const wrap=document.querySelector(".bonus-streak");if(!wrap)return;const number=Number(value)||0;if(wrap.firstChild)wrap.firstChild.nodeValue=xt("streak")+" ";const count=$("bonus-streak");if(count)count.textContent=fmt(number);if(wrap.lastChild&&wrap.lastChild.nodeType===3)wrap.lastChild.nodeValue=" "+xt(number===1?"dayWordSingular":"dayWord");}
function setLanguage(value){if(!["ru","en","es"].includes(value))return;language=value;localStorage.setItem("iaaras2-language",value);applyLanguage();}

let spins=0,points=0,busy=false,vipActive=false,isAdmin=false;
let soundEnabled=localStorage.getItem("iaaras2-sound")!=="0",vibrationEnabled=localStorage.getItem("iaaras2-vibration")!=="0",audioContext=null,spinSoundTimer=null;
function vibrate(pattern){if(vibrationEnabled&&navigator.vibrate)navigator.vibrate(pattern);}
function refreshUtilityButtons(){const s=$("sound-toggle"),v=$("vibration-toggle");if(s){s.textContent=soundEnabled?"🔊":"🔇";s.classList.toggle("muted",!soundEnabled);s.setAttribute("aria-label",soundEnabled?xt("soundEnabled"):xt("soundDisabled"));s.title=soundEnabled?xt("soundEnabled"):xt("soundDisabled");}if(v){v.textContent=vibrationEnabled?"📳":"📴";v.classList.toggle("muted",!vibrationEnabled);v.setAttribute("aria-label",vibrationEnabled?xt("vibEnabled"):xt("vibDisabled"));v.title=vibrationEnabled?xt("vibEnabled"):xt("vibDisabled");}}
function audio(){
 const Ctx=window.AudioContext||window.webkitAudioContext;
 if(!Ctx)return null;
 if(!audioContext)audioContext=new Ctx();
 if(audioContext.state==="suspended")audioContext.resume();
 return audioContext;
}
function tone(freq,duration=.09,type="sine",volume=.045,delay=0){
 if(!soundEnabled)return;
 const ctx=audio();if(!ctx)return;
 const osc=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+delay;
 osc.type=type;osc.frequency.setValueAtTime(freq,start);
 gain.gain.setValueAtTime(.0001,start);
 gain.gain.exponentialRampToValueAtTime(volume,start+.012);
 gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
 osc.connect(gain);gain.connect(ctx.destination);
 osc.start(start);osc.stop(start+duration+.02);
}
function noiseBurst(duration=.12,volume=.035,filterFreq=1800,delay=0){
 if(!soundEnabled)return;
 const ctx=audio();if(!ctx)return;
 const length=Math.max(1,Math.floor(ctx.sampleRate*duration));
 const buffer=ctx.createBuffer(1,length,ctx.sampleRate),data=buffer.getChannelData(0);
 for(let i=0;i<length;i++)data[i]=Math.random()*2-1;
 const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),start=ctx.currentTime+delay;
 source.buffer=buffer;filter.type="lowpass";filter.frequency.setValueAtTime(filterFreq,start);
 gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.008);
 gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
 source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);
 source.start(start);source.stop(start+duration+.015);
}
function startSpinSound(){
 stopSpinSound();
 if(!soundEnabled)return;
 tone(92,.42,"sawtooth",.018);
 noiseBurst(.38,.022,520,.015);
 let n=0;
 spinSoundTimer=setInterval(()=>{
  if(!soundEnabled){stopSpinSound();return;}
  const step=n++%4;
  tone(145+step*13,.035,"triangle",.012);
  noiseBurst(.025,.009,2400);
 },82);
}
function stopSpinSound(){if(spinSoundTimer){clearInterval(spinSoundTimer);spinSoundTimer=null;}}
function stopClickSound(){
 // Heavy, short mechanical reel-lock with a bright metal tick.
 noiseBurst(.075,.052,950,.0);
 tone(118,.105,"sine",.075);
 tone(1850,.035,"square",.018,.018);
 tone(920,.055,"sine",.025,.035);
}
function winSound(){
 // Premium coin cascade: warm bell notes, layered shimmer and falling coins.
 [659,784,988,1318].forEach((f,i)=>{
  tone(f,.34,"sine",.052,i*.105);
  tone(f*2,.19,"triangle",.018,i*.105+.025);
 });
 [0,.16,.32,.48].forEach((d,i)=>{
  noiseBurst(.16,.025,4200,d);
  tone(2100+i*260,.12,"sine",.018,d+.025);
 });
}
function loseSound(){
 tone(196,.28,"sine",.035);
 tone(147,.34,"triangle",.026,.16);
 noiseBurst(.12,.012,650,.08);
}

const fmt=n=>new Intl.NumberFormat(language==="es"?"es-AR":language==="en"?"en-US":"ru-RU").format(n);
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function toast(message){
 const el=$("toast");
 if(!el)return;
 el.textContent=message;
 el.classList.add("show");
 setTimeout(()=>el.classList.remove("show"),2600);
}
function rewardToast(amount){
 const el=$("toast");if(!el)return;
 el.classList.remove("show");el.classList.add("reward-toast");
 el.textContent="🎁  +"+fmt(amount)+" "+xt("freeSpins")+"!";
 requestAnimationFrame(()=>el.classList.add("show"));
 clearTimeout(el._rewardTimer);el._rewardTimer=setTimeout(()=>{el.classList.remove("show","reward-toast");},3600);
}
function render(){
 const vipBadge=$("player-vip-badge");if(vipBadge)vipBadge.hidden=!vipActive;
 $("balance").textContent=fmt(spins);
 $("points").textContent=fmt(points);
 const spinCountLabel=$("spin").querySelector("small");
 if(spinCountLabel)spinCountLabel.textContent=xt("spinLeft").replace("{n}",fmt(spins));
 $("spin").disabled=busy||spins<1;
}
async function api(path,body){
 const response=await fetch(path,{
  method:body?"POST":"GET",
  headers:{"Content-Type":"application/json","X-Telegram-Init-Data":tg?.initData||""},
  body:body?JSON.stringify(body):undefined
 });
 const data=await response.json().catch(()=>({error:tr("server")}));
 if(!response.ok){const errors={"Неизвестный товар":"unknownProduct","Сначала подпишись на канал, затем нажми «Проверить подписку».":"subscribeFirst","Ежедневный бонус уже получен":"bonusClaimed","Бонус уже получен. Обнови экран.":"bonusClaimed","Некорректный запрос спина":"badSpinRequest","Недостаточно спинов":"noSpins","Этот запрос спина уже использован. Повтори попытку.":"spinAlreadyUsed","Внутренняя ошибка сервера":"server"};throw new Error(errors[data.error]?xt(errors[data.error]):data.error||tr("request"));}
 return data;
}
async function init(){
 const user=tg?.initDataUnsafe?.user;
 const fullName=[user?.first_name,user?.last_name].filter(Boolean).join(" ").trim();
 $("player-name").textContent=fullName||user?.username||"PLAYER";
 const avatar=$("player-avatar");
 if(avatar&&user?.photo_url){
  const photo=document.createElement("img");
  photo.src=user.photo_url;
  photo.alt=xt("avatar");
  photo.referrerPolicy="no-referrer";
  photo.onerror=()=>{photo.remove();avatar.textContent="♛";};
  avatar.textContent="";
  avatar.appendChild(photo);
 }
 try{
  const data=await api("/api/me");
  spins=data.spins;points=data.points;vipActive=!!data.vip;isAdmin=data.isAdmin===true;
  $("nav-wheel").hidden=!isAdmin;
  render();
  const startParam=tg?.initDataUnsafe?.start_param||new URLSearchParams(window.location.search).get("startapp")||"";
  const referralMatch=startParam.match(/^ref_(\d{1,24})$/);
  try{const referral=await api("/api/referral/register",referralMatch?{referrerId:referralMatch[1]}:{});if(referral.rewarded){spins=referral.spins;render();rewardToast(30);}}catch(error){console.warn("Referral registration:",error.message);}
  if(data.rewardSpins>0)rewardToast(data.rewardSpins);
 }catch(error){
  $("balance").textContent="—";
  toast(tr("openTelegram"));
 }
}
function randomSymbol(){return symbols[Math.floor(Math.random()*symbols.length)];}
function symbolHTML(symbol){
 const key=String(symbol??"").replace(/\\uFE0F/g,"").trim();
 if(key.includes('cherry-transparent.webp')||key==="🍒")return '<img class="reel-symbol-image cherry-symbol-image" src="/cherry-transparent.webp?v=20261130-4" alt="">';
 if(key.includes('grape.webp')||key==="🍇")return '<img class="reel-symbol-image grape-symbol-image" src="/grape-v2.webp?v=20261130-6" alt="">';
 if(key==="🍋"||key.includes('lemon.jpg'))return '<img class="reel-symbol-image lemon-symbol-image" src="/lemon-slot.webp?v=1" alt="">';
 if(key==="🍀"||key.includes('clover-girl.webp'))return '<img class="reel-symbol-image clover-symbol-image" src="/diamond-girl.webp" alt="">';
 if(key==="🔔"||key.includes('bell-girl-v3.webp'))return '<img class="reel-symbol-image bell-symbol-image" src="/bell-girl-v4.webp?v=20261130-1" alt="">';
 if(key==="🃏"||key.includes('joker-girl.webp'))return '<img class="reel-symbol-image joker-symbol-image" src="/joker-girl.webp" alt="JOKER">';
 if(key.includes("💎")||key.includes('diamond-girl.webp'))return '<img class="reel-symbol-image diamond-symbol-image" src="/clover-girl.webp?v=20261130-new1" alt="">';
 if(key==="7️⃣"||key==="7")return '<img class="reel-symbol-image seven-girl-symbol-image" src="/seven-girl.webp?v=2" alt="">';
 return symbol;
}
function cellsHTML(items){
 return items.map(symbol=>'<span class="reel-cell"><span class="symbol-pulse">'+symbolHTML(symbol)+'</span></span>').join("");
}
function setIdleReel(strip){
 if(strip._spinTimer){clearInterval(strip._spinTimer);strip._spinTimer=null;}
 strip.classList.remove("spinning","stopping");
 strip.innerHTML=cellsHTML([randomSymbol(),randomSymbol(),randomSymbol()]);
}
function startReels(){
 const strips=[];
 for(let i=0;i<3;i++){
  const strip=$("reel-"+i);
  const loop=Array.from({length:12},randomSymbol);
  strip.innerHTML=cellsHTML([...loop,...loop]);
  if(strip._spinAnimation){strip._spinAnimation.cancel();strip._spinAnimation=null;}
  strip.classList.remove("stopping");
  strip.style.transition="none";
  strip.style.transform="translate3d(0,0,0)";
  strip.style.animation="";
  void strip.offsetHeight;
  strip.classList.add("spinning");
  strips.push(strip);
 }
 return strips;
}
async function stopReel(strip,column){
 strip.classList.remove("spinning");
 strip.classList.add("stopping");
 if(strip._spinAnimation){strip._spinAnimation.cancel();strip._spinAnimation=null;}
 const sequence=Array.from({length:16},randomSymbol);
 sequence.push(...column,randomSymbol());
 strip.style.animation="none";
 strip.style.transition="none";
 strip.style.transform="translate3d(0,0,0)";
 strip.innerHTML=cellsHTML(sequence);
 void strip.offsetHeight;
 const cellHeight=strip.parentElement.getBoundingClientRect().height/3;
 const duration=1350;
 strip.style.transition="transform "+duration+"ms cubic-bezier(.12,.72,.12,1)";
 strip.style.transform="translate3d(0,"+(-16*cellHeight)+"px,0)";
 await wait(duration+80);
 strip.classList.remove("stopping");
 strip.style.transition="";
 vibrate(14);
}
function showWinningLines(lines){
 document.querySelectorAll(".payline").forEach(line=>line.classList.remove("won","pulse"));
 document.querySelectorAll(".reel-cell.winning-cell").forEach(cell=>cell.classList.remove("winning-cell"));
 const paylines=[
  [[0,0],[0,1],[0,2]],
  [[1,0],[1,1],[1,2]],
  [[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],
  [[2,0],[1,1],[0,2]]
 ];
 for(const line of lines||[]){
  const cells=paylines[line.id];
  if(!cells)continue;
  document.querySelector('.payline[data-line="'+line.id+'"]')?.classList.add("won","pulse");
  for(const [row,col] of cells){
   const strip=$("reel-"+col);
   strip?.children[16+row]?.classList.add("winning-cell");
  }
 }
}
async function runSingleSpin(){
 if(busy)return false;
 if(!tg?.initData){toast(tr("openTelegram"));return false;}
 if(spins<1){toast(xt("noSpins"));return false;}
 busy=true;
 render();
 showWinningLines([]);
 $("result").textContent=tr("spinning");
 const spinStartedAt=Date.now();
 const strips=startReels();
 if(soundEnabled){audio();startSpinSound();}
 try{
  
  const data=await api("/api/spin",{requestId:crypto.randomUUID()});
  
  if(!Array.isArray(data.grid)||data.grid.length!==3||data.grid.some(row=>!Array.isArray(row)||row.length!==3))throw new Error(tr("badGrid"));
  await wait(Math.max(0,900-(Date.now()-spinStartedAt)));
  for(let col=0;col<3;col++){
   await stopReel(strips[col],data.grid.map(row=>row[col]));
   if(soundEnabled)stopClickSound();
   if(col<2)await wait(350);
  }
  stopSpinSound();
  showWinningLines(data.winningLines);
  spins=data.spins;points=data.points;
  if(data.winningLines?.length){
   if(soundEnabled)winSound();
   vibrate([90,45,150]);
   const labels=data.winningLines.map(line=>[tr("upper"),tr("middle"),tr("lower"),tr("diagDown"),tr("diagUp")][line.id]).join(", ");
   $("result").innerHTML=tr("win")+" +"+fmt(data.payout)+" <img class=\"points-coin\" src=\"/iaaras2-points-coin.webp\" alt=\"\" aria-hidden=\"true\"> Points · "+escapeHTML(labels);
   const winFloat=$("win-float");if(winFloat){winFloat.innerHTML=`+${fmt(data.payout)} <img src="/iaaras2-points-coin.webp" alt=""> <span>IP</span>`;winFloat.classList.remove("show");void winFloat.offsetWidth;winFloat.classList.add("show");window.setTimeout(()=>winFloat.classList.remove("show"),1550);}
  }else{
   if(soundEnabled)loseSound();
   $("result").textContent=tr("next");
  }
  return true;
 }catch(error){
  strips.forEach(setIdleReel);
  showWinningLines([]);
  toast(error.message||tr("request"));
  $("result").textContent=tr("try");
  return false;
 }finally{
  busy=false;
  render();
  if(autoSpinRunning)$("spin").disabled=true;
 }
}

$("spin").addEventListener("click",runSingleSpin);

let autoSpinRemaining=0,autoSpinStopRequested=false,autoSpinRunning=false;
function setAutoSpinUI(running){
 $("auto-spin").hidden=running;
 $("auto-spin-options").hidden=true;
 $("auto-spin-stop").hidden=!running;$("auto-spin-stop").disabled=false;
 $("auto-spin-status").textContent=running?fmtI18n("autoRemaining",fmt(autoSpinRemaining)):"";
}
async function runAutoSpins(count){
 if(autoSpinRunning||busy)return;
 if(!tg?.initData){toast(tr("openTelegram"));return;}
 if(spins<1){toast(xt("noSpins"));return;}
 autoSpinRunning=true;autoSpinStopRequested=false;autoSpinRemaining=count;
 setAutoSpinUI(true);
 try{
  while(autoSpinRemaining>0&&!autoSpinStopRequested){
   if(spins<1){toast(xt("spinsEnded"));break;}
   const ok=await runSingleSpin();
   if(!ok)break;
   autoSpinRemaining--;
   $("auto-spin-status").textContent=fmtI18n("autoRemaining",fmt(autoSpinRemaining));
   if(autoSpinRemaining>0&&!autoSpinStopRequested)await wait(650);
  }
 }finally{
  autoSpinRunning=false;autoSpinRemaining=0;setAutoSpinUI(false);
 }
}
$("auto-spin").addEventListener("click",()=>{$("auto-spin-options").hidden=false;$("auto-spin-status").textContent=xt("autoChoose");});
document.querySelectorAll("[data-auto-spin-count]").forEach(button=>button.addEventListener("click",()=>runAutoSpins(Number(button.dataset.autoSpinCount))));
$("auto-spin-stop").addEventListener("click",()=>{autoSpinStopRequested=true;$("auto-spin-stop").disabled=true;$("auto-spin-status").textContent=xt("autoStopping");});
function escapeHTML(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
let topPeriod="all",topRequest=0;
async function loadTop(period=topPeriod){
 topPeriod=period;
 const request=++topRequest,list=$("top-list");
 document.querySelectorAll("[data-top-period]").forEach(button=>{
  const active=button.dataset.topPeriod===period;
  button.classList.toggle("active",active);
  button.setAttribute("aria-selected",active?"true":"false");
 });
 $("top-period-note").textContent=tr(period==="month"?"topMonthNote":period==="week"?"topWeekNote":"topAllNote");
 list.innerHTML='<div class="top-loading">'+tr("loading")+'</div>';
 try{
  const data=await api("/api/top?period="+encodeURIComponent(period));
  if(request!==topRequest)return;
  if(!data.players?.length){list.innerHTML='<div class="top-empty">'+tr("empty")+'</div>';return;}
  list.innerHTML=data.players.map(p=>'<div class="top-row'+(p.vip?' top-row-vip':'')+'"><span class="top-rank">'+(p.rank<=3?["🥇","🥈","🥉"][p.rank-1]:p.rank)+'</span><span class="top-player"><span class="top-avatar">'+(p.photoUrl?'<img src="'+escapeHTML(p.photoUrl)+'" alt="" referrerpolicy="no-referrer">' :'♛')+'</span><b>'+'<span class="top-name">'+escapeHTML(p.name)+'</span>'+(p.vip?'<span class="top-vip-badge">👑 VIP</span>':'')+'<span class="top-photo-level">'+escapeHTML(xt("topPhotoLevel").replace("{n}",String(p.photoLevel||0)))+'</span></b></span><strong>'+fmt(p.points)+' <img class="points-coin" src="/iaaras2-points-coin.webp" alt="" aria-hidden="true"> Points</strong></div>').join("");
 }catch(error){if(request===topRequest)list.innerHTML='<div class="top-empty">'+escapeHTML(error.message||tr("topError"))+'</div>';}
}
async function openTop(){
 $("top-modal").classList.remove("hidden");
 await loadTop(topPeriod);
}
document.querySelectorAll("[data-top-period]").forEach(button=>button.addEventListener("click",()=>loadTop(button.dataset.topPeriod)));
$("nav-top").addEventListener("click",openTop);
$("top-modal").addEventListener("click",event=>{if(event.target===$("top-modal"))$("top-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-top]").forEach(button=>button.addEventListener("click",()=>$("top-modal").classList.add("hidden")));
function openPoints(){$("points-modal").classList.remove("hidden");document.querySelectorAll(".shop-offer[data-product=\"vip\"]").forEach(b=>{b.disabled=vipActive;b.innerHTML=vipActive?'<span><b>👑 '+xt("vipActive")+'</b><small>'+xt("vipMultiplier")+'</small></span><strong>'+xt("purchased")+'</strong>':b.innerHTML;});}
$("nav-shop").addEventListener("click",openPoints);
$("points-modal").addEventListener("click",event=>{if(event.target===$("points-modal"))$("points-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-points]").forEach(button=>button.addEventListener("click",()=>$("points-modal").classList.add("hidden")));
document.querySelectorAll(".shop-offer").forEach(button=>button.addEventListener("click",async()=>{if(button.disabled)return;const code=button.dataset.product;button.disabled=true;try{if(!tg?.openInvoice)throw new Error(xt("openTelegramPay"));const data=await api("/api/shop/invoice",{product:code});tg.openInvoice(data.invoiceLink,status=>{if(status==="paid"){toast(code==="vip"?xt("vipActivated"):xt("paymentSuccess"));setTimeout(init,700);}else if(status==="failed")toast(tr("paidFail"));button.disabled=false;});}catch(error){toast(error.message||tr("paidFail"));button.disabled=false;}}));
let bonusCountdownTimer=null;
function updateBonusCountdown(){const button=$("bonus-claim");if(!button||button.dataset.claimed!=="true")return;const now=new Date(),next=new Date();next.setUTCHours(24,0,0,0);const seconds=Math.max(0,Math.floor((next-now)/1000));const hh=String(Math.floor(seconds/3600)).padStart(2,"0"),mm=String(Math.floor(seconds%3600/60)).padStart(2,"0"),ss=String(seconds%60).padStart(2,"0");button.textContent=xt("bonusCountdown").replace("{time}",hh+":"+mm+":"+ss);}
async function loadReferralLink(){try{const data=await api("/api/referrals");for(const id of ["bonus-referral-link","referrals-link"])if($(id))$(id).value=data.referralLink;}catch(error){console.warn("Referral link:",error.message);}}
async function copyReferralLink(inputId){const input=$(inputId);if(!input||!input.value||input.value==="ЗАГРУЗКА ССЫЛКИ")return;try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(input.value);else{input.focus();input.select();document.execCommand("copy");}toast(xt("refCopied"));}catch{toast(xt("refCopyFail"));}}
$("bonus-referral-copy").addEventListener("click",()=>copyReferralLink("bonus-referral-link"));
async function openBonus(){
 $("bonus-modal").classList.remove("hidden");
 loadReferralLink();
 $("bonus-status").textContent=xt("loading");
 try{const data=await api("/api/bonus");spins=data.spins;render();updateBonusStreak(data.claimed?data.streak:data.nextDay-1);$("bonus-reward").textContent=data.claimed?xt("bonusToday"):xt("todaySpins").replace("{n}",fmt(data.bonusSpins));$("bonus-claim").disabled=data.claimed;$("bonus-claim").dataset.claimed=data.claimed?"true":"false";$("bonus-claim").textContent=data.claimed?xt("claimed"):xt("claimButton")+" +"+fmt(data.bonusSpins)+" 🎰";if(bonusCountdownTimer)clearInterval(bonusCountdownTimer);if(data.claimed){updateBonusCountdown();bonusCountdownTimer=setInterval(updateBonusCountdown,1000);}$("bonus-status").textContent=data.claimed?xt("comeTomorrow"):xt("bonusStreak");$("channel-task-status").textContent=data.channelTaskClaimed?xt("claimStatus"):xt("channelTask");$("channel-task-claim").disabled=data.channelTaskClaimed;$("channel-task-claim").textContent=data.channelTaskClaimed?xt("received"):xt("checkSubscription");$("private-channel-task-status").textContent=data.privateChannelTaskClaimed?xt("claimStatus"):xt("channelTask");$("private-channel-task-claim").disabled=data.privateChannelTaskClaimed;$("private-channel-task-claim").textContent=data.privateChannelTaskClaimed?xt("received"):xt("checkSubscription");$("chat-task-status").textContent=data.chatTaskClaimed?xt("claimStatus"):xt("chatTask");$("chat-task-claim").disabled=data.chatTaskClaimed;$("chat-task-claim").textContent=data.chatTaskClaimed?xt("received"):xt("checkMembership");$("bot-task-status").textContent=data.botTaskClaimed?xt("claimStatus"):xt("botTask");$("bot-task-claim").disabled=data.botTaskClaimed;$("bot-task-claim").textContent=data.botTaskClaimed?xt("received"):xt("claim30Button");}
 catch(error){$("bonus-status").textContent=error.message||xt("errorBonus");}
}
$("profile-bonus").addEventListener("click",()=>{$("profile-modal").classList.add("hidden");openBonus();});

const WHEEL_PRIZES=[
 {key:"points-100",label:"100 IP",type:"points",value:100},{key:"points-250",label:"250 IP",type:"points",value:250},{key:"points-500",label:"500 IP",type:"points",value:500},
 {key:"spins-5",label:"5 SPINS",type:"spins",value:5},{key:"spins-10",label:"10 SPINS",type:"spins",value:10},{key:"spins-25",label:"25 SPINS",type:"spins",value:25},
 {key:"photo-1",label:"PHOTO 1",type:"photo",value:1},{key:"photo-2",label:"PHOTO 2",type:"photo",value:2},{key:"photo-3",label:"PHOTO 3",type:"photo",value:3}
];
const WHEEL_TEXT={
 ru:{title:"КОЛЕСО <span>УДАЧИ</span>",subtitle:"9 наград · одна прокрутка — 300 IP",balance:"ТВОЙ БАЛАНС",spin:"КРУТИТЬ",cost:"300 IAARAS2 POINTS",album:"АЛЬБОМ ФОТО",empty:"Выигранные фотографии появятся здесь.",legal:"Колесо доступно только администратору.",ready:"УДАЧИ!",need:"Для прокрутки нужно 300 IP.",won:"ТВОЙ ПРИЗ",photo:"Фото добавлено в альбом!",spins:"спинов",ip:"IP"},
 en:{title:"WHEEL <span>OF FORTUNE</span>",subtitle:"9 rewards · one spin costs 300 IP",balance:"YOUR BALANCE",spin:"SPIN",cost:"300 IAARAS2 POINTS",album:"PHOTO ALBUM",empty:"Photos won on the wheel will appear here.",legal:"This wheel is available to the administrator only.",ready:"GOOD LUCK!",need:"You need 300 IP to spin.",won:"YOUR PRIZE",photo:"Photo added to your album!",spins:"spins",ip:"IP"},
 es:{title:"RULETA <span>DE LA SUERTE</span>",subtitle:"9 premios · cada giro cuesta 300 IP",balance:"TU SALDO",spin:"GIRAR",cost:"300 IAARAS2 POINTS",album:"ÁLBUM DE FOTOS",empty:"Las fotos ganadas aparecerán aquí.",legal:"Esta ruleta está disponible solo para el administrador.",ready:"¡BUENA SUERTE!",need:"Necesitás 300 IP para girar.",won:"TU PREMIO",photo:"¡Foto agregada al álbum!",spins:"giros",ip:"IP"}
};
let wheelRotation=0,wheelBusy=false;
function wheelCopy(){return WHEEL_TEXT[language]||WHEEL_TEXT.en;}
function drawWheel(){
 const labels=$("wheel-labels"),disc=$("wheel-disc");if(!labels||!disc)return;
 const step=360/WHEEL_PRIZES.length,colors=["#19c9d6","#7044a8","#c42eaa","#245c91","#8d54c6","#bd3d80","#1b8997","#51317d","#9b347e"];
 disc.style.background="conic-gradient("+WHEEL_PRIZES.map((p,i)=>colors[i]+" "+(i*step)+"deg "+((i+1)*step)+"deg").join(",")+")";
 labels.innerHTML=WHEEL_PRIZES.map((p,i)=>'<span class="wheel-label" style="transform:rotate('+(i*step+step/2)+'deg) translateY(-'+(disc.clientWidth*.365)+'px) rotate(90deg)">'+p.label+'</span>').join("");
 const c=wheelCopy();$("wheel-title").innerHTML=c.title;$("wheel-subtitle").textContent=c.subtitle;$("wheel-balance-label").textContent=c.balance;$("wheel-spin-label").textContent=c.spin;$("wheel-cost-label").textContent=c.cost;$("wheel-album-title").textContent=c.album;$("wheel-album-empty").textContent=c.empty;$("wheel-legal").textContent=c.legal;
}
async function protectedPhotoUrl(id){const data=await api("/api/wheel/photo-token/"+Number(id));return data.url;}
function renderWheelAlbum(album=[]){
 const grid=$("wheel-album-grid");if(!grid)return;const items=album.filter(x=>Number(x.photo_id)>=1&&Number(x.photo_id)<=3&&Number(x.quantity)>0);
 $("wheel-album-count").textContent=fmtI18n("albumCount",items.reduce((n,x)=>n+Number(x.quantity||0),0));
 grid.innerHTML=items.length?items.map(x=>'<div class="wheel-album-item"><img loading="lazy" data-protected-photo="'+x.photo_id+'" alt="'+fmtI18n("albumPhoto",x.photo_id)+'"><span>'+fmtI18n("albumPhoto",x.photo_id)+(Number(x.quantity)>1?' ×'+fmt(x.quantity):"")+'</span></div>').join(""):'<p class="wheel-album-empty">'+wheelCopy().empty+'</p>';
 grid.querySelectorAll("[data-protected-photo]").forEach(async img=>{try{img.src=await protectedPhotoUrl(img.dataset.protectedPhoto);}catch{img.alt=xt("photoUnavailable");}});
}
let craftInProgress=false;
function craftOverlay(){
 let overlay=$("wheel-craft-animation");
 if(!overlay){
  overlay=document.createElement("div");overlay.id="wheel-craft-animation";overlay.className="wheel-craft-animation";
  overlay.innerHTML='<div class="craft-animation-card"><div class="craft-animation-eyebrow">IAARAS2 · CRAFT</div><div class="craft-animation-stage"><div class="craft-source-grid"><img class="craft-source craft-source-1" alt=""><img class="craft-source craft-source-2" alt=""><img class="craft-source craft-source-3" alt=""><img class="craft-source craft-source-4" alt=""></div><div class="craft-energy"></div><div class="craft-result"><img alt=""><span></span></div></div><div class="craft-animation-caption"></div></div>';
  $("wheel-collection-modal").appendChild(overlay);
 }
 return overlay;
}
const craftCopy=()=>language==="ru"?{working:"СОЕДИНЯЕМ ЧЕТЫРЕ ФОТОГРАФИИ",done:"НОВАЯ ФОТОГРАФИЯ СОЗДАНА!",failed:"КРАФТ НЕ УДАЛСЯ"}:language==="es"?{working:"UNIENDO CUATRO FOTOS",done:"¡NUEVA FOTO CREADA!",failed:"NO SE PUDO CREAR"}:{working:"MERGING FOUR PHOTOS",done:"NEW PHOTO CREATED!",failed:"CRAFTING FAILED"};
async function playCraftAnimation(photoId){
 const sourceUrl=await protectedPhotoUrl(photoId),overlay=craftOverlay(),copy=craftCopy();
 const sources=overlay.querySelectorAll(".craft-source"),resultImage=overlay.querySelector(".craft-result img"),caption=overlay.querySelector(".craft-animation-caption"),resultLabel=overlay.querySelector(".craft-result span");
 sources.forEach(img=>{img.src=sourceUrl;});
 resultImage.removeAttribute("src");resultLabel.textContent="";
 caption.textContent=copy.working;
 overlay.classList.remove("craft-reveal","craft-out","craft-charge","craft-merging");
 await Promise.all([...sources].map(img=>img.decode?img.decode():new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;})));
 overlay.classList.add("is-active");
 await wait(80);
 overlay.classList.add("craft-charge");
 await wait(700);
 overlay.classList.add("craft-merging");
 try{
  await wait(1050);
  const result=await api("/api/wheel/craft",{photoId});
  const nextUrl=await protectedPhotoUrl(photoId+1);
  resultImage.src=nextUrl;resultLabel.textContent=fmtI18n("photoLabel",photoId+1);
  caption.textContent=copy.done;
  overlay.classList.remove("craft-merging");overlay.classList.add("craft-reveal");
  winSound();vibrate([70,35,120]);
  await wait(1250);
  overlay.classList.add("craft-out");await wait(260);overlay.classList.remove("is-active","craft-merging","craft-reveal","craft-out");
  return result;
 }catch(error){
  caption.textContent=copy.failed;overlay.classList.remove("craft-merging");overlay.classList.add("craft-out");
  await wait(650);overlay.classList.remove("is-active","craft-merging","craft-reveal","craft-out");
  throw error;
 }
}
async function loadWheelCollection(){
 const data=await api("/api/wheel/collection");
 const items=data.collection||[],grid=$("wheel-collection-grid");
 $("wheel-collection-summary").textContent=items.reduce((n,x)=>n+Number(x.quantity||0),0)+" "+xt("collectionSummary");
 grid.innerHTML=Array.from({length:9},(_,i)=>{const id=i+1,item=items.find(x=>Number(x.photo_id)===id),qty=Number(item?.quantity||0),craftable=id<9&&qty>=4;if(!qty)return '<article class="wheel-collection-item wheel-collection-empty"><span>'+fmtI18n("photoLabel",id)+'</span><small>'+xt("notOwned")+'</small></article>';return '<article class="wheel-collection-item"><button type="button" class="wheel-photo-preview" data-preview-photo="'+id+'" aria-label="'+fmtI18n("photoOpen",id)+'"><img data-protected-photo="'+id+'" alt="'+fmtI18n("photoLabel",id)+'" loading="lazy"></button><b>'+fmtI18n("photoLabel",id)+'</b><span>'+fmtI18n("ownedCount",qty)+'</span>'+(id<9?'<button type="button" data-craft-photo="'+id+'" '+(craftable?'':'disabled')+'>'+fmtI18n("craftButton",id+1)+'</button>':'<small>'+xt("maxLevel")+'</small>')+'</article>';}).join("");
 grid.querySelectorAll("[data-protected-photo]").forEach(async img=>{try{img.src=await protectedPhotoUrl(img.dataset.protectedPhoto);}catch{img.alt=xt("photoUnavailable");}});
 grid.querySelectorAll("[data-preview-photo]").forEach(btn=>btn.addEventListener("click",async()=>{const id=Number(btn.dataset.previewPhoto);$("wheel-photo-preview-title").textContent=fmtI18n("photoTitle",id);$("wheel-photo-preview-modal").classList.remove("hidden");try{$("wheel-photo-preview-image").src=await protectedPhotoUrl(id);}catch{$("wheel-photo-preview-title").textContent=xt("noPhotoAccess");}}));
 $("wheel-craft-status").textContent=xt("craftHint");
 grid.querySelectorAll("[data-craft-photo]").forEach(btn=>btn.addEventListener("click",async()=>{
  if(craftInProgress)return;
  const photoId=Number(btn.dataset.craftPhoto);craftInProgress=true;
  grid.querySelectorAll("[data-craft-photo]").forEach(button=>button.disabled=true);
  $("wheel-craft-status").textContent=craftCopy().working;
  try{
   const result=await playCraftAnimation(photoId);
   if(Number.isFinite(Number(result.points))){points=Number(result.points);$("wheel-points").textContent=fmt(points);render();}
   renderWheelAlbum(result.collection||[]);
   await loadWheelCollection();
   $("wheel-craft-status").textContent=xt("craftDone");
  }catch(error){
   $("wheel-craft-status").textContent=error.message||xt("craftFailed");
   grid.querySelectorAll("[data-craft-photo]").forEach(button=>button.disabled=false);
  }finally{craftInProgress=false;}
 }));
}
$("wheel-collection-open").addEventListener("click",async()=>{$("wheel-collection-modal").classList.remove("hidden");$("wheel-craft-status").textContent=xt("collectionLoading");try{await loadWheelCollection();}catch(e){$("wheel-craft-status").textContent=e.message||xt("collectionError");}});
$("wheel-photo-preview-close").addEventListener("click",()=>$("wheel-photo-preview-modal").classList.add("hidden"));
$("wheel-photo-preview-modal").addEventListener("click",e=>{if(e.target===$("wheel-photo-preview-modal"))$("wheel-photo-preview-modal").classList.add("hidden");});
$("wheel-collection-close").addEventListener("click",()=>$("wheel-collection-modal").classList.add("hidden"));
$("wheel-collection-modal").addEventListener("click",e=>{if(e.target===$("wheel-collection-modal"))$("wheel-collection-modal").classList.add("hidden");});
// Test-only admin grant UI handler.
async function claimTestPoints(){if(!isAdmin)return;const button=$("wheel-test-credit");if(!button)return;button.disabled=true;try{const result=await api("/api/admin/test-credit",{});await loadWheel();$("wheel-result").textContent="✅ Баланс пополнен на 10 000 IP. Новый баланс: "+fmt(result.points)+" IP";}catch(error){$("wheel-result").textContent=error.message||tr("request");}finally{button.disabled=false;button.textContent="🧪 НАЧИСЛИТЬ ЕЩЁ 10 000 IP";}}
async function loadWheel(){const data=await api("/api/wheel");points=data.points;spins=data.spins;render();$("wheel-points").textContent=fmt(points);renderWheelAlbum(data.album||[]);}
async function openWheel(){if(!isAdmin)return;$("wheel-test-credit").hidden=false;$("wheel-modal").classList.remove("hidden");drawWheel();$("wheel-result").textContent=wheelCopy().ready;try{await loadWheel();}catch(error){$("wheel-result").textContent=error.message||tr("request");}}
async function spinWheel(){
 if(wheelBusy||!isAdmin)return;if(points<300){$("wheel-result").textContent=wheelCopy().need;return;}
 const button=$("wheel-spin");wheelBusy=true;button.disabled=true;$("wheel-result").textContent=language==="ru"?"КОЛЕСО ВРАЩАЕТСЯ…":"SPINNING…";vibrate(45);audio();startSpinSound();
 const requestId=crypto.randomUUID?crypto.randomUUID():("wheel-"+Date.now()+"-"+Math.random().toString(36).slice(2));
 try{
  const result=await api("/api/wheel/spin",{requestId}),index=WHEEL_PRIZES.findIndex(p=>p.key===result.prize.key);if(index<0)throw new Error(tr("request"));
  const step=360/WHEEL_PRIZES.length,target=(360-(index*step+step/2)+360)%360;
  wheelRotation+=360*6+((target-(wheelRotation%360)+360)%360);$("wheel-disc").style.transform="rotate("+wheelRotation+"deg)";
  await wait(5250);stopSpinSound();stopClickSound();winSound();vibrate([90,45,150,45,210]);points=result.points;spins=result.spins;render();$("wheel-points").textContent=fmt(points);renderWheelAlbum(result.album||[]);
  const prize=result.prize;if(prize.type==="photo"){$("wheel-result").innerHTML=wheelCopy().photo+'<div class="wheel-won-photo"><img data-protected-prize="'+prize.value+'" alt="Photo '+prize.value+'"><b>PHOTO '+prize.value+'</b></div>';try{$("wheel-result").querySelector("[data-protected-prize]").src=await protectedPhotoUrl(prize.value);}catch{$("wheel-result").querySelector("[data-protected-prize]").alt="Фото недоступно";}}
  else{$("wheel-result").textContent=wheelCopy().won+": "+(prize.type==="spins"?"+"+fmt(prize.value)+" "+wheelCopy().spins:"+"+fmt(prize.value)+" "+wheelCopy().ip);}
 }catch(error){stopSpinSound();$("wheel-result").textContent=error.message||tr("request");try{await loadWheel();}catch{}}
 finally{wheelBusy=false;button.disabled=false;}
}
$("nav-wheel").addEventListener("click",openWheel);
$("wheel-spin").addEventListener("click",spinWheel);
$("wheel-test-credit").addEventListener("click",claimTestPoints);
$("wheel-modal").addEventListener("click",event=>{if(event.target===$("wheel-modal")&&!wheelBusy)$("wheel-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-wheel]").forEach(button=>button.addEventListener("click",()=>{if(!wheelBusy)$("wheel-modal").classList.add("hidden");}));
window.addEventListener("resize",()=>{if(!$("wheel-modal").classList.contains("hidden"))drawWheel();});

async function claimChannelTask(buttonId,statusId,task){const button=$(buttonId);button.disabled=true;try{const data=await api("/api/bonus/task/claim",{task});spins=data.spins;render();button.textContent=xt("received");$(statusId).textContent=data.alreadyClaimed?xt("alreadyReward"):xt("rewardAdded");if(data.amount)rewardToast(data.amount);}catch(error){$(statusId).textContent=error.message||xt("checkFail");button.disabled=false;}}$("channel-task-claim").addEventListener("click",()=>claimChannelTask("channel-task-claim","channel-task-status","subscribe_iaaras20"));$("private-channel-task-claim").addEventListener("click",()=>claimChannelTask("private-channel-task-claim","private-channel-task-status","subscribe_private_channel"));$("chat-task-claim").addEventListener("click",()=>claimChannelTask("chat-task-claim","chat-task-status","join_chat_iaaras2"));$("bot-task-claim").addEventListener("click",()=>claimChannelTask("bot-task-claim","bot-task-status","visit_iaaras20bot"));
$("bonus-claim").addEventListener("click",async()=>{const button=$("bonus-claim");button.disabled=true;try{const data=await api("/api/bonus/claim",{});spins=data.spins;points=data.points;render();$("bonus-streak").textContent=data.streak;$("bonus-reward").textContent=xt("receivedSpins").replace("{n}",fmt(data.amount));$("bonus-status").textContent=xt("bonusNext");button.dataset.claimed="true";updateBonusCountdown();if(bonusCountdownTimer)clearInterval(bonusCountdownTimer);bonusCountdownTimer=setInterval(updateBonusCountdown,1000);rewardToast(data.amount);}catch(error){toast(error.message);button.disabled=false;openBonus();}});
$("bonus-modal").addEventListener("click",event=>{const closeButton=event.target.closest("[data-close-bonus]");if(closeButton){event.preventDefault();event.stopPropagation();$("bonus-modal").classList.add("hidden");return;}if(event.target===$("bonus-modal"))$("bonus-modal").classList.add("hidden");},true);
document.querySelectorAll("[data-close-bonus]").forEach(button=>button.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();$("bonus-modal").classList.add("hidden");}));
$("nav-profile").addEventListener("click",()=>$("profile-modal").classList.remove("hidden"));
$("profile-modal").addEventListener("click",event=>{if(event.target===$("profile-modal"))$("profile-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-profile]").forEach(button=>button.addEventListener("click",()=>$("profile-modal").classList.add("hidden")));
$("profile-rules").addEventListener("click",()=>{$("profile-modal").classList.add("hidden");$("rules-modal").classList.remove("hidden");});
$("profile-referrals").addEventListener("click",openReferrals);
async function openReferrals(){
 $("profile-modal").classList.add("hidden");$("referrals-modal").classList.remove("hidden");
 const box=$("referrals-content");box.innerHTML='<div class="top-loading">'+xt("loading")+'</div>';
 try{
  const d=await api("/api/referrals");
  box.innerHTML='<div class="stats-grid referral-stats-grid"><div class="stats-item"><small>'+xt("invited")+'</small><b>'+fmt(d.totalReferrals)+'</b></div><div class="stats-item"><small>'+xt("active")+'</small><b>'+fmt(d.activeReferrals)+'</b></div><div class="stats-item"><small><img class="points-coin" src="/iaaras2-points-coin.webp" alt="" aria-hidden="true"> '+xt("refPoints")+'</small><b>'+fmt(d.totalReferralPoints)+'</b></div><div class="stats-item"><small>'+xt("received")+'</small><b>'+fmt(d.referralSpins)+'</b></div></div><p class="referral-explain">'+xt("refInvite")+'</p><div class="referral-link-row"><input id="referrals-link" readonly value="'+escapeHTML(d.referralLink)+'"><button id="referrals-copy" type="button">'+xt("copy")+'</button></div><h3 class="referral-list-title">'+xt("yourPlayers")+'</h3>'+(d.referrals.length?'<div class="referral-list">'+d.referrals.map((p,i)=>{const progress=p.points%500;return '<div class="referral-player"><div class="referral-player-head"><span>'+escapeHTML(p.name)+'</span><b>#'+(i+1)+'</b></div><div class="referral-player-stats"><div><small>'+xt("earned")+'</small><strong>'+fmt(p.points)+' <img class="points-coin" src="/iaaras2-points-coin.webp" alt="" aria-hidden="true"> Points</strong></div><div><small>'+xt("activity")+'</small><strong>+'+fmt(p.milestones*5)+' '+xt("spinWord").toLowerCase()+'</strong></div><div><small>'+xt("nextReward")+'</small><strong>'+fmt(progress)+' / 500 <img class="points-coin" src="/iaaras2-points-coin.webp" alt="" aria-hidden="true"> Points</strong></div></div><div class="referral-progress"><span style="width:'+(progress/5)+'%"></span></div></div>';}).join("")+'</div>':'<div class="top-empty">'+xt("noPlayers")+'</div>');
  $("referrals-copy").addEventListener("click",()=>copyReferralLink("referrals-link"));
 }catch(error){box.innerHTML='<div class="top-empty">'+escapeHTML(error.message||xt("errorReferrals"))+'</div>';}
}
$("referrals-modal").addEventListener("click",event=>{if(event.target===$("referrals-modal"))$("referrals-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-referrals]").forEach(button=>button.addEventListener("click",()=>$("referrals-modal").classList.add("hidden")));
async function openStats(){
 $("profile-modal").classList.add("hidden");
 $("stats-modal").classList.remove("hidden");
 const box=$("stats-content");box.innerHTML='<div class="top-loading">ЗАГРУЗКА…</div>';
 try{
  const d=await api("/api/stats");
  const items=[[xt("statsSpins"),fmt(d.spins)],[ "IAARAS2 POINTS",fmt(d.points)],[xt("statsTotal"),fmt(d.totalSpins)],[xt("statsWins"),fmt(d.wins)],[xt("statsWon"),fmt(d.totalWon)+" <img class=\"points-coin\" src=\"/iaaras2-points-coin.webp\" alt=\"\" aria-hidden=\"true\"> Points"],[xt("statsBiggest"),fmt(d.biggestWin)+" <img class=\"points-coin\" src=\"/iaaras2-points-coin.webp\" alt=\"\" aria-hidden=\"true\"> Points"]];
  box.innerHTML=items.map(([label,value])=>'<div class="stats-item"><small>'+label+'</small><b>'+value+'</b></div>').join("");
 }catch(error){box.innerHTML='<div class="top-empty">'+escapeHTML(error.message||xt("errorStats"))+'</div>';}
}
$("profile-stats").addEventListener("click",openStats);
$("stats-modal").addEventListener("click",event=>{if(event.target===$("stats-modal"))$("stats-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-stats]").forEach(button=>button.addEventListener("click",()=>$("stats-modal").classList.add("hidden")));
$("rules-modal").addEventListener("click",event=>{if(event.target===$("rules-modal"))$("rules-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-rules]").forEach(button=>button.addEventListener("click",()=>$("rules-modal").classList.add("hidden")));
const soundButton=$("sound-toggle");
soundButton.addEventListener("click",()=>{
 soundEnabled=!soundEnabled;
 localStorage.setItem("iaaras2-sound",soundEnabled?"1":"0");
 if(soundEnabled){const ctx=audio();if(ctx)tone(660,.16,"sine",.07);else soundEnabled=false;}
 if(!soundEnabled)stopSpinSound();
 localStorage.setItem("iaaras2-sound",soundEnabled?"1":"0");
 refreshUtilityButtons();
});
$("vibration-toggle").addEventListener("click",()=>{
 vibrationEnabled=!vibrationEnabled;
 localStorage.setItem("iaaras2-vibration",vibrationEnabled?"1":"0");
 refreshUtilityButtons();
 if(vibrationEnabled)vibrate(18);
});
refreshUtilityButtons();
document.getElementById("language-select").addEventListener("change",event=>setLanguage(event.target.value));
applyLanguage();
init();
})();
