// Copies de sécurité sur l'appareil : une par jour d'utilisation, et une avant chaque mise à jour. Les photos restent à leur place et n'y sont pas.
const ask = r => new Promise((ok, ko) => { r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
let db;
const box = async mode => { db ||= new Promise((ok, ko) => { const r = indexedDB.open('sportpagnan-copies', 1); r.onupgradeneeded = () => r.result.createObjectStore('c', { keyPath: 't' }); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ko(r.error); }); try { return (await db).transaction('c', mode).objectStore('c'); } catch (e) { db = null; throw e; } };
export const list = async () => (await ask((await box('readonly')).getAll())).sort((a, b) => b.t - a.t);
// Ce qu'on garde : les 5 dernières copies du jour et les 3 dernières d'avant mise à jour
export const extra = (l, n = { jour: 5, maj: 3 }) => { const k = {}; return [...l].sort((a, b) => b.t - a.t).filter(c => (k[c.why] = (k[c.why] || 0) + 1) > (n[c.why] ?? 3)); };
export async function add(why, txt, n) {
  await ask((await box('readwrite')).put({ t: Date.now(), why, txt, n })); const old = extra(await list()); if (old.length) { const s = await box('readwrite'); old.forEach(c => s.delete(c.t)); }
}
