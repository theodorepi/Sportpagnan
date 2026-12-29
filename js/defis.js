// Défis entre amis, sans serveur. Tout le défi tient dans un lien : sa règle et les derniers résultats connus de chacun.
// En ouvrant le lien d'un ami, on garde pour chaque personne le résultat le plus récent. Les résultats sont déclaratifs.
// Un défi : id, sp ('' : tous les sports), m (mesure), d (distance en km), ex et xm (exercice et ce qu'on y mesure), n (intitulé libre), u et lo (unité, le plus petit gagne),
// t (valeur à atteindre, 0 : le meilleur gagne), f et to (dates), my (résultat saisi à la main), r : [{ p : personne, n : prénom, v, at }]
import { EXOS } from './exos.js';
import { SPORTS } from './sports.js';
import { METRICS, bodyAt, dkey, historyOf } from './logic.js';

export const M = { n: 'Nombre de séances', min: 'Temps de sport', km: 'Distance', dp: 'Dénivelé', t: 'Meilleur temps', ex: 'Un exercice', free: 'Autre chose' };
export const UNITS = ['reps', 'temps', 'points', 'kg', 'km', 'm'];
export const metrics = s => !s ? ['n', 'min', 'free'] : s.id === 'muscu' ? ['ex', 'n', 'min', 'free'] : s.k === 'dist' ? ['km', 't', ...(s.up ? ['dp'] : []), 'n', 'min', 'free'] : ['n', 'min', 'free'];
export const DISTS = s => s.m ? [.05, .1, .2, .4, .8, 1.5] : s.pace === 'km' ? [1, 3, 5, 10, 21.0975, 42.195] : [5, 10, 20, 40, 100];
export const low = d => d.m === 't' || (d.m === 'free' && !!d.lo) || (d.m === 'ex' && !!METRICS[d.xm]?.low);
export const isTime = d => d.m === 't' || (d.m === 'free' && d.u === 'temps') || (d.m === 'ex' && METRICS[d.xm]?.unit === 's');
const day = x => typeof x === 'string' && /^20\d\d-\d\d-\d\d$/.test(x) && !Number.isNaN(Date.parse(x));
// Mon résultat, calculé avec ce qui est noté entre les deux dates. 0 : rien pour l'instant
export function mine(d, acts, logs) {
  if (d.m === 'free') return d.my || 0; const inn = x => x >= d.f && x <= d.to;
  if (d.m === 'ex') { const v = historyOf(logs, d.ex).filter(h => inn(dkey(h.t))).map(h => METRICS[d.xm].f(h.work, bodyAt(h.t))).filter(x => x > 0); return v.length ? (low(d) ? Math.min : Math.max)(...v) : 0; }
  const l = acts.filter(a => inn(a.date) && (!d.sp || a.sp === d.sp));
  if (d.m === 't') { const v = l.map(a => a.e).filter(e => e?.km >= d.d * .98 && e.km <= d.d * 1.1 && e.min > 0).map(e => e.min / e.km * d.d * 60); return v.length ? Math.round(Math.min(...v)) : 0; }
  return Math.round((d.m === 'n' ? l.length : l.reduce((n, a) => n + ((d.m === 'min' ? a.min : a.e?.[d.m]) || 0), 0)) * 100) / 100;
}
export const reached = (d, v) => d.t > 0 && v > 0 && (low(d) ? v <= d.t : v >= d.t);
// Classement : ceux qui n'ont rien à la fin, ex aequo au même rang
export function rank(d) { const l = [...d.r].sort((a, b) => !a.v - !b.v || (low(d) ? a.v - b.v : b.v - a.v) || a.at - b.at); let k = 0; return l.map((x, i) => { if (!i || x.v !== l[i - 1].v) k = i + 1; return { ...x, k: x.v ? k : 0 }; }); }
export const part = (d, v, best) => !v ? 0 : Math.min(1, d.t ? low(d) ? d.t / v : v / d.t : !best ? 0 : low(d) ? best / v : v / best);
// Met mon résultat à jour, puis dit s'il a changé
export function put(d, p, n, v, at) { const x = d.r.find(y => y.p === p); if (x && x.v === v && x.n === n) return false; if (x) Object.assign(x, { n, v, at }); else d.r.push({ p, n, v, at }); return true; }
// Reprend les résultats des autres. Le mien ne vient jamais d'un lien
export function merge(d, r, me) { const out = []; r.forEach(x => { if (x.p === me) return; const y = d.r.find(z => z.p === x.p); if (!y) { d.r.push(x); out.push(x.n); } else if (x.at > y.at) { if (x.v !== y.v) out.push(x.n); Object.assign(y, x); } }); return out; }

const KEYS = ['id', 'sp', 'm', 'd', 'ex', 'xm', 'n', 'u', 'lo', 't', 'f', 'to'];
export const forLink = (d, sport) => ({ v: 1, k: 'd', ...Object.fromEntries(KEYS.filter(k => d[k]).map(k => [k, d[k]])), ...(sport && { sn: sport }), r: d.r.map(x => [x.p, x.n, x.v, x.at]) });
const str = (s, n) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n) : '', num = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b, ident = x => typeof x === 'string' && /^[a-z0-9-]{4,40}$/.test(x);
export const okDefi = d => !!d && ident(d.id) && typeof d.sp === 'string' && /^[a-z0-9-]{0,40}$/.test(d.sp) && Object.hasOwn(M, d.m) && day(d.f) && day(d.to) && d.f <= d.to && (d.t === undefined || num(d.t, 0, 1e7)) && (d.my === undefined || num(d.my, 0, 1e7)) &&
  (d.m !== 't' || num(d.d, .01, 1000)) && (d.m !== 'ex' || (EXOS.some(e => e.id === d.ex) && Object.hasOwn(METRICS, d.xm))) && (d.m !== 'free' || (str(d.n, 80) !== '' && UNITS.includes(d.u))) &&
  Array.isArray(d.r) && d.r.length <= 60 && d.r.every(x => !!x && ident(x.p) && typeof x.n === 'string' && x.n.length <= 30 && num(x.v, 0, 1e7) && num(x.at, 0, 1e14));
// Défi reçu : vérifié champ par champ. Un sport ajouté à la main chez l'ami ne peut pas être suivi ici, le défi passe en saisie libre
export function fromLink(o, now = Date.now()) {
  if (!o || o.v !== 1 || o.k !== 'd' || !Array.isArray(o.r)) return null;
  const known = !o.sp || o.sp === 'muscu' || SPORTS.some(s => s.id === o.sp), free = o.m === 'free';
  const d = { id: o.id, sp: o.sp || '', m: o.m, f: o.f, to: o.to, t: o.t || 0, ...(o.m === 't' && { d: o.d }), ...(o.m === 'ex' && { ex: o.ex, xm: o.xm }), ...(free && { n: str(o.n, 80), u: o.u, ...(o.lo && { lo: 1 }) }), r: o.r.map(x => Array.isArray(x) ? { p: x[0], n: str(x[1], 30) || 'Sans nom', v: x[2], at: Math.min(x[3], now) } : null) };
  if (!known) { d.sp = ''; if (!free) return null; }
  return okDefi(d) ? d : null;
}
