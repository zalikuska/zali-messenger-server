// Заглушённые чаты едут через синхронизацию настроек — на боевом ZaliInterface.
//
// Разбор 2026-12-07 («что может задерживать сообщения»): мут жил только в
// localStorage устройства, сервер о нём не знал и слал пуш по заглушённому чату
// на все устройства. Теперь список уходит записью `muted_chats` в
// /api/settings-sync (ключи — как у пуша: `dm:<собеседник>` / `<сервер>:<канал>`),
// а сервер (`settings_sync::is_conversation_muted`) по нему глушит пуш. Первая
// синхронизация не затирает мут ни одной из сторон — берётся объединение.
import { loadZaliInterface } from '../voice_doctor/lib/load_interface.mjs';

let failures = 0;
let checks = 0;
const pass = (n, d = '') => { checks += 1; console.log(`  [PASS] ${n}${d ? ` — ${d}` : ''}`); };
const fail = (n, d = '') => { checks += 1; failures += 1; console.log(`  [FAIL] ${n}${d ? ` — ${d}` : ''}`); };
const check = (n, ok, failDetail = '', passDetail = '') => (ok ? pass(n, passDetail) : fail(n, failDetail));

function makeClient(muted) {
    const { ZaliInterface, sandbox } = loadZaliInterface();
    const api = Object.create(ZaliInterface.prototype);
    api.S = { session: { username: 'me', token: 't' }, mutedChats: { ...muted }, chats: {}, serverChats: {} };
    const noop = () => {};
    Object.assign(api, { trace: noop, addLogEntry: noop, renderContacts: noop, renderServerInterface: noop });
    api.saveStoredMutedChats();
    return { api, storage: sandbox.localStorage };
}

const entry = (api) => api.settingsSyncEntries().find(e => e.name === 'muted_chats');

console.log('\n──────── заглушённые чаты в синхронизации настроек\n');
{
    const { api } = makeClient({ Alice: true, 's1:c1': true, bob: false });
    const e = entry(api);
    check('запись muted_chats есть в списке синхронизации', !!e);
    const encoded = e?.read();
    check('личка уходит как dm:<имя>, канал как <сервер>:<канал>, снятый мут не уходит',
        encoded === JSON.stringify(['dm:Alice', 's1:c1']), encoded);
    check('ключ хранилища тот же, что у мута', e?.storageKey === api.mutedChatsStorageKey());
}
{
    const { api } = makeClient({});
    api.mutedChatsSyncApply(JSON.stringify(['dm:bob', 's2:c2']));
    check('применение с сервера собирает S.mutedChats в локальном виде',
        JSON.stringify(api.S.mutedChats) === JSON.stringify({ bob: true, 's2:c2': true }), JSON.stringify(api.S.mutedChats));
    check('и сохраняет мут на устройстве', JSON.stringify(api.loadStoredMutedChats()) === JSON.stringify({ bob: true, 's2:c2': true }));
}
{
    const { api } = makeClient({ alice: true });
    const out = api.settingsSyncMerge({ muted_chats: { v: JSON.stringify(['dm:bob']), t: 1000 } });
    check('первая синхронизация: мут обеих сторон остаётся (объединение)',
        !!api.S.mutedChats.alice && !!api.S.mutedChats.bob, JSON.stringify(api.S.mutedChats));
    const sent = out.muted_chats;
    check('объединение уходит на сервер новее серверного значения',
        sent?.v === JSON.stringify(['dm:alice', 'dm:bob']) && sent.t > 1000, JSON.stringify(sent));
    const later = sent.t + 1;
    const out2 = api.settingsSyncMerge({ muted_chats: { v: JSON.stringify(['dm:alice']), t: later } });
    check('дальше — последняя запись выигрывает: снятый на другом устройстве мут снимается',
        !!api.S.mutedChats.alice && !api.S.mutedChats.bob, JSON.stringify(api.S.mutedChats));
    check('и эхо обратно не уходит', !out2.muted_chats, JSON.stringify(out2.muted_chats));
    await new Promise(resolve => setTimeout(resolve, 15)); // локальная правка позже серверной записи
    api.toggleMutePeer('carol');
    const out3 = api.settingsSyncMerge({ muted_chats: { v: JSON.stringify(['dm:alice']), t: later } });
    check('новый локальный мут уходит на сервер',
        out3.muted_chats?.v === JSON.stringify(['dm:alice', 'dm:carol']), JSON.stringify(out3.muted_chats));
}
{
    const { api } = makeClient({ alice: true });
    const out = api.settingsSyncMerge({ muted_chats: { v: JSON.stringify(['dm:alice']), t: 1000 } });
    check('совпадающий мут на первой синхронизации ничего не отправляет', !out.muted_chats, JSON.stringify(out.muted_chats));
}

console.log('\n──────── заглушённое не входит в общий счётчик\n');
{
    const { api } = makeClient({ alice: true, 's1:c1': true, 'g1:p1': true });
    const text = (id) => ({ id, name: id, kind: 'text' });
    Object.assign(api.S, {
        servers: [
            { id: 's1', name: 'S', channels: [text('c1'), text('c2')] },
            { id: 'g1', name: 'G', space: { kind: 'group', postChannelId: 'p1' }, channels: [text('p1')] },
        ],
        unread: { alice: 5, bob: 2 },
        channelUnread: { 's1:c1': 7, 's1:c2': 1, 'g1:p1': 4 },
    });
    let badge = null;
    api.nativeSupports = (name) => name === 'taskbarBadge';
    api.postNativeMessage = (msg) => { if (msg.type === 'SET_UNREAD_BADGE') badge = msg.count; };
    api.syncHubSegmentBadges = () => {};
    const totals = () => [api.computeTotalUnreadCount(), api.hubSegmentUnreadCount('dm'), api.hubSegmentUnreadCount('servers')].join(' ');
    check('значок, «Чаты» и «Сервера» — без заглушённых лички, канала и группы', totals() === '3 2 1', totals(), totals());
    check('у строки заглушённой группы числа нет, но оно не потеряно',
        api.spaceUnread(api.S.servers[1]) === 0 && api.S.channelUnread['g1:p1'] === 4);
    api.toggleMutePeer('alice');
    check('снял мут — значок пересчитан сразу', badge === 8, `badge=${badge}`, 'badge=8');
    api.toggleMuteChannel('s1', 'c2');
    check('заглушил канал — его непрочитанное ушло из счётчика', badge === 7 && totals() === '7 7 0', `badge=${badge} ${totals()}`, totals());
    api.mutedChatsSyncApply(JSON.stringify([]));
    check('мут снят на другом устройстве — значок пересчитан', badge === 19, `badge=${badge}`, 'badge=19');
}

console.log(`\n${checks - failures}/${checks} проверок прошло`);
process.exit(failures ? 1 : 0);
