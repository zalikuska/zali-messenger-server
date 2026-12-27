// Проверка английской локализации веб-интерфейса и сайта.
//   node --expose-internals scripts/i18n_doctor/check_i18n.mjs [--dump <файл.json>]
// Падает, если: у строки zt()/ztPlural() или у текста index.html нет перевода; в
// web/src появилась русская строка без zt(); переводы теряют или выдумывают {N}.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const acorn = require('internal/deps/acorn/acorn/dist/acorn');

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const CYRILLIC = /[А-Яа-яЁё]/;
const normalize = (text) => String(text).replace(/\s+/g, ' ').trim();

const manifest = JSON.parse(read('web/src/manifest.json'));
const all = [...manifest.modules, ...manifest.core, ...manifest.interface, ...manifest.boot, 'plugins/security_shield.js'];
const dictionaries = all.filter((f) => f.startsWith('modules/i18n/'));
const sources = all.filter((f) => !/i18n|geo_styles|native_types/.test(f));

// Словари, как их увидит приложение.
const messages = new Map();
const plurals = new Map();
const duplicates = [];
const collect = (target) => (dictionary) => {
    for (const [key, value] of Object.entries(dictionary)) {
        const id = normalize(key);
        if (target.has(id) && JSON.stringify(target.get(id)) !== JSON.stringify(value)) duplicates.push(id);
        target.set(id, value);
    }
};
const sandbox = { ZaliI18n: { add: collect(messages), addPlurals: collect(plurals), addServer: () => {} } };
vm.createContext(sandbox);
for (const file of dictionaries) vm.runInContext(read(`web/src/${file}`), sandbox, { filename: file });

const used = new Map(); // ключ → где встретился
const usedPlurals = new Map();
const unwrapped = [];
const use = (map, key, where) => {
    const id = normalize(key);
    if (CYRILLIC.test(id) && !map.has(id)) map.set(id, where);
};

const DEV_CALL = /^(trace\w*|ztrace|\w*Trace|countStat|perfMeasure|logEvery|debugLog)$/;

function calleeName(node) {
    let callee = node.callee;
    if (callee?.type === 'ChainExpression') callee = callee.expression;
    if (callee?.type === 'Identifier') return callee.name;
    if (callee?.type !== 'MemberExpression') return '';
    if (callee.object.type === 'Identifier' && callee.object.name === 'console') return `console.${callee.property.name}`;
    return callee.property.name || '';
}

for (const file of sources) {
    const source = read(`web/src/${file}`);
    const lines = source.split('\n');
    const lineOf = (pos) => source.slice(0, pos).split('\n').length;
    const walk = (node, parent) => {
        if (!node || typeof node.type !== 'string') return;
        const line = () => lineOf(node.start);
        const where = () => `${file}:${line()}`;
        if (node.type === 'CallExpression') {
            const name = calleeName(node);
            if (/^console\./.test(name) || DEV_CALL.test(name)) return;
            if (name === 'zt' && node.arguments[0]?.type === 'Literal') {
                use(used, node.arguments[0].value, where());
                node.arguments.slice(1).forEach((a) => walk(a, node));
                return;
            }
            if (name === 'ztPlural' || name === 'ruPlural' || name === 'coinPlural' || name === 'plural') {
                const flat = node.arguments.flatMap((a) => (a.type === 'ArrayExpression' ? a.elements : [a]));
                const forms = flat.filter((a) => a?.type === 'Literal' && typeof a.value === 'string');
                if (forms.length) use(usedPlurals, forms[0].value, where());
                return;
            }
        }
        if (node.type === 'TaggedTemplateExpression' && node.tag.name === 'zt') {
            const key = node.quasi.quasis.map((q, i) => (i ? `{${i - 1}}` : '') + q.value.cooked).join('');
            use(used, key, where());
            node.quasi.expressions.forEach((e) => walk(e, node));
            return;
        }
        const text = node.type === 'Literal' && typeof node.value === 'string' ? node.value
            : node.type === 'TemplateElement' ? node.value.cooked : '';
        if (text && CYRILLIC.test(text) && !lines[line() - 1].includes('i18n-wire')) {
            const comparison = parent?.type === 'BinaryExpression' || parent?.type === 'SwitchCase';
            const key = parent?.type === 'Property' && parent.key === node;
            const forms = parent?.type === 'ArrayExpression' && parent.elements.length === 3;
            if (forms) use(usedPlurals, parent.elements[0].value, where());
            else if (!comparison && !key) unwrapped.push(`${where()}  ${normalize(text).slice(0, 100)}`);
        }
        if (node.type === 'Literal' && node.regex) return;
        for (const value of Object.values(node)) {
            if (Array.isArray(value)) value.forEach((child) => walk(child, node));
            else if (value && typeof value.type === 'string') walk(value, node);
        }
    };
    walk(acorn.parse(source, { ecmaVersion: 'latest', sourceType: 'script' }), null);
}

// Статическая разметка: тот же набор узлов и атрибутов, что переводит translateDom.
const ENTITIES = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', mdash: '—', ndash: '–', laquo: '«', raquo: '»', hellip: '…', times: '×', middot: '·', rarr: '→', larr: '←' };
const decode = (text) => text.replace(/&(#x?[0-9a-f]+|\w+);/gi, (all, name) => {
    if (name[0] === '#') return String.fromCodePoint(parseInt(name.slice(name[1] === 'x' ? 2 : 1), name[1] === 'x' ? 16 : 10));
    return ENTITIES[name] ?? all;
});
const html = read('web/index.html')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '<$1></$1>')
    .replace(/<(\w+)\b[^>]*\stranslate="no"[^>]*>[^<]*<\/\1>/g, '');
const ATTRIBUTES = /\s(title|placeholder|aria-label|alt|data-tooltip|data-title|data-label|data-hint|data-empty|data-name)="([^"]*)"/g;
for (const piece of html.split(/(<(?:"[^"]*"|'[^']*'|[^'">])*>)/)) {
    if (piece.startsWith('<')) {
        for (const match of piece.matchAll(ATTRIBUTES)) use(used, decode(match[2]), 'index.html');
    } else use(used, decode(piece), 'index.html');
}

// Сайт: свой маленький словарь в site/i18n.js; ключ — тоже русский текст.
const siteDictionary = read('site/i18n.js').match(/const EN = (\{[\s\S]*?\n  \});/);
const siteMessages = new Map(Object.entries(vm.runInContext(`(${siteDictionary[1]})`, sandbox))
    .map(([key, value]) => [normalize(key), value]));
const siteUsed = new Map();
for (const page of ['site/index.html', 'site/signin-button/index.html']) {
    const source = read(page);
    const markup = source
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<(script|style|pre)\b[\s\S]*?<\/\1>/gi, '<$1></$1>');
    for (const piece of markup.split(/(<(?:"[^"]*"|'[^']*'|[^'">])*>)/)) {
        if (piece.startsWith('<')) {
            for (const match of piece.matchAll(/\s(content|aria-label|placeholder|title|alt)="([^"]*)"/g)) use(siteUsed, decode(match[2]), page);
        } else use(siteUsed, decode(piece), page);
    }
    // Строки, которые пишет скрипт страницы: t('…') и реплики демонстрационного чата.
    for (const match of source.matchAll(/\bt\("([^"]*)"|\btext: "([^"]*)"|PLATFORM === "ios" \? "([^"]*)" : "([^"]*)"/g)) {
        for (const key of match.slice(1)) if (key) use(siteUsed, key, page);
    }
}
const siteMissing = [...siteUsed].filter(([key]) => !siteMessages.has(key));
const siteRussian = [...siteMessages].filter(([, value]) => CYRILLIC.test(value));

const missing = [...used].filter(([key]) => !messages.has(key));
const missingPlurals = [...usedPlurals].filter(([key]) => !plurals.has(key));
const placeholders = (text) => [...new Set(String(text).match(/\{\d+\}/g) || [])].sort().join();
const broken = [...messages].filter(([key, value]) => placeholders(value) && placeholders(value).split(',').some((p) => !key.includes(p)));
const russianLeft = [...messages].filter(([, value]) => CYRILLIC.test(value) && !/Русский/.test(value));

// Перевод вставляется в разметку и в атрибуты как есть.
const unsafe = [...messages].filter(([key, value]) => ['"', '<', '>'].some((ch) => value.includes(ch) && !key.includes(ch)));

const dump = process.argv.indexOf('--dump');
if (dump !== -1) {
    writeFileSync(process.argv[dump + 1], JSON.stringify({ missing, missingPlurals }, null, 1));
}

let failed = false;
const report = (title, items) => {
    if (!items.length) return;
    failed = true;
    console.log(`✗ ${title}: ${items.length}`);
    for (const item of items.slice(0, 40)) console.log(`    ${item}`);
};
report('нет перевода', missing.map(([key, where]) => `${where}  ${key.slice(0, 90)}`));
report('нет английских форм множественного числа', missingPlurals.map(([key, where]) => `${where}  ${key}`));
report('русская строка без zt()', unwrapped);
report('перевод ссылается на несуществующий {N}', broken.map(([key]) => key));
report('русский текст в переводе', russianLeft.map(([key]) => key));
report('в переводе кавычка или скобка, которых нет в оригинале', unsafe.map(([key, value]) => `${key.slice(0, 50)} → ${value}`));
report('один ключ переведён по-разному', duplicates);
report('сайт: нет перевода в site/i18n.js', siteMissing.map(([key, where]) => `${where}  ${key.slice(0, 90)}`));
report('сайт: русский текст в переводе', siteRussian.map(([key]) => key));
if (failed) process.exitCode = 1;
else console.log(`✓ переводы полные: ${used.size} строк, ${usedPlurals.size} форм множественного числа, ${siteUsed.size} строк сайта`);
