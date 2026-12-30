// Photos des séances : gardées dans IndexedDB, sur l'appareil. L'état ne retient que leurs identifiants (champ ph).
import { DEMO } from './mode.js';
import { isDemoPhoto, paint } from './demo.js';
// En démo, la base n'est jamais ouverte : les photos ajoutées restent en mémoire, celles de l'exemple sont dessinées
const mem = new Map();
const ask = r => new Promise((ok, ko) => { r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
let db;
const store = async mode => {
  db ||= new Promise((ok, ko) => { const r = indexedDB.open('sportpagnan', 1); r.onupgradeneeded = () => r.result.createObjectStore('photos'); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ko(r.error); });
  try { return (await db).transaction('photos', mode).objectStore('photos'); } catch (e) { db = null; throw e; }
};
export const put = async (id, blob) => DEMO ? mem.set(id, blob) : ask((await store('readwrite')).put(blob, id));
export const get = async id => DEMO ? mem.get(id) || (isDemoPhoto(id) ? jpeg(paint(id), .8) : undefined) : ask((await store('readonly')).get(id));
const urls = new Map();
export const url = async id => { if (!urls.has(id)) { const b = await get(id).catch(() => null); if (!b) return ''; if (!urls.has(id)) urls.set(id, URL.createObjectURL(b)); } return urls.get(id); };
export const ready = id => urls.get(id) || '';

export const image = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(new Error('image')); i.src = src; });
export const bin = (v, t = 'image/jpeg') => { const s = atob(v.slice(v.indexOf(',') + 1)), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: t }); };
// Pas de toBlob : Chrome y attend un moment d'inactivité, et ne répond parfois jamais
export const jpeg = (cv, q) => { const v = cv.toDataURL('image/jpeg', q); if (!v.startsWith('data:image/jpeg;base64,')) throw new Error('image'); return bin(v); };
export const png = cv => { const v = cv.toDataURL('image/png'); if (!v.startsWith('data:image/png;base64,')) throw new Error('image'); return bin(v, 'image/png'); };
// Réduit la photo ; la redessiner retire aussi le lieu et l'appareil notés dans le fichier d'origine
export async function shrink(file, max = 1600) {
  const u = URL.createObjectURL(file);
  try {
    const i = await image(u), k = Math.min(1, max / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k)); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
    return jpeg(c, .82);
  } finally { URL.revokeObjectURL(u); }
}
// Retire les photos qui ne servent plus. Une heure de marge : une autre fenêtre peut être en train d'en ajouter.
export async function sweep(used, now = Date.now()) {
  if (DEMO) return 0;
  const keys = await ask((await store('readonly')).getAllKeys()), old = keys.filter(k => !used.has(k) && now - parseInt(String(k).slice(0, 8), 36) > 36e5);
  if (old.length) { const s = await store('readwrite'); old.forEach(k => s.delete(k)); } return old.length;
}
// Sauvegarde : les photos voyagent en texte dans le même fichier
export const toText = b => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ko(r.error); r.readAsDataURL(b); });
export async function dump(ids) { const out = []; for (const id of ids) { const b = await get(id).catch(() => null); if (b) out.push(`${JSON.stringify(id)}:${JSON.stringify(await toText(b))}`); } return out; }
export const okPhotos = o => o === undefined || (!!o && typeof o === 'object' && Object.entries(o).every(([k, v]) => /^[a-z0-9]+$/.test(k) && typeof v === 'string' && v.startsWith('data:image/jpeg;base64,')));
export async function restore(o = {}) {
  for (const [id, v] of Object.entries(o)) { await put(id, bin(v)); const u = urls.get(id); if (u) { URL.revokeObjectURL(u); urls.delete(id); } }
}
