// Photos de suivi (avant / après) : les données les plus intimes de l'appli. Elles ont leur propre base, que rien d'autre n'ouvre :
// ni les images à partager, ni la rétrospective, ni les liens, ni Drive, ni le nettoyage des photos de séances ne peuvent les atteindre.
// Une photo : { id, d (jour), v (f, p, d), blob (JPEG 3:4), c (caméra), m (minuteur) }. Aucun accès à l'écran ici.
import { DEMO } from './mode.js';
import { addDays, dkey, kdate } from './logic.js';
import { bin, jpeg } from './photos.js';

export const VUES = [['f', 'Face'], ['p', 'Profil'], ['d', 'Dos']];
const jour = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(+kdate(d)), rang = x => VUES.findIndex(v => v[0] === x.v), tri = l => l.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : rang(a) - rang(b));
const ok1 = x => !!x && typeof x === 'object' && /^[a-z0-9]+$/.test(x.id) && jour(x.d) && VUES.some(v => v[0] === x.v);
export const okSuivi = l => l === undefined || (Array.isArray(l) && l.every(ok1));

// ---------- Rangement
const mem = new Map(); // en démo, rien n'est écrit
let db;
const ask = r => new Promise((ok, ko) => { r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
const base = async mode => {
  db ||= new Promise((ok, ko) => { const r = indexedDB.open('sportpagnan-suivi', 1); r.onupgradeneeded = () => r.result.createObjectStore('s', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ko(r.error); });
  try { return (await db).transaction('s', mode).objectStore('s'); } catch (e) { db = null; throw e; }
};
const fini = s => new Promise((ok, ko) => { s.transaction.oncomplete = () => ok(); s.transaction.onerror = s.transaction.onabort = () => ko(s.transaction.error); });
export async function liste() {
  if (DEMO && !mem.size) exemples(dkey(Date.now())).forEach(x => mem.set(x.id, x));
  return tri((DEMO ? [...mem.values()] : await ask((await base('readonly')).getAll())).filter(ok1));
}
// Écrit et retire en une seule fois : une photo remplacée ne disparaît que si la nouvelle est bien rangée
export async function range(plus, moins = []) {
  if (DEMO) { moins.forEach(id => mem.delete(id)); plus.forEach(x => mem.set(x.id, x)); return; }
  const s = await base('readwrite'), f = fini(s); plus.forEach(x => s.put(x)); moins.forEach(id => s.delete(id)); await f;
}
export const image = async x => x.blob || jpeg(silhouette(x.v, x.n), .85);

// ---------- Calculs
// Les deux photos à comparer : la première et la dernière de la vue, sauf choix de la personne. Toujours la plus ancienne à gauche
export function paire(l, v, a, b) {
  const p = l.filter(x => x.v === v); if (p.length < 2) return p;
  let y = p.find(x => x.id === b) || p.at(-1), x = p.find(q => q.id === a && q !== y) || p.find(q => q !== y); if (p.indexOf(x) > p.indexOf(y)) [x, y] = [y, x]; return [x, y];
}
// Poids noté ce jour-là, sinon le plus proche à une semaine près. pts : { d, v }
export function poidsLe(pts, d, max = 7) {
  const e = p => Math.abs(Math.round((kdate(p.d) - kdate(d)) / 864e5)); return pts.filter(p => e(p) <= max).reduce((a, p) => !a || e(p) < e(a) ? p : a, null);
}
// Place d'une image dans le cadre de largeur 3 et de hauteur 4. k : agrandissement, 1 pour remplir le cadre. x, y : décalage en part du cadre
export function cadre(iw, ih, { k = 1, x = 0, y = 0 } = {}) { const s = Math.max(3 / iw, 4 / ih) * k, w = iw * s, h = ih * s; return { x: 1.5 - w / 2 + x * 3, y: 2 - h / 2 + y * 4, w, h }; }
// Le milieu du cadre reste toujours sur l'image : elle ne peut pas être perdue de vue
export function borne(iw, ih, { k, x, y }) { k = Math.min(4, Math.max(.5, k)); const { w, h } = cadre(iw, ih, { k }), a = w / 6, b = h / 8; return { k, x: Math.min(a, Math.max(-a, x)), y: Math.min(b, Math.max(-b, y)) }; }
// Après une photo : la vue suivante parmi celles prises la fois d'avant et pas encore refaites ce jour-là
export function apres(l, d) { const p = l.filter(x => x.d < d).at(-1); return p ? VUES.map(v => v[0]).find(v => l.some(x => x.d === p.d && x.v === v) && !l.some(x => x.d === d && x.v === v)) || '' : ''; }

// ---------- Sauvegarde : les images voyagent avec les autres dans `photos`, la liste dans `suivi`
export const meta = l => l.map(({ id, d, v }) => ({ id, d, v }));
export async function reprend(o) {
  const ids = new Set((o.suivi || []).map(x => x.id)), l = [];
  for (const x of o.suivi || []) { const t = o.photos?.[x.id]; if (t) l.push({ id: x.id, d: x.d, v: x.v, blob: bin(t) }); }
  if (l.length) await range(l); ids.forEach(id => { if (o.photos) delete o.photos[id]; }); delete o.suivi; return l.length;
}

// ---------- Démo : un mannequin dessiné, la même silhouette à toutes les dates. Seuls la tenue et le mur changent
export const exemples = k => [[-318, 'fpd'], [-206, 'fp'], [-94, 'fp'], [-11, 'fpd']].flatMap(([n, vs], i) => [...vs].map(v => ({ id: `suividemo${i}${v}`, d: addDays(k, n), v, n: i })));
export function silhouette(v, n, c = document.createElement('canvas')) {
  const g = c.getContext('2d'); c.width = 900; c.height = 1200;
  const [mur, sol, haut, bas] = [['#8f9aa5', '#6f665d', '#c8643f', '#2f3646'], ['#a39a8c', '#6b6158', '#4f7f8c', '#3a3a44'], ['#7f8f92', '#5f5a55', '#d0a24c', '#2f3646'], ['#9c94a6', '#665e62', '#5c74b8', '#33333d']][n % 4], peau = '#d9c4b0', cheveux = '#4a3f3a';
  const bout = (col, w, ...p) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); }, rond = (col, x, y, a, b = a) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }, forme = (col, p) => { g.fillStyle = g.strokeStyle = col; g.lineWidth = 26; g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill(); g.stroke(); };
  g.fillStyle = mur; g.fillRect(0, 0, 900, 1010); g.fillStyle = sol; g.fillRect(0, 1010, 900, 190); g.fillStyle = '#0000001c'; g.fillRect(0, 990, 900, 20); rond('#00000026', 450, 1122, v === 'p' ? 150 : 200, 22);
  if (v === 'p') {
    bout(peau, 62, [446, 690], [452, 880], [440, 1085]); bout('#f2f2f2', 44, [440, 1100], [496, 1104]); forme(bas, [[412, 600], [492, 600], [492, 780], [412, 780]]);
    bout(peau, 48, [450, 240], [450, 300]); forme(haut, [[418, 312], [486, 312], [500, 440], [488, 610], [414, 610], [404, 440]]); bout('#00000022', 58, [452, 356], [446, 500]); bout(haut, 52, [452, 350], [448, 440]); bout(peau, 42, [448, 470], [452, 560], [470, 660]);
    rond(peau, 456, 180, 60, 74); rond(cheveux, 444, 150, 62, 54); rond(peau, 480, 186, 38, 50);
  } else {
    for (const s of [-1, 1]) { bout(peau, 60, [450 + s * 52, 690], [450 + s * 58, 880], [450 + s * 60, 1080]); bout('#f2f2f2', 46, [450 + s * 60, 1096], [450 + s * 68, 1102]); bout(peau, 42, [450 + s * 130, 440], [450 + s * 152, 560], [450 + s * 160, 670]); bout(haut, 58, [450 + s * 100, 336], [450 + s * 128, 440]); }
    forme(bas, [[366, 600], [534, 600], [548, 780], [464, 780], [450, 690], [436, 780], [352, 780]]); bout(peau, 52, [450, 240], [450, 300]); forme(haut, [[352, 318], [548, 318], [540, 460], [534, 610], [366, 610], [360, 460]]);
    if (v === 'f') { rond(peau, 450, 306, 42, 24); rond(cheveux, 450, 168, 64, 70); rond(peau, 450, 190, 54, 62); } else rond(cheveux, 450, 178, 63, 74);
  }
  return c;
}
