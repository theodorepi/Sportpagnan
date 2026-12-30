// Photos de suivi : les données les plus intimes de l'appli. Elles ont leur propre base, que rien d'autre n'ouvre :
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
const mem = DEMO && new Map(exemples(dkey(Date.now())).map(x => [x.id, x])); // en démo, rien n'est écrit
let db;
const ask = r => new Promise((ok, ko) => { r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); });
const base = async mode => {
  db ||= new Promise((ok, ko) => { const r = indexedDB.open('sportpagnan-suivi', 1); r.onupgradeneeded = () => r.result.createObjectStore('s', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ko(r.error); });
  try { return (await db).transaction('s', mode).objectStore('s'); } catch (e) { db = null; throw e; }
};
const fini = s => new Promise((ok, ko) => { s.transaction.oncomplete = () => ok(); s.transaction.onerror = s.transaction.onabort = () => ko(s.transaction.error); });
export async function liste() {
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

// ---------- Démo : la même personne dessinée, au même endroit. La pose, la lumière, la tenue et la plante changent, jamais le corps
export function exemples(k) { return [[-318, 'fpd'], [-206, 'fp'], [-94, 'fp'], [-11, 'fpd']].flatMap(([n, vs], i) => [...vs].map(v => ({ id: `suividemo${i}${v}`, d: addDays(k, n), v, n: i }))); }
export function silhouette(v, n, c = document.createElement('canvas')) {
  const g = c.getContext('2d'); c.width = 900; c.height = 1200;
  const [clair, bas, haut, ombre, jean] = [['#d9c7ae', '#b59f86', '#c8643f', '#a84e2e', '#39415a'], ['#d6cdb8', '#b0a48d', '#4f8f8c', '#3b7371', '#4a4652'], ['#dccdb0', '#b7a280', '#d6a748', '#b48631', '#39415a'], ['#cfcac4', '#a9a39d', '#5c74b8', '#475c9a', '#4a4652']][n % 4], r = 1 - n / 3; // r : pose relâchée au début, droite à la fin
  const peau = '#bd8763', pli = '#9d6c4c', cheveux = '#3b2c28';
  const trace = p => { g.beginPath(); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = m(p.at(-1), p[0]); g.moveTo(...d); p.forEach((q, i) => g.quadraticCurveTo(...q, ...m(q, p[(i + 1) % p.length]))); g.closePath(); };
  const doux = (col, ...p) => { g.fillStyle = col; trace(p); g.fill(); }, poly = (col, ...p) => { g.fillStyle = col; g.beginPath(); p.forEach(q => g.lineTo(...q)); g.fill(); }, rond = (col, x, y, a, b = a, t = 0) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, a, b, t, 0, 7); g.fill(); };
  const bout = (col, w, a, b, d) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...b, ...d); g.stroke(); };
  // La pièce, identique à chaque date
  const mur = g.createLinearGradient(0, 0, 900, 900); mur.addColorStop(0, clair); mur.addColorStop(1, bas); g.fillStyle = mur; g.fillRect(0, 0, 900, 1020);
  const x = 40 + n * 45; g.globalAlpha = .34; for (const a of [0, 1]) for (const b of [0, 1]) poly('#fff3d6', [x + a * 150 + b * 26, 150 + b * 270], [x + a * 150 + 132 + b * 26, 120 + b * 270], [x + a * 150 + 156 + b * 26, 370 + b * 270], [x + a * 150 + 24 + b * 26, 400 + b * 270]); g.globalAlpha = 1;
  g.fillStyle = '#8a6a50'; g.fillRect(0, 1020, 900, 180); g.fillStyle = '#efe6d8'; g.fillRect(0, 992, 900, 30); g.fillStyle = '#0000001f'; g.fillRect(0, 1022, 900, 9); for (const y of [1072, 1130]) g.fillRect(0, y, 900, 3);
  // La plante pousse d'une photo à l'autre
  const h = 120 + n * 95; for (let i = 0; i < 4 + n * 2; i++) { const s = i % 2 ? 1 : -1, y = 900 - h * (i + 1) / (4 + n * 2), l = 62 + n * 7 - i * 3; bout('#4d6b4a', 7, [770, 930], [770 + s * 4, y + 40], [770 + s * 10, y + 20]); g.save(); g.translate(770 + s * 8, y + 22); g.rotate(-s * .55); rond(i % 3 ? '#5f8a5b' : '#4b7550', s * l * .8, 0, l * .85, 21); g.restore(); }
  poly('#b9623f', [708, 925], [832, 925], [812, 1062], [728, 1062]); poly('#cf7650', [700, 905], [840, 905], [836, 940], [704, 940]);
  rond('#0000002e', 450, 1116, v === 'p' ? 150 : 175, 20);
  if (v === 'p') {
    const a = 26 * r; // la tête et les épaules avancent un peu quand la pose est relâchée
    doux('#e9e6e0', [404, 1066], [470, 1062], [540, 1092], [540, 1116], [404, 1116]); doux(jean, [398, 640], [500, 640], [510, 800], [488, 1080], [408, 1080], [402, 860]);
    doux(pli, [424 + a * .6, 250], [486 + a, 250], [482 + a * .7, 350], [418 + a * .4, 350]); doux(haut, [404 + a * .3, 318], [470 + a, 312], [512 + a * .7, 400], [508, 560], [510, 668], [396, 668], [390, 520], [382 + a * .2, 390]);
    bout(peau, 38, [448 + a * .6, 480], [444 + a, 580], [462 + a * 1.6, 676]); rond(peau, 463 + a * 1.6, 688, 21, 27); bout(ombre, 70, [446 + a * .5, 372], [440 + a * .6, 420], [446 + a * .7, 484]);
    g.save(); g.translate(462 + a, 196); g.rotate(r * .1); doux(peau, [-44, -60], [44, -64], [58, -8], [72, 12], [56, 24], [48, 72], [-10, 78], [-48, 20]); doux(cheveux, [-70, -30], [-44, -96], [40, -98], [74, -52], [30, -44], [8, -8], [-6, 34 + n * 12], [-58, 34 + n * 14]); rond(pli, -4, 14, 11, 17); g.restore();
  } else {
    const d = v === 'd' ? -1 : 1, s = 16 * r * d, u = 10 * r * d, m = -118 * d; // s : appui sur une jambe, u : une épaule plus basse
    for (const k of [-1, 1]) { const f = 450 + k * (56 + 10 * r) + (k === d ? 20 * r * d : 0); doux('#e9e6e0', [f - 34, 1062], [f + 34, 1062], [f + 42, 1118], [f - 42, 1118]); }
    const jambe = k => { const f = 450 + k * (56 + 10 * r) + (k === d ? 20 * r * d : 0), t = 450 + s; doux(jean, [t + k * 2, 640], [t + k * 100, 632], [t + k * 104, 780], [f + k * 40, 1086], [f - k * 34, 1086], [t + k * 10, 780]); }; jambe(-1); jambe(1);
    const bras = k => { const y = k === d ? u : -u, e = 450 + k * 112, poche = k * d < 0 && r > .5; if (poche) { bout(peau, 40, [e + k * 22, 478 + y], [e + k * 62, 580], [e + k * 2 + s, 668]); bout('#00000030', 7, [e - k * 26 + s, 662], [e - k * 4 + s, 684], [e + k * 14 + s, 676]); } else { bout(peau, 40, [e + k * 22, 478 + y], [e + k * 34, 580 + y], [e + k * 28, 676 + y]); rond(peau, e + k * 27, 692 + y, 22, 28); } bout(k < 0 ? haut : ombre, 74, [e - k * 12, 368 + y], [e + k * 10, 410 + y], [e + k * 20, 478 + y]); }; bras(-1); bras(1);
    doux(v === 'd' ? peau : pli, [418, 240], [482, 240], [496, 350], [404, 350]); doux(haut, [384, 306 - u * .5], [450, 330], [516, 306 + u * .5], [572, 344 + u], [556, 480], [556 + s, 684], [344 + s, 684], [344, 480], [328, 344 - u]);
    g.save(); trace([[384, 306 - u * .5], [450, 330], [516, 306 + u * .5], [572, 344 + u], [556, 480], [556 + s, 684], [344 + s, 684], [344, 480], [328, 344 - u]]); g.clip(); g.globalAlpha = .55; doux(ombre, [500, 300], [600, 300], [600, 720], [520 + s, 720], [540, 520]); g.globalAlpha = 1; g.restore();
    if (v === 'f') doux(peau, [414, 300], [486, 300], [484, 336], [450, 356], [416, 336]);
    g.save(); g.translate(450 + s * .3, 200); g.rotate(r * .07 * d); for (const k of [-1, 1]) rond(pli, k * 58, 8, 11, 18);
    if (v === 'f') { doux(cheveux, [-72, -30], [-50, -100], [50, -100], [72, -30], [66, 10 + n * 16], [-66, 10 + n * 16]); doux(peau, [-54, -46], [10, -58], [56, -42], [58, 22], [30, 82], [-30, 82], [-58, 22]); doux(cheveux, [-64, -24], [-56, -92], [40, -98], [70, -40], [58, -30], [20, -58], [-38, -36]); } else doux(cheveux, [-74, -30], [-50, -100], [50, -100], [74, -30], [62, 44 + n * 16], [0, 62 + n * 18], [-62, 44 + n * 16]);
    g.restore();
  }
  const jour = g.createLinearGradient(0, 0, 900, 0); jour.addColorStop(0, '#fff0cc2e'); jour.addColorStop(1, '#1b182629'); g.fillStyle = jour; g.fillRect(0, 0, 900, 1200); return c;
}
