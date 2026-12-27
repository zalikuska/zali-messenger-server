// Английская версия сайта. Ключ перевода — русский текст из разметки: страница
// написана по-русски, а здесь для каждого куска текста лежит пара. Нет перевода —
// останется русский (проверка полноты — scripts/i18n_doctor).
//
// Язык: ?lang=ru|en, иначе выбор человека (тот же ключ, что у веб-клиента в /web/,
// поэтому он переезжает в приложение), иначе язык браузера.
(() => {
  "use strict";

  const EN = {
    // ── Общее и шапка ──
    "Zali — переписки, сообщества и звонки в одном приложении. Личные сообщения шифруются на устройствах, для регистрации нужны только ник и пароль. macOS, Windows, Android и браузер.":
      "Zali: chats, communities and calls in one app. Direct messages are encrypted on your devices, and all you need to sign up is a username and a password. macOS, Windows, Android and the browser.",
    "Переписки, сообщества и звонки в одном приложении. Скачать или открыть в браузере.":
      "Chats, communities and calls in one app. Download it or open it in your browser.",
    "Zali — наверх": "Zali, back to top",
    "Разделы": "Sections",
    "Возможности": "Features",
    "Приватность": "Privacy",
    "Скачать": "Download",
    "Вопросы": "FAQ",
    "Открыть в браузере": "Open in browser",

    // ── Первый экран ──
    "актуальная версия": "latest version",
    "Переписки, сообщества и звонки в одном приложении": "Chats, communities and calls in one app",
    "Личные сообщения шифруются на ваших устройствах. Для регистрации нужны только": "Direct messages are encrypted on your devices. All you need to sign up is a",
    "ник и пароль": "username and a password",
    "— без номера телефона и почты. Работает на Mac, Windows, Android и в браузере.": "— no phone number or email. Works on Mac, Windows, Android and in the browser.",
    "Скачать Zali": "Download Zali",
    "Другие платформы:": "Other platforms:",
    "iPhone и iPad": "iPhone and iPad",

    // ── Макет окна приложения ──
    "К": "T",
    "А": "A",
    "И": "I",
    "Д": "D",
    "М": "M",
    "Е": "E",
    "Поиск": "Search",
    "Андрей": "Andrey",
    "Вы: Договорились": "You: Deal",
    "Игорь": "Igor",
    "Играет в Factorio": "Playing Factorio",
    "Команда": "Team",
    "Максим: билд 0.4 залит": "Maxim: build 0.4 is up",
    "Даниил": "Daniil",
    "Фото": "Photo",
    "Марьяна": "Maryana",
    "Стикер": "Sticker",
    "Матвей": "Matvey",
    "Голосовое · 0:24": "Voice message · 0:24",
    "Сквозное шифрование": "End-to-end encrypted",
    "Сегодня": "Today",
    "Созвонимся вечером? Покажу новый макет": "Call tonight? I'll show you the new mockup",
    "Давай в 8, кину ссылку в канал": "Let's do 8, I'll drop the link in the channel",
    "Только включи демонстрацию экрана, у меня второй монитор": "Just turn on screen sharing, I have a second monitor",
    "Договорились": "Deal",
    "Договорились. И общий браузер запустим": "Deal. We'll start a shared browser too",
    "Отлично, Максим тоже подключится": "Great, Maxim will join too",
    "Сообщение": "Message",
    "Голосовой · Команда": "Voice · Team",
    "играет в Factorio": "is playing Factorio",
    "Вы: {0}": "You: {0}",

    // ── Возможности: переписки ──
    "Что есть в Zali": "What's in Zali",
    "Интерфейс один на всех устройствах: всё ниже работает и в приложениях, и в браузере.":
      "One interface on every device: everything below works both in the apps and in the browser.",
    "Личные переписки": "Direct messages",
    "Один на один, со сквозным шифрованием: сообщения и вложения расшифровываются только на устройствах участников.":
      "One-on-one, end-to-end encrypted: messages and attachments are decrypted only on the participants' devices.",
    "Ответы и пересылка.": "Replies and forwarding.",
    "Цитата конкретного сообщения, пересылка в другой чат.": "Quote a specific message or forward it to another chat.",
    "Правка и удаление.": "Editing and deleting.",
    "Исправленное сообщение помечается «изменено» у обоих.": "An edited message is marked “edited” for both of you.",
    "Реакции, стикеры и GIF.": "Reactions, stickers and GIFs.",
    "Анимированные стикеры и поиск GIF прямо из поля ввода.": "Animated stickers and GIF search right from the message box.",
    "Фото, видео и файлы.": "Photos, videos and files.",
    "Вложения шифруются так же, как текст.": "Attachments are encrypted the same way as text.",
    "Несколько устройств.": "Multiple devices.",
    "Новое устройство получает ключи после одобрения с того, где вы уже вошли.":
      "A new device gets the keys once you approve it from one you're already signed in on.",
    "в сети": "online",
    "главная_v3.png": "home_v3.png",
    "2,1 МБ": "2.1 MB",
    "Фото · главная_v3.png": "Photo · home_v3.png",
    "Отлично. Кнопку бы крупнее": "Great. Could the button be bigger?",
    "изменено": "edited",
    "бриф_финал.pdf": "brief_final.pdf",
    "480 КБ · PDF": "480 KB · PDF",
    "Ответить": "Reply",
    "Изменить": "Edit",
    "Переслать": "Forward",
    "Удалить": "Delete",
    "Ответ": "Replying to",
    "Андрею": "Andrey",

    // ── Возможности: серверы ──
    "Серверы сообществ": "Community servers",
    "Для друзей, команды или клуба. Участники приходят по ссылке-приглашению.":
      "For friends, a team or a club. People join with an invite link.",
    "Текстовые и голосовые каналы.": "Text and voice channels.",
    "Каналы под каждую тему; в голосовой заходят одним нажатием.": "A channel for every topic; join voice with one tap.",
    "Роли и права.": "Roles and permissions.",
    "Кто управляет каналами, кто модерирует, кто может писать.": "Who manages channels, who moderates and who can post.",
    "Правила и жалобы.": "Rules and reports.",
    "Правила при вступлении, жалоба на сообщение уходит модераторам.": "Rules on joining; reports on messages go to moderators.",
    "Казна сервера.": "Server treasury.",
    "Счёт в ZaliCoin для розыгрышей и подарков участникам.": "A ZaliCoin account for giveaways and gifts to members.",
    "Текстовые": "Text",
    "общий": "general",
    "анонсы": "announcements",
    "дизайн": "design",
    "Голосовые": "Voice",
    "Планёрка": "Stand-up",
    "Максим": "Maxim",
    "Алиса": "Alisa",
    "· 4 участника": "· 4 members",
    "Админ": "Admin",
    "Билд 0.4 залит, можно тестировать": "Build 0.4 is up, ready to test",
    "Я в «Планёрке», показываю экран — подключайтесь": "I'm in Stand-up sharing my screen, hop in",
    "Уже тут, вижу экран": "Already here, I can see the screen",
    "Подключаюсь, дайте минуту": "Joining, give me a minute",
    "Позову Мишу:": "I'll get Misha in:",
    "Приглашение на сервер": "Server invite",
    "Вступить": "Join",

    // ── Возможности: звонки и прочее ──
    "Звонки": "Calls",
    "В личке и в голосовых каналах серверов. Камера, экран и совместная работа — в одном окне звонка.":
      "In direct messages and in server voice channels. Camera, screen and working together, all in one call window.",
    "Голос и камера.": "Voice and camera.",
    "На macOS и Windows звук захватывает само приложение, поэтому система не приглушает собеседников.":
      "On macOS and Windows the app captures audio itself, so the system doesn't turn the others down.",
    "Демонстрация экрана.": "Screen sharing.",
    "Окно или весь экран.": "A window or the whole screen.",
    "Удалённое управление.": "Remote control.",
    "Участник может попросить управлять показанным экраном. Доступ выдаёт и забирает тот, кто показывает.":
      "Someone can ask to control the shared screen. The person sharing grants and revokes access.",
    "Общий браузер.": "Shared browser.",
    "Отдельный браузер, которым управляют все участники звонка, у каждого свой курсор. Изолирован от мессенджера и вашей системы.":
      "A separate browser that everyone in the call controls, each with their own cursor. Isolated from the messenger and your system.",
    "Общий браузер · билеты на август": "Shared browser · August tickets",
    "Запустил Максим": "Started by Maxim",
    "Планёрка · Команда": "Stand-up · Team",
    "«Играет в …»": "“Playing …”",
    "Статус с названием игры. Пока вы играете, уведомления приходят тихо.":
      "A status with the game's name. While you play, notifications arrive quietly.",
    "Аддоны": "Add-ons",
    "Расширения в песочнице. Каждое показывает, какие разрешения просит.":
      "Sandboxed extensions. Each one shows the permissions it asks for.",
    "Переводы между пользователями и подарочные карточки.": "Transfers between users and gift cards.",
    "Оформление": "Appearance",
    "10 цветовых схем; светлая, тёмная тема или как в системе.": "10 color schemes; light, dark or match your system.",
    "Автообновления": "Automatic updates",
    "На macOS, Windows и Android. Каналы: release, beta или alpha.": "On macOS, Windows and Android. Channels: release, beta or alpha.",
    "Свой сервер": "Self-hosting",
    "Код открыт, сервер на Rust запускается в Docker.": "The code is open, and the Rust server runs in Docker.",

    // ── Приватность ──
    "Что шифруется и кто что видит": "What's encrypted and who sees what",
    "По каждому виду данных — без общих слов.": "Every kind of data, without vague wording.",
    "Как личное сообщение проходит от отправителя к получателю": "How a direct message travels from sender to recipient",
    "Устройство отправителя": "Sender's device",
    "Увидимся в 8?": "See you at 8?",
    "Ключ переписки": "Chat key",
    "Шифрует сообщение на устройстве · AES-256-GCM": "Encrypts the message on the device · AES-256-GCM",
    "шифротекст": "ciphertext",
    "Сервер": "Server",
    "Передаёт и хранит": "Relays and stores",
    "Ключа нет": "No key",
    "Видит только шифротекст и служебные данные": "Sees only ciphertext and metadata",
    "Евгений": "Evgeny",
    "Устройство получателя": "Recipient's device",
    "Расшифровывает тем же ключом": "Decrypts with the same key",
    "Ключ есть только у участников переписки": "Only the people in the chat have the key",
    "Он хранится на их устройствах, серверу он неизвестен. Новое устройство получает ключ после того, как вы одобрите его с уже вошедшего.":
      "It's stored on their devices and the server doesn't know it. A new device gets the key once you approve it from one that's already signed in.",
    "Схема для личных сообщений. Каналы серверов защищены при передаче, но не сквозным шифрованием — см. таблицу ниже.":
      "This diagram covers direct messages. Server channels are protected in transit but not end-to-end encrypted; see the table below.",
    "Данные": "Data",
    "Как защищены": "How it's protected",
    "Кто может прочитать": "Who can read it",
    "Личные сообщения и вложения": "Direct messages and attachments",
    "Сквозное": "End-to-end",
    "Шифруются на устройстве отправителя (AES-256-GCM), сервер хранит только шифротекст.":
      "Encrypted on the sender's device (AES-256-GCM); the server stores only ciphertext.",
    "Только участники": "Only the people",
    "переписки.": "in the chat.",
    "Каналы серверов": "Server channels",
    "Не сквозное": "Not end-to-end",
    "Защищены при передаче, но ключ канала может получить и сервер.": "Protected in transit, but the server can also obtain the channel key.",
    "Участники сервера и, технически, сервер.": "Server members and, technically, the server.",
    "Шифруются при передаче (WebRTC, DTLS-SRTP). Видео в групповых звонках идёт через сервер.":
      "Encrypted in transit (WebRTC, DTLS-SRTP). Video in group calls goes through the server.",
    "Участники звонка.": "People in the call.",
    "Служебные данные": "Metadata",
    "Ник, с кем вы переписываетесь, на каких серверах состоите, время сообщений — без этого сервер не доставит сообщение.":
      "Your username, who you message, which servers you're in and message times: the server can't deliver messages without them.",
    "Сервер.": "The server.",
    "Ключи на новом устройстве": "Keys on a new device",
    "Передаются только после того, как вы одобрите устройство с уже вошедшего.":
      "Sent only after you approve the device from one that's already signed in.",
    "Ваши устройства.": "Your devices.",
    "История переписки": "Chat history",
    "Каждая отправка, правка и удаление записываются в цепочку SHA-256 — тихо удалить или переставить сообщение нельзя.":
      "Every send, edit and deletion is recorded in a SHA-256 chain, so a message can't be silently removed or reordered.",
    "Участники могут проверить цепочку.": "Participants can verify the chain.",
    "Обновления": "Updates",
    "Каждый релиз подписан ключом разработчиков (ES256). Обновление без подписи приложение не устанавливает.":
      "Every release is signed with the developers' key (ES256). The app won't install an unsigned update.",
    "Исходный код клиента и сервера открыт:": "The client and server source code is open:",

    // ── Скачать ──
    "Установка и требования": "Installation and requirements",
    "Аккаунт один на все устройства. Номер версии и ссылку на файл страница получает с сервера обновлений.":
      "One account for all your devices. The page gets the version number and file link from the update server.",
    "Ваша система": "Your system",
    "Приложение для Mac": "App for Mac",
    "Система": "System",
    "macOS 13 Ventura и новее": "macOS 13 Ventura or later",
    "Файл": "File",
    "Архив .zip — распакуйте и перенесите Zali в «Программы»": "A .zip archive: unpack it and move Zali to Applications",
    "Первый запуск": "First launch",
    "Если macOS скажет, что не может проверить разработчика: правый клик по Zali → «Открыть»":
      "If macOS says it can't verify the developer: right-click Zali → Open",
    "Скачать для macOS": "Download for macOS",
    "Приложение для ПК": "App for PC",
    "Windows 10 или 11, 64-бит": "Windows 10 or 11, 64-bit",
    "Нужно": "Requires",
    "Microsoft Edge WebView2 — в Windows 11 уже есть; если нет, установщик предложит скачать":
      "Microsoft Edge WebView2: included in Windows 11; if it's missing, the installer offers to download it",
    "Если SmartScreen остановит установщик: «Подробнее» → «Выполнить в любом случае»":
      "If SmartScreen stops the installer: More info → Run anyway",
    "Скачать для Windows": "Download for Windows",
    "Приложение для телефона": "App for phones",
    "Android 8.0 и новее": "Android 8.0 or later",
    "APK — при установке разрешите браузеру устанавливать приложения": "APK: when installing, allow your browser to install apps",
    "Плюсы": "Extras",
    "Push-уведомления и звонки в фоне": "Push notifications and background calls",
    "Скачать для Android": "Download for Android",
    "Браузер": "Browser",
    "Любая, со свежим Chrome, Edge, Safari или Firefox": "Any, with a recent Chrome, Edge, Safari or Firefox",
    "Откройте в Safari → «Поделиться» → «На экран Домой» — Zali запустится как приложение":
      "Open in Safari → Share → Add to Home Screen, and Zali launches like an app",
    "Отличия": "Differences",
    "Без установки и обновлений — всегда последняя версия": "Nothing to install or update: always the latest version",
    "Что нового": "What's new",

    // ── Как начать и вопросы ──
    "Как начать": "Getting started",
    "Три шага до первого сообщения": "Three steps to your first message",
    "Установите или откройте": "Install or open",
    "Скачайте приложение для своей системы или откройте": "Download the app for your system or open the",
    "веб-версию": "web version",
    "Придумайте ник и пароль": "Pick a username and password",
    "Ник — от 3 до 32 символов: латиница, цифры,": "A username is 3–32 characters: Latin letters, digits,",
    "и": "and",
    ". Телефон и почта не нужны.": ". No phone or email needed.",
    "Найдите своих": "Find your people",
    "Начните переписку по нику друга или вступите на сервер по ссылке-приглашению.":
      "Start a chat with a friend's username or join a server with an invite link.",
    "Частые вопросы": "Frequently asked questions",
    "Нужен ли номер телефона или почта?": "Do I need a phone number or email?",
    "Нет. Аккаунт — это ник и пароль. Поэтому пароль стоит сохранить: без почты восстановить его по ссылке не получится.":
      "No. An account is a username and a password. So keep your password safe: without an email there's no way to recover it.",
    "Чем приложение отличается от веб-версии?": "How is the app different from the web version?",
    "Возможности одинаковые. Приложения добавляют системные уведомления и автообновления, на macOS и Windows — захват звука и экрана самим приложением, на Android — push-уведомления и звонки в фоне.":
      "The features are the same. The apps add system notifications and automatic updates; on macOS and Windows they capture audio and screen themselves, and on Android they add push notifications and background calls.",
    "Можно ли пользоваться на нескольких устройствах?": "Can I use it on several devices?",
    "Да. Войдите на новом устройстве и одобрите его с того, где вы уже вошли, — ключи личных переписок перейдут на новое устройство.":
      "Yes. Sign in on the new device and approve it from one you're already signed in on: the keys to your direct chats move over.",
    "Сменил устройство и не вижу старые сообщения. Что делать?": "I switched devices and can't see old messages. What do I do?",
    "Если старого устройства под рукой нет, откройте меню собеседника и выберите «Восстановить переписку». Как только он появится в сети, его приложение само пришлёт ключи этой переписки.":
      "If you don't have the old device, open the menu for the person you were chatting with and choose “Restore chat”. As soon as they're online, their app sends the keys for that chat on its own.",
    "Видит ли сервер мои сообщения?": "Can the server see my messages?",
    "Личные — нет: сервер хранит их в зашифрованном виде. Каналы серверов шифруются не сквозь, и сервер технически может их прочитать. Подробно — в разделе":
      "Direct messages, no: the server stores them encrypted. Server channels aren't end-to-end encrypted, so the server can technically read them. Details under",
    "«Приватность»": "“Privacy”",
    "Можно ли поднять свой сервер?": "Can I run my own server?",
    "Да. Сервер написан на Rust и запускается через Docker Compose; инструкция —":
      "Yes. The server is written in Rust and runs with Docker Compose; see",
    "в": "in the",
    "репозитории": "repository",
    "macOS, Windows, Android и браузер": "macOS, Windows, Android and the browser",
    "Ссылки": "Links",
    "Веб-версия": "Web version",
    "Исходный код": "Source code",
    "Условия": "Terms",
    "Конфиденциальность": "Privacy policy",

    // ── Строки из скрипта страницы ──
    "macOS 13 и новее": "macOS 13 or later",
    "Windows 10 и 11, 64-бит": "Windows 10 and 11, 64-bit",
    "Скачать для {0}": "Download for {0}",
    "Открыть Zali": "Open Zali",
    "Веб-версия · можно «На экран Домой»": "Web version · can be added to your Home Screen",
    "Веб-версия в браузере": "Web version in your browser",
    "Версия {0}": "Version {0}",
    "установщик .exe": ".exe installer",
    "Что нового в этой версии": "What's new in this version",
    "Что нового в {0}": "What's new in {0}",

    // ── Кнопка «Войти через Zali» (signin-button/) ──
    "Кнопка «Войти через Zali»": "The “Sign in with Zali” button",
    "Для сайтов и приложений, которые подключили вход через Zali (OAuth 2.0 / OpenID Connect).":
      "For websites and apps that offer sign-in with Zali (OAuth 2.0 / OpenID Connect).",
    "Пример экрана входа": "Sample sign-in screen",
    "Кофейня «Бобы»": "Beans Coffee",
    "Вход": "Sign in",
    "Чтобы копить баллы за кофе": "To collect points for your coffee",
    "Войти через Zali": "Sign in with Zali",
    "или": "or",
    "Почта": "Email",
    "Получить код": "Get a code",
    "На светлом фоне": "On a light background",
    "Тёмная — основной вариант, светлая — рядом с кнопками других провайдеров":
      "Dark is the default; light goes next to other providers' buttons",
    "На тёмном фоне": "On a dark background",
    "Лаймовая — когда вход через Zali — главное действие экрана": "Lime is for when signing in with Zali is the screen's main action",
    "Как вставить": "How to add it",
    "Кнопка — обычная ссылка на": "The button is an ordinary link to",
    "; параметры (": "; an OpenID Connect library usually fills in the parameters (",
    ", PKCE) обычно подставляет библиотека OpenID Connect. Подробности — docs/OAUTH.md.": ", PKCE). See docs/OAUTH.md for details.",
    "варианты:": "variants:",
    "размеры:": "sizes:",
    "только знак:": "mark only:",
    "во всю ширину:": "full width:",
  };

  const KEY = "zali_lang_v1";
  const CYRILLIC = /[А-Яа-яЁё]/;
  const normalize = (s) => s.replace(/\s+/g, " ").trim();

  const read = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
  const asked = new URLSearchParams(location.search).get("lang");
  const chosen = asked === "ru" || asked === "en" ? asked : read();
  const system = /^(ru|be|kk|ky|tg|uz)(-|_|$)/i.test(navigator.languages?.[0] || navigator.language || "ru") ? "ru" : "en";
  const lang = chosen === "ru" || chosen === "en" ? chosen : system;

  const t = (key, ...args) => {
    const template = lang === "en" && Object.hasOwn(EN, key) ? EN[key] : key;
    return template.replace(/\{(\d+)\}/g, (_, i) => String(args[Number(i)] ?? ""));
  };

  function translate(text) {
    const core = normalize(text);
    if (!Object.hasOwn(EN, core)) return text;
    return text.match(/^\s*/)[0] + EN[core] + text.match(/\s*$/)[0];
  }

  function apply() {
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const tag = node.parentElement?.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "PRE" || !CYRILLIC.test(node.nodeValue)) continue;
      node.nodeValue = translate(node.nodeValue);
    }
    for (const el of document.querySelectorAll("[content], [aria-label], [placeholder], [title], [alt]")) {
      for (const name of ["content", "aria-label", "placeholder", "title", "alt"]) {
        const value = el.getAttribute(name);
        if (value && CYRILLIC.test(value)) el.setAttribute(name, translate(value));
      }
    }
    // Юридические тексты есть и на английском.
    for (const link of document.querySelectorAll('a[href*="/docs/legal/"]')) {
      link.href = link.href.replace(/(TERMS|PRIVACY)\.md$/, "$1.en.md");
    }
    // Пример кода на странице кнопки: переводятся подпись и комментарий внутри него.
    for (const el of document.querySelectorAll("pre")) {
      el.textContent = el.textContent.replace(/Войти через Zali|варианты:|размеры:|только знак:|во всю ширину:/g, (s) => EN[s]);
    }
  }

  document.documentElement.lang = lang;
  if (lang === "en") apply();

  const button = document.getElementById("langBtn");
  if (button) {
    button.textContent = lang === "en" ? "RU" : "EN";
    button.setAttribute("aria-label", lang === "en" ? "Переключить на русский" : "Switch to English");
    button.addEventListener("click", () => {
      try { localStorage.setItem(KEY, lang === "en" ? "ru" : "en"); } catch (_) {}
      const url = new URL(location.href);
      url.searchParams.delete("lang");
      // Без localStorage выбор переживает перезагрузку только в адресе.
      if (read() === null) url.searchParams.set("lang", lang === "en" ? "ru" : "en");
      location.replace(url.href);
    });
  }

  window.ZaliSite = { lang, t, locale: lang === "en" ? "en-US" : "ru-RU" };
})();
