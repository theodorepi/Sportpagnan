// S'entraîner ensemble, sans serveur : une invitation et sa réponse tiennent chacune dans un lien. Aucun accès à l'écran ici.
// Répondre par un lien est facultatif : le prénom écrit par celui qui invite (`a`) suffit pour voir avec qui on s'entraîne.
// Champ facultatif `rv` d'une séance prévue. Chez celui qui invite : { id, pl lieu, a prénoms invités, s dernier horaire envoyé, r : [{ p personne, n prénom, y vient, d et h jour et heure acceptés, at }] }.
// Chez l'invité : { id, p et n qui invite, pl, d, h : jour et heure du rendez-vous, at }.
// Une réponse vaut pour un jour et une heure : si la séance bouge, l'ami est « à prévenir » jusqu'à l'envoi du nouvel horaire.
// Le lieu ne part que dans l'invitation : ni dans le message, ni dans la réponse, ni dans l'agenda, ni sur une image.
import { SPORTS } from './sports.js';

export const MAX = 30;
const ident = x => typeof x === 'string' && /^[a-z0-9-]{4,40}$/.test(x), obj = o => !!o && typeof o === 'object' && !Array.isArray(o);
export const okDay = d => typeof d === 'string' && /^20\d\d-\d\d-\d\d$/.test(d) && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
export const okHour = h => typeof h === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(h);
// Sans caractère de contrôle, ni invisible, ni qui renverse le sens de lecture
export const clean = (s, n) => typeof s === 'string' ? [...s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/\s+/g, ' ').trim()].slice(0, n).join('').trim() : '';
const time = t => typeof t === 'number' && t >= 0 && t < 1e14, num = (x, a, b) => typeof x === 'number' && x >= a && x <= b, word = (s, n) => typeof s === 'string' && s.length <= n * 2;
export const okRdv = v => obj(v) && ident(v.id) && (v.pl === undefined || word(v.pl, 80)) && (v.a === undefined || word(v.a, 60)) && (v.s === undefined || word(v.s, 20)) && (v.p === undefined
  ? Array.isArray(v.r) && v.r.length <= MAX && v.r.every(x => obj(x) && ident(x.p) && word(x.n, 30) && [0, 1].includes(x.y) && okDay(x.d) && okHour(x.h) && time(x.at))
  : ident(v.p) && word(v.n, 30) && okDay(v.d) && okHour(v.h) && time(v.at));

// ---------- Liens. o vient d'ailleurs : tout est recopié champ par champ
export const invite = ({ id, d, h, p, n, pl, at, mn, s, f }) => ({ v: 1, k: 'r', id, d, h, p, n, at, mn, ...(pl && { w: pl }), ...(s ? { s } : { f }) });
export const answer = ({ id, d, h, p, n, y, at }) => ({ v: 1, k: 'y', id, d, h, p, n, y, at });
// lire(s) contrôle une séance et sport(m) un sport ajouté à la main, voir partage.js
export function fromLink(o, lire, sport, now = Date.now()) {
  if (!obj(o) || o.v !== 1 || !ident(o.id) || !ident(o.p) || !okDay(o.d) || !okHour(o.h) || !time(o.at)) return null;
  const b = { k: o.k, id: o.id, d: o.d, h: o.h, p: o.p, n: clean(o.n, 30), at: Math.min(o.at, now) };
  if (o.k === 'y') return [0, 1].includes(o.y) ? { ...b, y: o.y } : null;
  if (o.k !== 'r') return null;
  const pl = clean(o.w, 80), r = { ...b, ...(pl && { pl }), mn: num(o.mn, 1, 1440) ? Math.round(o.mn) : 60 };
  if (o.s !== undefined) { const s = lire(o.s); return s && ['s', 'g'].includes(s.k) ? { ...r, s } : null; }
  if (!obj(o.f)) return null; const m = sport(o.f.m); if (!m && !SPORTS.some(x => x.id === o.f.sp)) return null;
  return { ...r, f: { sp: m ? '' : o.f.sp, min: r.mn, ...(num(o.f.km, .01, 1000) && { km: o.f.km }), ...(m && { m }) } };
}

// ---------- Réponses reçues. x : la séance prévue
const slot = (a, x) => a.d === x.date && a.h === (x.h || '');
// Reprend une réponse. La plus récente de chaque personne compte, une réponse plus ancienne ne change rien
export function merge(rv, a) {
  const { p, n, y, d, h, at } = a, new1 = { p, n, y, d, h, at }, i = rv.r.findIndex(z => z.p === p);
  if (i < 0) { if (rv.r.length >= MAX) return false; rv.r.push(new1); return true; }
  if (at <= rv.r[i].at) return false; rv.r[i] = new1; return true;
}
// Les réponses et les prénoms écrits à la main sont la même liste : une réponse sans prénom prend le premier prénom qui n'a pas répondu
const first = n => n.toLowerCase().split(' ')[0];
export function named(v) {
  const said = v.r.filter(a => a.n).map(a => first(a.n)), left = (v.a || '').split(/\s*[,&+]\s*|\s+et\s+/).filter(n => n && !said.includes(first(n)));
  return { r: v.r.map(a => a.n ? a : { ...a, n: left.shift() || '' }), left };
}
export const sent = x => `${x.date} ${x.h || ''}`;
// Qui vient, qui est à prévenir d'un changement, qui ne peut pas. Une fois la séance faite, seul le jour compte : l'heure notée est celle du vrai départ
export function people(x, done) {
  const v = x?.rv, o = { yes: [], old: [], no: [] }; if (!v) return o;
  if (v.p) { (done ? v.d === x.date : slot(v, x)) ? o.yes.push(v.n) : o.old.push(v.n); return o; }
  const { r, left } = named(v), told = done ? v.s?.startsWith(x.date) : v.s === sent(x); r.forEach(a => (a.y ? told || (done ? a.d === x.date : slot(a, x)) ? o.yes : o.old : o.no).push(a.n));
  left.forEach(n => (told || !v.s ? o.yes : o.old).push(n)); return o;
}
export const list = l => { const n = l.map(x => x || 'un ami'); return n.length > 3 ? `${n.slice(0, 2).join(', ')} et ${n.length - 2} autres` : n.length > 1 ? `${n.slice(0, -1).join(', ')} et ${n.at(-1)}` : n[0] || ''; };
// Passé : la séance a eu le temps d'être faite. Heure du téléphone, comme partout dans l'appli
export const over = (d, h, mn, now = Date.now()) => { const [y, m, j] = d.split('-'), [a, b] = (h || '23:59').split(':'); return +new Date(y, m - 1, j, a, b) + Math.max(60, mn || 0) * 6e4 < now; };
