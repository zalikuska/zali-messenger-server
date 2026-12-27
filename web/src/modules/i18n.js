// Локализация интерфейса. Ключ перевода — сама русская фраза: в коде остаётся
// читаемый текст, а нет перевода — человек увидит русский, не «settings.title».
//
//   zt('Отправить')                      → 'Send'
//   zt`Осталось ${n} мин`                → ключ 'Осталось {0} мин', в переводе '{0} min left'
//   ztPlural(n, ['канал', 'канала', 'каналов'])  → 'канала' / 'channels'
//   ZaliI18n.server(text)                → перевод текста, присланного сервером
//
// Словари — modules/i18n/en_*.js, в манифесте идут сразу за этим файлом: часть
// модулей считает строки уже при загрузке. Проверка полноты — scripts/i18n_doctor.
// Харнессы (vm без localStorage) всегда получают русский.
// Объявлены на верхнем уровне (как ZaliMixin): в харнессах `window` — обычный объект
// и свойства на нём не дают глобальных имён.
var ZaliI18n;

function zt(strings, ...values) {
    return ZaliI18n.zt(strings, ...values);
}

function ztPlural(count, forms) {
    return ZaliI18n.plural(count, forms);
}

(function () {
    'use strict';

    const STORAGE_KEY = 'zali_lang_v1';
    const CYRILLIC = /[А-Яа-яЁё]/;
    const RUSSIAN_SPEAKING = /^(ru|be|kk|ky|tg|uz)(-|_|$)/i;

    const messages = new Map();
    const plurals = new Map();
    const serverExact = new Map();
    const serverPatterns = [];

    const normalize = (text) => String(text).replace(/\s+/g, ' ').trim();

    function readPreference() {
        try {
            // Своего значения нет (iOS грузит страницу из file://) — берём запомненное оболочкой.
            const value = window.localStorage.getItem(STORAGE_KEY) || window.__ZALI_LANG_PREF;
            return value === 'ru' || value === 'en' ? value : 'auto';
        } catch (e) {
            return 'auto';
        }
    }

    function systemLanguage() {
        try {
            const injected = window.__ZALI_SYSTEM_LANG;
            const tag = injected
                || (window.navigator && (window.navigator.languages?.[0] || window.navigator.language));
            if (!tag) return 'ru';
            return RUSSIAN_SPEAKING.test(tag) ? 'ru' : 'en';
        } catch (e) {
            return 'ru';
        }
    }

    function hasStorage() {
        try {
            return !!window.localStorage;
        } catch (e) {
            return false;
        }
    }

    const preference = readPreference();
    const lang = preference !== 'auto' ? preference : (hasStorage() ? systemLanguage() : 'ru');

    const fill = (template, values) => template.replace(/\{(\d+)\}/g, (all, index) => {
        const i = Number(index);
        return i < values.length ? String(values[i]) : all;
    });

    function translate(text) {
        if (lang === 'ru' || typeof text !== 'string') return text;
        const hit = messages.get(normalize(text));
        if (hit === undefined) return text;
        // Края (пробелы вокруг куска разметки) сохраняются как в оригинале.
        const head = /^\s*/.exec(text)[0];
        const tail = /\s*$/.exec(text)[0];
        return head + hit + tail;
    }

    function format(strings, ...values) {
        if (typeof strings === 'string') {
            const out = translate(strings);
            return values.length ? fill(out, values) : out;
        }
        if (!strings || !strings.raw) return strings;
        let russian = strings[0];
        for (let i = 0; i < values.length; i += 1) russian += String(values[i]) + strings[i + 1];
        if (lang === 'ru') return russian;
        let key = strings[0];
        for (let i = 0; i < values.length; i += 1) key += `{${i}}` + strings[i + 1];
        const hit = messages.get(normalize(key));
        if (hit === undefined) return russian;
        const head = /^\s*/.exec(key)[0];
        const tail = /\s*$/.exec(key)[0];
        return head + fill(hit, values) + tail;
    }

    // Форма слова по числу. Для английского берётся пара из словаря по первой форме.
    function plural(count, forms) {
        const n = Math.abs(Number(count) || 0);
        if (lang !== 'ru') {
            const pair = plurals.get(forms[0]);
            if (pair) return n === 1 ? pair[0] : pair[1];
        }
        const mod10 = n % 10;
        const mod100 = n % 100;
        if (mod10 === 1 && mod100 !== 11) return forms[0];
        if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
        return forms[2];
    }

    // Тексты сервера приходят готовыми русскими строками (ошибки API, уведомления
    // по сокету). Точное совпадение, затем шаблоны с {0}.
    function server(text) {
        if (lang === 'ru' || typeof text !== 'string' || !CYRILLIC.test(text)) return text;
        const key = normalize(text);
        const exact = serverExact.get(key) ?? messages.get(key);
        if (exact !== undefined) return exact;
        for (const [pattern, template] of serverPatterns) {
            const match = pattern.exec(key);
            if (match) return fill(template, match.slice(1).map((part) => server(part)));
        }
        return text;
    }

    // Строки, которые клиенты пишут в саму переписку (сводка звонка, заглушка
    // «не расшифровалось», перевод ZaliCoin): на проводе и в истории они всегда
    // русские — по ним же их узнают. Переводятся только при показе.
    const WIRE_CALL = /^(Исходящий звонок|Входящий звонок|Вызов без ответа|Пропущенный звонок|Вызов отклонён|Отклонённый звонок|Звонок прерван)( · \d+:\d{2})?$/;
    const WIRE_COIN = /^💰\s*(?:(\S+)\s+)?[Пп]еревёл\(а\)\s+(\d+(?:[.,]\d+)?)\s+ZaliCoin/;
    const WIRE_PLACEHOLDER = /^(?:(?:🔒|🔑|📦|⚠️|🚨)\s*)?(?:Сообщение зашифровано другим ключом|Получение ключа…?|Файл сообщения превышает допустимый размер|Не удалось загрузить сообщение|Не удалось расшифровать сообщение:.*|\[Ошибка расшифрования:[^\]]*\])$/;

    function wire(text) {
        if (lang === 'ru' || typeof text !== 'string' || !CYRILLIC.test(text)) return text;
        const value = text.trim();
        let match = WIRE_CALL.exec(value);
        if (match) return translate(match[1]) + (match[2] || '');
        match = WIRE_COIN.exec(value);
        if (match) {
            const rest = value.slice(match[0].length);
            const head = match[1] ? `💰 ${match[1]} sent ${match[2]} ZaliCoin` : `💰 Sent ${match[2]} ZaliCoin`;
            return head + rest;
        }
        if (WIRE_PLACEHOLDER.test(value)) {
            const icon = /^(🔒|🔑|📦|⚠️|🚨)\s*/.exec(value);
            const body = icon ? value.slice(icon[0].length) : value;
            const hit = server(body);
            return icon ? `${icon[1]} ${hit}` : hit;
        }
        return text;
    }

    function add(dictionary) {
        for (const key of Object.keys(dictionary)) messages.set(normalize(key), dictionary[key]);
    }

    function addPlurals(dictionary) {
        for (const key of Object.keys(dictionary)) plurals.set(key, dictionary[key]);
    }

    function addServer(dictionary) {
        for (const key of Object.keys(dictionary)) {
            const source = normalize(key);
            if (!/\{\d+\}/.test(source)) {
                serverExact.set(source, dictionary[key]);
                continue;
            }
            const order = [];
            const escaped = source
                .replace(/[.*+?^$()|[\]\\]/g, '\\$&')
                .replace(/\{(\d+)\}/g, (all, index) => {
                    order.push(Number(index));
                    return '(.*?)';
                });
            // Номера в переводе ссылаются на номера в ключе, а не на порядок групп.
            const template = dictionary[key].replace(/\{(\d+)\}/g, (all, index) => `{${order.indexOf(Number(index))}}`);
            serverPatterns.push([new RegExp(`^${escaped}$`), template]);
        }
    }

    const ATTRIBUTES = ['title', 'placeholder', 'aria-label', 'alt', 'data-tooltip', 'data-title', 'data-label', 'data-hint', 'data-empty', 'data-name'];

    // Только статическая разметка index.html, один раз при старте: в ней нет
    // переписки и имён, переводить можно всё подряд.
    function translateDom(root) {
        if (lang === 'ru' || !root) return;
        const visit = (node) => {
            if (node.nodeType === 3) {
                if (CYRILLIC.test(node.nodeValue)) node.nodeValue = translate(node.nodeValue);
                return;
            }
            if (node.nodeType !== 1 && node.nodeType !== 11) return;
            const tag = node.nodeName;
            if (tag === 'SCRIPT' || tag === 'STYLE') return;
            // Названия языков на самих языках (translate="no") не переводятся.
            if (node.nodeType === 1 && node.getAttribute('translate') === 'no') return;
            if (node.nodeType === 1) {
                for (const name of ATTRIBUTES) {
                    const value = node.getAttribute(name);
                    if (value && CYRILLIC.test(value)) node.setAttribute(name, translate(value));
                }
                if (tag === 'INPUT' && /^(button|submit|reset)$/i.test(node.getAttribute('type') || '')) {
                    node.setAttribute('value', translate(node.getAttribute('value') || ''));
                }
                if (tag === 'TEMPLATE' && node.content) visit(node.content);
            }
            for (let child = node.firstChild; child; child = child.nextSibling) visit(child);
        };
        visit(root);
    }

    function setPreference(value) {
        const next = value === 'ru' || value === 'en' ? value : 'auto';
        try {
            window.localStorage.setItem(STORAGE_KEY, next);
        } catch (e) {
            return false;
        }
        return true;
    }

    ZaliI18n = {
        lang,
        preference,
        locale: lang === 'ru' ? 'ru-RU' : 'en-US',
        zt: format,
        plural,
        t: translate,
        server,
        wire,
        add,
        addPlurals,
        addServer,
        translateDom,
        setPreference,
        systemLanguage,
    };
    try {
        window.ZaliI18n = ZaliI18n;
        if (window.document?.documentElement) window.document.documentElement.lang = lang;
    } catch (e) { /* без DOM — харнесс */ }
})();
