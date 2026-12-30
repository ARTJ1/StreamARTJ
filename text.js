// Every word on the page, [English, Russian].
const TEXT = {
  seoT: ['StreamARTJ: streaming and recording studio for Windows', 'StreamARTJ: программа для стримов и записи на Windows'],
  seoD: ['StreamARTJ is a streaming app for Windows with everything inside: 12 animated designs, alerts, studio sound, camera background blur, chat from Twitch, YouTube and Kick, chat games and smart lights. Brings your OBS scenes over.',
    'StreamARTJ: программа для стримов на Windows, где всё уже внутри: 12 анимированных оформлений, алерты, студийный звук, размытие фона камеры, чат Twitch, YouTube, Kick и VK Видео, игры с чатом и умный свет. Перенесёт сцены из OBS.'],
  n6: ['Interface', 'Интерфейс'], close: ['Close', 'Закрыть'],
  n1: ['Designs', 'Оформление'], n2: ['Sound', 'Звук'], n3: ['Camera', 'Камера'], n4: ['Games', 'Игры'], n5: ['Performance', 'Скорость'], n7: ['Everything', 'Всё, что умеет'],
  get: ['Get the app', 'Скачать'], see: ['See it move', 'Посмотреть вживую'], live: ['On air', 'В эфире'],
  h1a: ['Your whole stream', 'Весь стрим'], h1b: ['in one app', 'в одной программе'],
  lead: ['Look like a big channel from your first stream. Designs, studio sound, camera, alerts, chat and games are already inside, with no plugins to hunt for.',
    'Выглядите как большой канал с первого же стрима. Оформление, студийный звук, камера, алерты, чат и игры уже внутри, искать плагины не нужно.'],
  chapL: ['Scenes of the stream', 'Сцены стрима'], pagesL: ['Tabs of the app', 'Вкладки программы'],
  tabWord: ['Tab', 'Вкладка'], twoTabs: ['In the app these are two separate tabs. Here they are side by side so you can see the light on the cat.', 'В программе это две отдельные вкладки. Здесь они рядом, чтобы вы видели свет на коте.'],
  allH: ['Everything it can do', 'Всё, что она умеет'], allP: ['No “available as a plugin”. If it is on this list, it is already inside.', 'Никаких «доступно в плагине». Если это есть в списке, оно уже внутри.'],
  allFree: ['All of this in one app', 'Всё это в одной программе'],
  findP: ['What do you need?', 'Что вам нужно?'], noneT: ['Nothing on the list matches. Try a shorter word.', 'В списке такого нет. Попробуйте слово короче.'],
  faqH: ['Fair questions', 'Честные вопросы'], faqP: ['Answers without small print.', 'Ответы без мелкого шрифта.'],
  startH: ['Your first stream, step by step', 'Первый эфир по шагам'],
  altStudio: ['The Studio screen of StreamARTJ with a live preview, scenes and a mixer', 'Экран «Студия» в StreamARTJ: превью эфира, сцены и микшер'],
  pileA: ['A stream used to take a pile of tools', 'Раньше для стрима нужна была гора программ'],
  pileB: ['Now it is one window', 'Теперь это одно окно'],
  pileC: ['Everything shares one queue, one style and one set of settings, so an alert, the lights and the chat all react to the same donation.',
    'У всего одна очередь, один стиль и одни настройки: на один и тот же донат отвечают и алерт, и свет, и чат.'],
  packsH: ['One click, and the whole stream has a new look', 'Один клик, и у всего стрима новый вид'],
  packsP: ['Watch a whole stream in each design: the opening, the game with a camera, a chat, a break and the finale. Scenes, frames, transitions and alerts are drawn by the app’s own engine.',
    'Посмотрите целый стрим в каждом оформлении: заставка, игра с камерой, разговор, перерыв и финал. Сцены, рамки, переходы и алерты рисует движок самой программы.'],
  donate: ['Send one right into the game. The bigger the amount, the bigger the show.', 'Отправьте донат прямо в игру. Чем больше сумма, тем ярче алерт.'],
  f1: ['animated designs, each with its own palettes', 'анимированных паков, у каждого свои палитры'],
  f2: ['scenes in a set, from “Starting soon” to vertical', 'сцен в наборе: от «Скоро начнём» до вертикальной'],
  f3: ['looks for the donation goal bar', 'видов полосы сбора'],
  f4: ['kinds of info block: schedule, rules, top donors', 'видов инфоблоков: расписание, правила, топ донатеров'],
  looksH: ['The app changes its look too', 'Сама программа тоже меняет облик'],
  looksP: ['Pick colours, light or dark, and even the shape of the knobs. Or switch on one setting and the whole window dresses in the design of your stream.',
    'Выберите цвета, светлый или тёмный вид и даже форму ручек. Или включите одну настройку, и всё окно оденется в оформление вашего стрима.'],
  skinsH: ['Choose a look', 'Выберите облик'], followH: ['Or follow the stream design', 'Или как у стрима'],
  shotsH: ['The sound studio, all of it', 'Студия звука целиком'],
  soundH: ['A voice that sounds like a studio', 'Голос как из студии'],
  soundP: ['Twelve seconds of auto setup: four of silence, eight of speech. Or build the chain yourself. Switch the modules on and watch the voice change.',
    'Автонастройка занимает 12 секунд: четыре тишины и восемь речи. Или соберите цепочку сами. Включайте модули и смотрите, что происходит с голосом.'],
  waveL: ['Voice waveform changing as modules are switched on', 'Волна голоса, которая меняется при включении модулей'],
  camH: ['Your room stays off camera', 'Комната остаётся за кадром'],
  camP: ['A neural network cuts you out frame by frame, hair included, with no green screen. Smart lamps join in and react to what happens on stream.',
    'Нейросеть вырезает вас покадрово, вместе с волосами и без зелёного экрана. Умные лампы подключаются к эфиру и отвечают на события.'],
  camL: ['The Camera tab of StreamARTJ: a ginger cat streamer in headphones raises his paws on a donation; the background and the lamps on him follow the controls', 'Вкладка «Камера» в StreamARTJ: рыжий кот-стример в наушниках вскидывает лапы на донат, фон и свет на нём меняются настройками'],
  camNote: ['Everything here works: move the faders, change the lamp colours, press the donation. The streamer is a real cat whose photo was brought to life by a neural network.', 'Здесь всё работает: двигайте фейдеры, меняйте цвет ламп, нажмите «Донат». Стример — настоящий кот, его фото оживила нейросеть.'],
  uiOk: ['Picture is fine', 'Картинка в норме'],
  uiAir: ['On air', 'В эфире'],
  uiBefore: ['Before', 'До'],
  uiAfter: ['After', 'После'],
  uiCmp: ['Before / after', 'До / после'],
  uiScenes: ['Light scenes', 'Сцены света'],
  uiBg: ['Background', 'Фон'],
  uiDesk: ['Light desk', 'Пульт света'],
  uiBlur: ['Blur strength', 'Сила размытия'],
  uiColor: ['Colour', 'Цвет'],
  uiImage: ['Forest from the design pack', 'Лес из набора оформления'],
  uiPick: ['Choose…', 'Выбрать…'],
  uiNone: ['The background stays as the camera sees it', 'Фон как есть, без обработки'],
  uiCutT: ['Transparent: the scene layer below shows through', 'Прозрачный: виден слой сцены под камерой'],
  uiOn: ['ON', 'ВКЛ'],
  uiDonate: ['Donation', 'Донат'],
  uiDonateS: ['test the reaction', 'проверить реакцию'],
  giftH: ['Nova donated $10', 'Nova: 500 ₽'],
  giftT: ['For the best streamer, and a treat', 'Лучшему стримеру на вкусняшку'],
  gamesH: ['Chat stops watching and starts playing', 'Чат не просто смотрит, а играет'],
  gamesP: ['Viewers walk onto the stream as characters and play from chat, whichever platform they came from. No extra bot or overlay page.',
    'Зрители выходят на стрим персонажами и играют прямо из чата, с какой бы площадки ни пришли. Отдельный бот и страница-оверлей не нужны.'],
  voiceH: ['Say it, and it happens', 'Скажите — и готово'],
  voiceP: ['Voice commands run on your own PC. Ready phrases come in 14 languages, and you can rewrite any of them. The answer sounds only for you, never on air.',
    'Голосовые команды распознаются на вашем компьютере. Готовые фразы есть на 14 языках, любую можно переписать. Ответ слышите только вы, в эфир он не попадает.'],
  chatH: ['Every chat in one feed', 'Все чаты в одной ленте'],
  chatP: ['Read, reply and moderate in one place. Emotes from 7TV, BTTV and FFZ show up as they should, and donations are read aloud by neural voices in 31 languages.',
    'Читайте, отвечайте и модерируйте в одном месте. Эмоуты 7TV, BTTV и FFZ на месте, а донаты озвучивают нейроголоса на 31 языке.'],
  speedH: ['The game keeps its frames', 'Кадры остаются игре'],
  speedP: ['Overwatch 2 while recording a heavy scene: camera, alerts, chat, widgets and animated transitions.', 'Overwatch 2 во время записи тяжёлой сцены: камера, алерты, чат, виджеты и анимированные переходы.'],
  speedN: ['Measured with PresentMon on 23 October 2026: one 60-second round per app on one PC, 2560×1440, no frame cap. OBS 32.1.1 ran the same scene with browser overlays and plugins. Results depend on the PC, and with the graphics card fully loaded in a synthetic test OBS was 2–6 fps ahead.',
    'Замер PresentMon 23 октября 2026: по одному прогону в 60 секунд на одном ПК, 2560×1440, без ограничения кадров. В OBS 32.1.1 та же сцена собрана из браузерных оверлеев и плагинов. Результат зависит от компьютера; в синтетическом тесте с полностью загруженной видеокартой OBS был впереди на 2–6 кадров.'],
  netH: ['Wi-Fi hiccups do not ruin the picture', 'Скачки Wi-Fi не портят картинку'],
  netP: ['The autopilot tells a short stall from a truly slow line. In five minutes of one-second hiccups it never lowered the bitrate. The standard dynamic bitrate cut it 38 times.',
    'Автопилот отличает короткий провал от действительно слабой сети. За пять минут с секундными обрывами он ни разу не снизил битрейт. Обычный динамический битрейт снизил его 38 раз.'],
  netN: ['A sketch of the test, not a log: ours held 6000 kbps, the standard one fell as low as 1800 and averaged 3317.', 'Это схема теста, а не запись: наш держал 6000 кбит/с, обычный падал до 1800 и в среднем выдал 3317.'],
  netL: ['Bitrate over time: StreamARTJ stays level, the standard dynamic bitrate keeps dropping', 'Битрейт во времени: у StreamARTJ ровная линия, у обычного постоянные провалы'],
  moveH: ['Coming from OBS? Bring everything', 'Переезжаете с OBS? Берите всё'],
  moveP: ['StreamARTJ only reads your OBS folder and never changes it. A report shows what moves, what gets a built-in replacement and what cannot be carried over.',
    'StreamARTJ только читает папку OBS и ничего в ней не меняет. Отчёт покажет, что переедет, что заменится встроенным, а что перенести нельзя.'],
  getH: ['Go live with one app', 'Выходите в эфир с одной программой'],
  getP: ['One download instead of a dozen plugins. No watermark.', 'Одна установка вместо десятка плагинов. Без водяных знаков.'],
  dlSoon: ['The public alpha is coming soon', 'Публичная альфа скоро'], dl: ['Download for Windows', 'Скачать для Windows'],
  foot: ['Names, chat lines and donations on this page are samples, and the racing game was generated for it by a neural network. Twitch, YouTube, Kick, OBS and other names belong to their owners.', 'Имена, сообщения и донаты на странице — примеры, а гонку для неё сгенерировала нейросеть. Twitch, YouTube, Kick, OBS и другие названия принадлежат их владельцам.'],
};
// What can be sent: clip name, button.
const EVENTS = [['small', ['$5', '200 ₽']], ['alert', ['$50', '1500 ₽']], ['epic', ['$100', '5000 ₽']], ['sub', ['Subscription', 'Подписка']], ['raid', ['Raid', 'Рейд']], ['follow', ['New follower', 'Фолловер']]];
// Interface looks: picture, two swatches, name.
const SKINS = [['sincity', '#0d0d0d', '#e10600', ['Black and red', 'Чёрный и красный']], ['console', '#26272b', '#f0a033', ['Console', 'Пульт']], ['pro', '#1a1e28', '#4d7cfe', ['Studio Pro', 'Студия Pro']], ['creator', '#261f3a', '#8b5cf6', ['Creator', 'Креатор']], ['air', '#ffffff', '#0e9384', ['Air, light', 'Эфир, светлый']], ['light', '#ffffff', '#c80000', ['Paper and red', 'Белый и красный']]];
const FOLLOW = [['f_cyber', '#0b1a1f', '#00f0ff', ['Cyber', 'Кибер']], ['f_cozy', '#ffe3f0', '#ff7eb6', ['Cozy', 'Уют']], ['f_fantasy', '#1a150c', '#d4af37', ['Dark Fantasy', 'Тёмное фэнтези']]];
// Whole panels of the sound page: file, width, height, caption.
const SHOTS = [['page', 1320, 2717, ['The whole page, from the mixer to the limiter', 'Вся страница: от микшера до лимитера']], ['mixer', 508, 701, ['Mixer', 'Микшер']], ['voice', 508, 701, ['Microphone, auto setup and 12 voice profiles', 'Микрофон, автонастройка и 12 профилей']],
  ['eq', 1456, 488, ['Equaliser with a live spectrum', 'Эквалайзер с живым спектром']], ['comp', 1176, 469, ['Two compressors and a de-esser', 'Два компрессора и де-эссер']], ['out', 1176, 311, ['Exciter and limiter', 'Эксайтер и лимитер']]];
const TOOLS = [['Alert page', 'Страница алертов'], ['Chat bot', 'Чат-бот'], ['Background remover', 'Удаление фона'], ['Voice plugins', 'Плагины для голоса'], ['Widget service', 'Сервис виджетов'], ['Transition plugin', 'Плагин переходов'],
  ['Light app', 'Программа для ламп'], ['Soundboard', 'Саундпад'], ['Rank overlay', 'Оверлей рангов'], ['Caption tool', 'Субтитры'], ['Text to speech', 'Озвучка донатов'], ['Overlay shop', 'Магазин оверлеев']];
const PACKS = [
  ['neon', '#ff2bd6', ['Pure Neon', 'Чистый неон'], ['Glass tubes that light up letter by letter, flicker and spit sparks.', 'Стеклянные трубки зажигаются по буквам, мерцают и искрят.']],
  ['cyber', '#00f0ff', ['Cyber', 'Кибер'], ['A sci-fi HUD: grid to the horizon, glitch titles, running data.', 'HUD из фантастики: сетка до горизонта, глитч и бегущие данные.']],
  ['manga', '#ff3b30', ['Manga', 'Манга'], ['Screentones, speed lines and alerts that land like comic panels.', 'Скринтоны, спидлайны и алерты, которые влетают как кадры манги.']],
  ['forest', '#9ccc5a', ['Forest', 'Лес'], ['Light through the canopy, drifting fireflies and depth.', 'Лучи сквозь кроны, светлячки и глубина в несколько слоёв.']],
  ['y2k', '#c6ff00', ['Y2K', 'Y2K'], ['Chrome letters, sticker stars and tape running at full speed.', 'Хромированные буквы, звёзды-стикеры и бегущие ленты.']],
  ['glass', '#7b61ff', ['Glass', 'Стекло'], ['Frosted panels over slowly shifting light.', 'Матовые панели над переливающимся светом.']],
  ['fantasy', '#d4af37', ['Dark Fantasy', 'Тёмное фэнтези'], ['Embers, engraved gold and a turning sigil.', 'Тлеющие угли, гравированное золото и вращающийся сигил.']],
  ['esports', '#ff2b4a', ['Esports', 'Киберспорт'], ['A tournament broadcast with team stripes and a countdown board.', 'Турнирная трансляция: полосы команд и табло отсчёта.']],
  ['arcade', '#ffd400', ['Retro Arcade', 'Ретро-аркада'], ['A CRT, pixel type and “INSERT COIN”.', 'ЭЛТ-экран, пиксельный шрифт и «INSERT COIN».']],
  ['cozy', '#ff7eb6', ['Cozy', 'Уют'], ['Pastel lo-fi with petals, paper cards and washi tape.', 'Пастельный лоу-фай: лепестки, карточки и лента washi.']],
  ['vhs', '#ff2a2a', ['VHS Horror', 'Хоррор VHS'], ['Tape noise, lost tracking and a blinking REC.', 'Плёночный шум, срывы трекинга и мигающий REC.']],
  ['minimal', '#ff4d2e', ['Minimal', 'Минимализм'], ['Air, large calm type and a single accent.', 'Воздух, крупная спокойная типографика и один акцент.']],
];
const MODS = [
  ['gate', ['Expander', 'Экспандер'], ['Room noise between the words goes quiet.', 'Шум комнаты в паузах стихает.']],
  ['lev', ['Leveller', 'Выравниватель'], ['Quiet words come up, loud ones come down.', 'Тихие слова громче, громкие тише.']],
  ['comp', ['Compressor', 'Компрессор'], ['Peaks are pulled closer to the rest of the voice.', 'Пики подтягиваются к остальному голосу.']],
  ['lim', ['Limiter', 'Лимитер'], ['Nothing gets past the line, even a scream.', 'За черту не выходит ничего, даже крик.']],
];
const RAW = ['Raw microphone. Red bars are overload.', 'Микрофон без обработки. Красным отмечены перегрузки.'];
const LISTS = {
  looksList: [['Five colour schemes', 'Пять цветовых схем', 'Plus one built on any colour you pick', 'И ещё одна на любом цвете, который вы выберете'], ['Dark and light', 'Тёмный и светлый', 'Every scheme comes in both', 'Каждая схема есть в обоих видах'],
    ['Four control styles', 'Четыре стиля', 'Hardware faders, thin lines, dense or roomy', 'Железные фейдеры, тонкие линии, плотно или просторно'], ['Movable panels', 'Подвижные блоки', 'Drag them around and stretch them to fit your screen', 'Переставляйте и растягивайте под свой экран']],
  soundList: [['A parametric EQ with up to 16 bands and a live spectrum', 'Параметрический эквалайзер до 16 полос с живым спектром'], ['12 voice profiles: podcast, radio, headset, singing and more', '12 профилей голоса: подкаст, радио, гарнитура, пение и другие'],
    ['Separate level and mute for every game, chat or browser', 'Своя громкость и отключение для каждой игры, чата и браузера'], ['Music can play on stream and stay out of the recording', 'Музыка звучит в эфире, но не попадает в запись'], ['Drag modules to reorder them, live and without clicks', 'Модули меняются местами на лету, без щелчков']],
  camList: [['Auto framing', 'Автокадр', 'The camera follows you and zooms by itself', 'Камера следует за вами и сама меняет план'], ['21 colour looks', '21 цветовой профиль', 'Plus colour wheels, curves and a live histogram', 'А ещё цветовые круги, кривые и гистограмма'],
    ['19 lighting set-ups', '19 схем света', 'A room plan shows where to put each lamp', 'План комнаты подскажет, куда ставить лампы'], ['Six lamp families', 'Шесть семейств ламп', 'Elgato, Litra, WLED, Yeelight, Magic Home, Govee', 'Elgato, Litra, WLED, Yeelight, Magic Home, Govee']],
  spec: [['Windows 10 and 11, 64-bit', 'Windows 10 и 11, 64-бит'], ['A graphics card is recommended for the neural features', 'Для нейросетевых функций желательна видеокарта'], ['The interface is in Russian for now', 'Интерфейс пока на русском'], ['Updates itself', 'Обновляется сама']],
  plats: [['Chat from Twitch, YouTube, Kick and VK Video Live', 'Чаты Twitch, YouTube, Kick и VK Video Live'], ['Donations from DonationAlerts and DonatePay', 'Донаты DonationAlerts и DonatePay'], ['Music from Spotify, YouTube Music, Yandex Music', 'Музыка из Spotify, YouTube Music, Яндекс Музыки'], ['Go-live posts to Telegram and Discord', 'Анонсы в Telegram и Discord'], ['Title and category set everywhere at once', 'Название и категория меняются сразу везде']],
};
const STEPS = [[['Moves as it is', 'Переезжает как есть'], ['Scenes, sources, positions, crops, groups, filters, hotkeys, profile and stream key', 'Сцены, источники, позиции, кропы, группы, фильтры, горячие клавиши, профиль и ключ']],
  [['Becomes built in', 'Становится встроенным'], ['Browser alerts, chat and goals, background removal, microphone filters', 'Браузерные алерты, чат и сборы, удаление фона, фильтры микрофона']],
  [['Can be undone', 'Можно отменить'], ['A backup is made first, and one button brings it back', 'Сначала делается копия, и одна кнопка всё возвращает']]];
const BGS = [['none', ['None', 'Нет'], 'M12,2A10,10 0 1,0 12,22A10,10 0 1,0 12,2M12,4A8,8 0 0,1 18.3,16.9L7.1,5.7A8,8 0 0,1 12,4M5.7,7.1L16.9,18.3A8,8 0 0,1 5.7,7.1Z'], ['blur', ['Blur', 'Размытие'], 'M12,2C12,2 5,9.6 5,14A7,7 0 0,0 19,14C19,9.6 12,2 12,2M12,18A4,4 0 0,1 8,14H10A2,2 0 0,0 12,16V18Z'], ['flat', ['Colour', 'Цвет'], 'M12,3A9,9 0 1,0 12,21A9,9 0 1,0 12,3Z'], ['pic', ['Picture', 'Картинка'], 'M21,19V5C21,3.89 20.1,3 19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19M8.5,13.5L11,16.51L14.5,12L19,18H5L8.5,13.5Z'], ['cut', ['Remove', 'Убрать'], 'M3,3H9V9H3V3M9,9H15V15H9V9M15,3H21V9H15V3M3,15H9V21H3V15M15,15H21V21H15V15Z']];
const NAV = [['M5.5,4 H18.5 A2.5,2.5 0 0 1 21,6.5 V17.5 A2.5,2.5 0 0 1 18.5,20 H5.5 A2.5,2.5 0 0 1 3,17.5 V6.5 A2.5,2.5 0 0 1 5.5,4 Z M10,4 V20 M10,12 H21', ['Studio', 'Студия']], ['M5,4 H19 A2,2 0 0 1 21,6 V15 A2,2 0 0 1 19,17 H12 L7,21 V17 H5 A2,2 0 0 1 3,15 V6 A2,2 0 0 1 5,4 Z M7.5,9 H16.5 M7.5,12.5 H12.5', ['Chat', 'Чат']], ['M6,16.5 V11 A6,6 0 0 1 18,11 V16.5 L19.5,18 H4.5 Z M10,21 H14', ['Alerts', 'Алерты']], ['M4.5,12 H7.5 V20 H4.5 Z M10.5,4.5 H13.5 V20 H10.5 Z M16.5,9 H19.5 V20 H16.5 Z', ['Interactive', 'Интерактив']], ['M12,3 A7,7 0 1 1 12,17 A7,7 0 1 1 12,3 Z M12,7.5 A2.5,2.5 0 1 1 12,12.5 A2.5,2.5 0 1 1 12,7.5 Z M12,17 V20.5 M8,20.5 H16', ['Camera', 'Камера']], ['M9,17.5 H15 M10,21 H14 M12,3 A6,6 0 0 1 16.2,13.3 C15.4,14.1 15,14.9 15,16 V17.5 H9 V16 C9,14.9 8.6,14.1 7.8,13.3 A6,6 0 0 1 12,3 Z', ['Light', 'Свет']], ['M12,3 A3,3 0 0 1 15,6 V11 A3,3 0 0 1 9,11 V6 A3,3 0 0 1 12,3 Z M5.5,11 A6.5,6.5 0 0 0 18.5,11 M12,17.5 V21 M9,21 H15', ['Sound', 'Звук']], ['M12,3 A9,9 0 0 0 12,21 C13.1,21 13.8,20.2 13.8,19.3 C13.8,18.8 13.6,18.4 13.3,18.1 A1.7,1.7 0 0 1 14.4,15.3 H16 A5,5 0 0 0 21,10.3 C21,6.2 17,3 12,3 Z', ['Themes', 'Оформление']], ['M8.5,8.5 A5,5 0 0 0 8.5,15.5 M15.5,8.5 A5,5 0 0 1 15.5,15.5 M5.6,5.6 A9,9 0 0 0 5.6,18.4 M18.4,5.6 A9,9 0 0 1 18.4,18.4', ['Air', 'Эфир']]];
const LAMPUI = [['master', ['Master', 'Мастер'], ['all light', 'весь свет']], ['key', ['Left', 'Слева'], ['Key', 'Ключевой']], ['back', ['Right', 'Справа'], ['Back', 'Контровой']]];
const POWER = 'M12,3.5 V12 M7.2,6.5 A7.5,7.5 0 1 0 16.8,6.5';
// light scenes of the app: [name, key level, key colour, back level, back colour]
const LSCENES = [[['Work light', 'Рабочий свет'], .7, '#ffe6cd', .3, '#ff9ed2'], [['Just chatting', 'Чатимся'], .6, '#ffcf9c', .65, '#ff6a26'], [['Break', 'Перерыв'], 0, '#ffe6cd', .75, '#2447ff'], [['Pack colour', 'Цвет пака'], .45, '#7a5cff', .85, '#ff2bb0']];
const GAMES = [['fishing', ['Fishing', 'Рыбалка'], ['Viewers cast from the pier and compete for the catch of the day.', 'Зрители закидывают удочки с пирса и спорят за улов дня.']],
  ['pet', ['Chat pet', 'Питомец чата'], ['Hatches from an egg. The whole chat feeds it, plays with it and raises it.', 'Вылупляется из яйца. Чат кормит его, играет с ним и растит вместе.']], ['boss', ['Boss fight', 'Битва с боссом'], ['The whole chat hits one boss. It hits back.', 'Весь чат бьёт одного босса. Он отвечает.']],
  ['race', ['Race', 'Гонка'], ['Characters run laps around the edge of the screen.', 'Персонажи бегут круги по краю экрана.']], ['plinko', ['Plinko', 'Плинко'], ['Drop a ball for points and hope for ×10.', 'Шарик за баллы и надежда на ×10.']]];
const MORE = [['Wheel of fortune', 'Колесо фортуны'], ['Trivia', 'Викторина'], ['Bank heist', 'Ограбление банка'], ['Bets', 'Ставки на баллы'], ['Polls', 'Голосования'], ['Giveaways', 'Розыгрыши'], ['Auction', 'Аукцион'], ['Throwing things at you', 'Кидание предметов в стримера'], ['Points and rewards', 'Баллы и награды'], ['Viewers’ videos', 'Видео от зрителей'], ['250+ characters', '250+ персонажей']];
// Ready phrases as they ship in the app (VoicePhrases.cs): wake word, "make a clip", "spin the wheel".
const PHRASES = [['en', 'Studio, make a clip', 0], ['ru', 'Студия, крути колесо', 1], ['ja', 'スタジオ、クリップを作って', 0], ['es', 'Estudio, gira la ruleta', 1], ['de', 'Studio, mach einen Clip', 0], ['ko', '스튜디오, 돌림판 돌려 줘', 1], ['fr', 'Studio, fais un clip', 0], ['pt', 'Estúdio, gira a roleta', 1], ['zh', '工作室，制作剪辑', 0], ['it', 'Studio, gira la ruota', 1], ['uk', 'Студія, зроби кліп', 0], ['tr', 'Stüdyo, çarkı çevir', 1], ['pl', 'Studio, zrób klip', 0], ['ar', 'استوديو، أدر العجلة', 1]];
const DID = [['Clip saved', 'Клип сохранён'], ['The wheel is spinning', 'Колесо крутится']];
const CHAT = [['Twitch', '#9146ff', 'PixelFox', ['that intro is unreal', 'заставка просто огонь']], ['YouTube', '#ff0033', 'Marta', ['hello from Lisbon!', 'привет из Лиссабона!']], ['Kick', '#53fc18', 'dunk_lord', ['!fish', '!рыбалка']], ['VK', '#0077ff', 'Lena', ['which mic is that?', 'что за микрофон?']], ['Twitch', '#9146ff', 'NightOwl', ['boss again, please', 'давайте ещё раз босса']], ['YouTube', '#ff0033', 'KenjiPlays', ['the lights just changed colour!', 'свет сам поменял цвет!']],
  ['$', '#e10600', 'PixelFox', ['donated $50', 'донат 1 500 ₽']], ['Kick', '#53fc18', 'roo', ['lol the shuriken', 'ахах, сюрикен']], ['VK', '#0077ff', 'Tim', ['subscribed', 'подписка оформлена']], ['Twitch', '#9146ff', 'Kira', ['x10 on plinko!!', '×10 в плинко!!']]];
const RUNS = [['alone', ['Game alone', 'Только игра'], 461, 159], ['ours', ['With StreamARTJ', 'Со StreamARTJ'], 434, 152], ['obs', ['With OBS', 'С OBS'], 417, 129]];
const METRICS = [['Average fps', 'Средний FPS'], ['Slowest 1% of frames, fps', 'Самый медленный 1% кадров, FPS']];

const TRUST = [['Brings your OBS scenes over', 'Перенесёт сцены из OBS'], ['No watermark', 'Без водяных знаков'], ['No StreamARTJ account', 'Без регистрации у нас']];
// A whole stream in one film: where each scene begins, in seconds, and its name. The film is the same length in every design.
const CHAPTERS = [['starting', 0, ['Starting soon', 'Скоро начнём']], ['game', 4, ['Game and camera', 'Игра и камера']], ['talk', 8.2, ['Just chatting', 'Разговорная']], ['brb', 12.4, ['Break', 'Перерыв']], ['ending', 16, ['The end', 'Конец стрима']]], FILM = 19.4;
const PAGES = [['studio', ['Studio', 'Студия']], ['themes', ['Designs', 'Оформление']], ['audio', ['Sound', 'Звук']], ['alerts', ['Alerts', 'Алерты']], ['interactive', ['Interactive', 'Интерактив']], ['broadcast', ['Broadcast', 'Эфир']], ['integrations', ['Integrations', 'Интеграции']]];
const TRIES = [['chat', 'чат'], ['clip', 'клип'], ['music', 'музыка'], ['TikTok', 'TikTok'], ['light', 'свет'], ['subtitles', 'субтитры'], ['Stream Deck', 'Stream Deck']];
// Everything the app does, by area; checked against the source code. Each line: English, Russian. "~" splits off extra words for the search.
const EVERY = [
 [['Scenes and transitions', 'Сцены и переходы'], [
  ['Studio with a live preview, layers, crops, groups and snapping', 'Студия с живым превью, слоями, кропом, группами и прилипанием'],
  ['Scene changes where the camera and panels glide to their new places', 'Переход, при котором камера и панели сами плавно переезжают на новые места ~move transition'],
  ['Fade, slide, your own video or the design’s transition with sound', 'Затухание, сдвиг, своё видео или переход из набора со звуком ~stinger стингер'],
  ['Animations for any source: by hotkey, event, chat command or scene', 'Анимации любого источника: по клавише, событию, команде чата или сцене'],
  ['Shadows, frames and shader effects: VHS, glitch, CRT, chromatic', 'Тени, рамки и шейдеры: VHS, глитч, ЭЛТ, хроматика ~filter фильтр'],
  ['Scenes that switch by themselves: by window, voice, time or silence', 'Сцены переключаются сами: по окну, голосу, времени или бездействию ~automation автоматизация'],
  ['Hotkeys that work inside the game, push to talk and a cough button', 'Горячие клавиши работают в игре, есть рация и кнопка кашля ~mute push-to-talk']]],
 [['Designs and widgets', 'Оформление и виджеты'], [
  ['12 animated designs with palettes, and your own packs in one file', '12 анимированных наборов с палитрами и свои наборы одним файлом ~pack пак overlay оверлей'],
  ['On-screen chat dressed in your design', 'Чат на экране в стиле оформления'],
  ['Donation goals in 25 looks', 'Сборы и цели в 25 видах ~goal донат'],
  ['19 info blocks: schedule, rules, top donors, latest events', '19 инфоблоков: расписание, правила, топ донатеров, последние события'],
  ['Countdown, stopwatch and a marathon timer that donations extend', 'Обратный отсчёт, секундомер и марафон, который продлевают донаты ~timer таймер'],
  ['Now playing from Spotify, YouTube Music, Yandex Music and any Windows player', 'Сейчас играет: Spotify, YouTube Music, Яндекс Музыка и любой плеер Windows ~music музыка'],
  ['Sound visualiser, counters and a wall of chat emotes', 'Визуализатор звука, счётчики и стена эмоутов из чата'],
  ['Keyboard, mouse and gamepad on screen', 'Клавиатура, мышь и геймпад на экране ~input overlay'],
  ['A talking avatar instead of a camera', 'Говорящий аватар вместо камеры ~pngtuber vtuber втубер']]],
 [['Alerts and donations', 'Алерты и донаты'], [
  ['Alerts for eight kinds of event, with bigger shows for bigger sums', 'Алерты на восемь видов событий, для крупных сумм отдельное шоу'],
  ['Your own alert editor with layers and keyframes', 'Свой редактор алертов со слоями и ключевыми кадрами'],
  ['A two-way bridge to After Effects', 'Мост с After Effects в обе стороны'],
  ['Donations read aloud: 10 neural voices, 31 languages, on your PC', 'Озвучка донатов: 10 нейроголосов, 31 язык, прямо на вашем ПК ~tts text to speech'],
  ['Voice donations recorded by viewers', 'Голосовые донаты, записанные зрителями'],
  ['One queue, so alerts never pile on top of each other', 'Одна очередь: алерты не накладываются друг на друга'],
  ['Lamps, sounds and chat react to the same event', 'На событие отвечают и лампы, и звук, и чат ~light свет']]],
 [['Sound', 'Звук'], [
  ['Microphone auto setup in 12 seconds and 12 voice profiles', 'Автонастройка микрофона за 12 секунд и 12 профилей голоса ~mic'],
  ['Noise removal: RNNoise or NVIDIA', 'Шумоподавление RNNoise или NVIDIA ~noise шум'],
  ['EQ, compressors, de-esser, exciter and limiter in a live rack', 'Эквалайзер, компрессоры, де-эссер, эксайтер и лимитер в живом рэке'],
  ['Separate volume for each program', 'Отдельная громкость для каждой программы'],
  ['Music stays out of recordings and Twitch VODs', 'Музыка не попадает в запись и в записи Twitch ~copyright авторские права vod'],
  ['Soundboard for you and for chat points', 'Саундпад для вас и для зрителей за баллы'],
  ['Hear your processed voice off air before the stream', 'Послушать свой голос с обработкой до эфира']]],
 [['Camera', 'Камера'], [
  ['Background removal, blur or swap, no green screen', 'Удаление, размытие или замена фона без хромакея ~green screen'],
  ['Auto framing that follows you', 'Автокадр, который следует за вами'],
  ['Auto light, 21 looks, colour wheels and curves', 'Автосвет, 21 цветовой профиль, круги и кривые ~lut'],
  ['Face light, as if you had one more lamp', 'Подсветка лица, будто стоит ещё одна лампа'],
  ['Camera profiles for day, night and different rooms', 'Профили камеры для дня, ночи и разных комнат']]],
 [['Light', 'Свет'], [
  ['A light desk for Elgato, Litra, WLED, Yeelight, Magic Home and Govee', 'Пульт для Elgato, Litra, WLED, Yeelight, Magic Home и Govee ~lamp лампы'],
  ['19 lighting set-ups with a plan of the room', '19 схем света с планом комнаты'],
  ['Autopilot that sets the lamps by looking at the camera picture', 'Автопилот, который настраивает лампы по картинке с камеры'],
  ['Light scenes that change together with stream scenes', 'Сцены света, которые меняются вместе со сценами стрима'],
  ['Reactions to donations with safe flash limits', 'Реакции на донаты с безопасной частотой вспышек']]],
 [['Chat and moderation', 'Чат и модерация'], [
  ['Twitch, YouTube, Kick and VK Video Live in one feed', 'Twitch, YouTube, Kick и VK Video Live в одной ленте'],
  ['One reply goes to every chat you are signed in to', 'Один ответ уходит во все чаты, где вы вошли'],
  ['7TV, BTTV and FFZ emotes', 'Эмоуты 7TV, BTTV и FFZ'],
  ['Built-in bot: commands, timed messages, counters and variables', 'Встроенный бот: команды, сообщения по таймеру, счётчики и переменные ~bot'],
  ['Spam filters and viewer cards with their history', 'Фильтры спама и карточки зрителей с историей ~moderation'],
  ['Statistics of this and past streams, kept on your PC', 'Статистика текущего и прошлых стримов хранится на вашем ПК']]],
 [['Games with viewers', 'Игры со зрителями'], [
  ['250+ characters that viewers bring onto the screen', '250+ персонажей, которыми зрители выходят на экран ~avatar аватары'],
  ['Fishing from a pier with a catch of the day', 'Рыбалка с пирса и улов дня'],
  ['A shared chat pet that hatches, eats, plays and grows up', 'Общий питомец чата: вылупляется, ест, играет и взрослеет'],
  ['A boss, races, plinko, trivia and a bank heist', 'Босс, гонки, плинко, викторина и ограбление банка'],
  ['Wheel of fortune, giveaways and an auction', 'Колесо фортуны, розыгрыши и аукцион'],
  ['Polls and bets across all platforms at once', 'Голосования и ставки сразу на всех площадках'],
  ['Viewer points and a reward shop on any platform', 'Баллы зрителей и магазин наград на любой площадке'],
  ['Viewers’ videos with approval, pause and skip', 'Видео от зрителей с одобрением, паузой и пропуском ~media request медиа'],
  ['Viewers press keys in your game for points', 'Зрители за баллы нажимают клавиши в вашей игре'],
  ['Throwing things at the streamer', 'Кидание предметов в стримера']]],
 [['Broadcast', 'Эфир'], [
  ['Twitch, YouTube, Kick, VK Video Live or your own RTMP server', 'Twitch, YouTube, Kick, VK Video Live или свой RTMP-сервер'],
  ['A second, vertical stream at the same time for TikTok or Shorts', 'Одновременный вертикальный эфир для TikTok или Shorts ~vertical'],
  ['H.264, HEVC and AV1, Twitch Enhanced Broadcasting', 'H.264, HEVC и AV1, Twitch Enhanced Broadcasting ~codec кодек nvenc'],
  ['Bitrate autopilot and a channel test before you go live', 'Автопилот битрейта и проверка канала перед эфиром ~internet интернет'],
  ['Plain-words verdict on the health of the stream', 'Состояние эфира простыми словами'],
  ['Title and category everywhere at once, posts to Telegram and Discord', 'Название и категория сразу везде, анонсы в Telegram и Discord']]],
 [['Recording and moments', 'Запись и моменты'], [
  ['Recording next to the stream, with its own quality', 'Запись вместе с эфиром и со своим качеством'],
  ['Instant slow-motion replay on stream', 'Замедленный повтор момента прямо в эфире ~replay'],
  ['Twitch clips by key, voice or chat', 'Клипы Twitch по клавише, голосом или из чата ~clip'],
  ['Chapters in recordings and ready timestamps for YouTube', 'Главы в записи и готовые таймкоды для YouTube'],
  ['A vertical recording for short videos', 'Вертикальная запись для коротких видео ~shorts tiktok']]],
 [['Control without the mouse', 'Управление без мыши'], [
  ['Voice commands in 14 languages, offline', 'Голосовые команды на 14 языках без интернета'],
  ['Stream Deck, Touch Portal, Streamer.bot, Mix It Up and SAMMI', 'Stream Deck, Touch Portal, Streamer.bot, Mix It Up и SAMMI ~remote пульт websocket'],
  ['Live subtitles made on your PC, translated into 10 languages', 'Живые субтитры на вашем ПК с переводом на 10 языков ~captions subtitles'],
  ['Ready reactions: if this happens, do that', 'Готовые реакции: если случилось это, сделай то ~automation']]],
 [['Sponsors and game stats', 'Спонсоры и статистика игр'], [
  ['Ad formats that take the brand’s colours', 'Рекламные форматы в цветах бренда ~sponsor реклама'],
  ['Paste the brief: dates, link and promo code are filled in', 'Вставьте письмо рекламодателя: сроки, ссылка и промокод заполнятся'],
  ['Schedule, a promo code command and a report with stills', 'Расписание, команда с промокодом и отчёт с кадрами'],
  ['Wins, losses and rank: Overwatch 2 by itself, Apex Legends ranks', 'Победы, поражения и ранг: Overwatch 2 сам, ранги Apex Legends ~rank ранг']]],
 [['Peace of mind', 'Надёжность'], [
  ['The stream goes on even if the app window freezes', 'Эфир идёт дальше, даже если окно программы зависло ~crash'],
  ['OBS import with a report, a backup and undo', 'Импорт из OBS с отчётом, копией и отменой'],
  ['The stream key is encrypted by Windows and stays on your PC', 'Ключ трансляции зашифрован средствами Windows и не покидает ПК ~security'],
  ['Signed updates that install themselves', 'Подписанные обновления, которые ставятся сами']]],
];
const QA = [
 [['How much does it cost?', 'Сколько это стоит?'], ['The terms are not final yet. We will publish them before the public release, so you know them before you download.', 'Условия ещё не окончательные. Мы опубликуем их до публичного выхода, и вы узнаете их раньше, чем скачаете программу.']],
 [['I have set up OBS for years. Will I lose it?', 'Я годами настраивал OBS. Всё пропадёт?'], ['No. StreamARTJ only reads the OBS folder. Your scenes, filters and hotkeys are copied, OBS keeps working as before, and the import can be undone.', 'Нет. StreamARTJ только читает папку OBS. Сцены, фильтры и горячие клавиши копируются, сам OBS работает как раньше, а импорт можно отменить.']],
 [['Will my game lag?', 'Игра не начнёт тормозить?'], ['In our Overwatch 2 test the game kept 434 fps out of 461, and the same scene in OBS left 417. Overlays are drawn by the engine, not by a set of browser pages. Your numbers will depend on your PC.', 'В нашем тесте Overwatch 2 осталось 434 кадра из 461, а с такой же сценой в OBS — 417. Оверлеи рисует движок, а не набор браузерных страниц. Ваши цифры зависят от компьютера.']],
 [['What if the app freezes on air?', 'А если программа зависнет в эфире?'], ['The engine runs as a separate process. If the window freezes or crashes, the stream goes on, and the window reconnects when you open it.', 'Движок работает отдельным процессом. Если окно зависнет или упадёт, эфир продолжится, а окно подключится к нему снова.']],
 [['Do I need an account?', 'Нужна регистрация?'], ['Not with us. You sign in to Twitch, YouTube and other platforms only for what needs it, such as writing in chat.', 'У нас — нет. Войти в Twitch, YouTube и другие площадки нужно только там, где без этого никак, например чтобы писать в чат.']],
 [['Where does my data go?', 'Куда уходят мои данные?'], ['Settings, statistics and keys stay on your computer. Voice commands, subtitles and donation voices also work on it.', 'Настройки, статистика и ключи остаются на вашем компьютере. Голосовые команды, субтитры и озвучка донатов тоже работают на нём.']],
 [['What is not there yet?', 'Чего пока нет?'], ['The interface is only in Russian for now, and there is no macOS or Linux version. VST3 plugins and NDI are not supported.', 'Интерфейс пока только на русском, версий для macOS и Linux нет. Плагины VST3 и NDI не поддерживаются.']],
];
const FOUR = [[['Bring OBS or start fresh', 'Перенесите OBS или начните с нуля'], ['Scenes and the stream key come along', 'Сцены и ключ трансляции переедут сами']],
 [['Choose a design', 'Выберите оформление'], ['One click makes the scenes, frame and alerts', 'Сцены, рамка и алерты появятся в один клик']],
 [['Be quiet, then talk', 'Помолчите и поговорите'], ['12 seconds, and the microphone is set up', '12 секунд, и микрофон настроен']],
 [['Go live', 'Выходите в эфир'], ['The channel is tested before you start', 'Связь программа проверит заранее']]];
