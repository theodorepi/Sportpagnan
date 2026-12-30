// Pause déclarée (S.paus) : ce qu'elle change au planning, comment tout remettre, et ce qu'elle excuse. Aucun accès à l'écran ici.
// { id, from, to (compris), keep séances isolées décalées, pl et ev : ce qui a été retiré, mv : [id, date d'avant, date d'après], pf : semaines ajoutées au départ des programmes }
// Pas de raison demandée : elle ne changerait rien, et « malade » serait une donnée de santé de plus à protéger.
import { DAY, addDays, kdate, monday } from './logic.js';
const day = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(kdate(d)), id = x => typeof x === 'string' && /^[a-z0-9-]+$/.test(x), arr = Array.isArray;
export const okPause = p => !!p && id(p.id) && day(p.from) && day(p.to) && p.from <= p.to && arr(p.pl) && arr(p.ev) && [...p.pl, ...p.ev].every(x => !!x && id(x.id) && day(x.date)) && p.pl.every(x => typeof x.tpl === 'string') && arr(p.mv) && p.mv.every(m => arr(m) && m.length === 3 && id(m[0]) && day(m[1]) && day(m[2])) && !!p.pf && typeof p.pf === 'object' && Object.values(p.pf).every(Number.isInteger);
export const on = (l, d) => l.find(p => d >= p.from && d <= p.to);
// Jours de pause entre deux dates, la seconde exclue
export const count = (l, from, to) => l.reduce((n, p) => { const a = p.from > from ? p.from : from, b = p.to < to ? addDays(p.to, 1) : to; return n + (b > a ? Math.round((kdate(b) - kdate(a)) / DAY) : 0); }, 0);
// Une semaine sans rien est excusée si la pause en prend au moins quatre jours : en dessous, il restait le temps d'une séance
export const spare = l => w => count(l, w, addDays(w, 7)) > 3;

/* Ce que l'appli doit fournir, dans c : today ; done(x) fait ; busy(x) séance en cours, à ne pas toucher ; club(e) entraînement où l'on peut être absent ; back(e) entraînement de saison encore d'actualité.
   s : { plan, events, prog, paus }, modifié sur place. */
const todo = (s, c, from) => [...s.plan, ...s.events].filter(x => x.date >= from && !c.done(x) && !c.busy(x) && !x.tmp);
const add = (p, x, date) => { if (x.date === date) return; const o = p.mv.find(m => m[0] === x.id); if (o) o[2] = date; else p.mv.push([x.id, x.date, date]); x.date = date; };
/* Les séances d'un programme gardent leur ordre et leurs jours : chacune prend la place de la suivante, et la fin recule d'autant.
   Modèle : toutes les séances se suivent. Programme de la personne : chaque jour de la semaine a sa file, pour que la sortie longue du dimanche reste un dimanche. */
function slide(s, p, c) {
  const min = addDays(p.to, 1) > c.today ? addDays(p.to, 1) : c.today, all = todo(s, c, p.from).filter(x => x.pg).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
  for (const o of s.prog) {
    const files = {}, back = []; all.filter(x => x.pg === o.id).forEach(x => { (files[o.days.length ? '' : kdate(x.date).getDay()] ||= []).push(x); });
    for (const k in files) {
      const f = files[k], days = k ? [+k] : o.days, d = f.map(x => x.date).filter(x => x >= min), last = f.at(-1).date, first = f[0].date;
      if (d.length < f.length) for (let z = last >= min ? addDays(last, 1) : min; d.length < f.length; z = addDays(z, 1)) if (days.includes(kdate(z).getDay())) d.push(z);
      f.forEach((x, i) => add(p, x, d[i])); back.push(Math.floor((kdate(d[0]) - kdate(first)) / DAY / 7 + .02));
    }
    const n = back.length ? Math.min(...back) : 0; if (n > 0) { o.from = addDays(o.from, 7 * n); p.pf[o.id] = (p.pf[o.id] || 0) + n; }
  }
}
function put(s, p, c) {
  Object.assign(p, { pl: [], ev: [], mv: [], pf: {} }); slide(s, p, c);
  const min = addDays(p.to, 1) > c.today ? addDays(p.to, 1) : c.today, l = todo(s, c, p.from).filter(x => x.date <= p.to && !x.pg && x.kind !== 'match'), out = new Set();
  for (const x of l) { if (p.keep && alone(x, c)) { let d = x.date; while (d < min) d = addDays(d, 7); add(p, x, d); } else out.add(x); }
  p.pl = s.plan.filter(x => out.has(x)); p.ev = s.events.filter(x => out.has(x)); s.plan = s.plan.filter(x => !out.has(x)); s.events = s.events.filter(x => !out.has(x)); s.paus.push(p);
}
// Séance prévue une seule fois : la seule qui serait perdue, donc la seule qu'on propose de décaler
export const alone = (x, c) => !x.pg && !x.serie && !x.auto && x.kind !== 'match' && !c.club(x);
// Tout ce que la pause a changé revient, sauf ce qui a été fait, déplacé ou supprimé depuis
function lift(s, p, c) {
  const by = new Map([...s.plan, ...s.events].map(x => [x.id, x]));
  p.mv.forEach(([k, a, b]) => { const x = by.get(k); if (x && x.date === b && !c.done(x) && !c.busy(x)) x.date = a; });
  s.plan.push(...p.pl.filter(x => !by.has(x.id))); s.events.push(...p.ev.filter(x => !by.has(x.id) && (!x.auto || c.back(x))));
  s.prog.forEach(o => { if (p.pf[o.id]) o.from = addDays(o.from, -7 * p.pf[o.id]); }); s.paus = s.paus.filter(x => x !== p);
}
const touch = (a, b) => a.from <= addDays(b.to, 1) && b.from <= addDays(a.to, 1);
/* Déclare une pause (n : { id, from, to, keep }), ou change celle qui a cet id. Deux pauses qui se touchent n'en font qu'une. n.to vide : la pause disparaît.
   Les pauses posées après sont levées puis remises, pour que chacune parte du bon planning. Rend la pause obtenue. */
export function declare(s, n, c) {
  const old = s.paus.find(p => p.id === n.id), z = n.to && { id: n.id, from: n.from, to: n.to, ...(n.keep && { keep: 1 }) }, gone = new Set(old ? [old] : []);
  if (z) for (let again = true; again;) { again = false; for (const p of s.paus) if (!gone.has(p) && touch(p, z)) { gone.add(p); again = true; if (p.from < z.from) z.from = p.from; if (p.to > z.to) z.to = p.to; } }
  const i = s.paus.findIndex(p => gone.has(p)), tail = i < 0 ? [] : s.paus.slice(i); [...tail].reverse().forEach(p => lift(s, p, c));
  tail.filter(p => !gone.has(p)).forEach(p => put(s, p, c)); if (z) put(s, z, c); return z || null;
}
// Programme ajouté ou refait pendant une pause, ou avant : ses séances glissent aussi
export const refit = (s, c) => s.paus.filter(p => p.to >= c.today).sort((a, b) => a.from < b.from ? -1 : 1).forEach(p => { if (todo(s, c, p.from).some(x => x.pg && x.date <= p.to)) slide(s, p, c); });

// Copie de travail : l'aperçu passe par les mêmes calculs que la vraie pause
export const copy = s => ({ plan: s.plan.map(x => ({ ...x })), events: s.events.map(x => ({ ...x })), prog: s.prog.map(x => ({ ...x })), paus: structuredClone(s.paus) });
// Ce qui change entre deux états, regroupé pour la lecture
export function compare(a, b, p, c) {
  const l = s => [...s.plan, ...s.events], was = new Map(l(a).map(x => [x.id, x])), now = new Map(l(b).map(x => [x.id, x])), asc = (x, y) => x.date < y.date ? -1 : x.date > y.date ? 1 : 0;
  const end = (s, o) => l(s).filter(x => x.pg === o.id && !c.done(x) && x.date >= c.today).sort(asc);
  return {
    prog: a.prog.map(o => { const x = end(a, o), y = end(b, o); return { o, next: y[0], end: y.at(-1)?.date, was: x.at(-1)?.date, moved: y.some(z => was.get(z.id)?.date !== z.date) }; }).filter(x => x.moved),
    out: l(a).filter(x => !now.has(x.id)).sort(asc), back: l(b).filter(x => !was.has(x.id)).sort(asc),
    mv: l(b).filter(x => !x.pg && was.has(x.id) && was.get(x.id).date !== x.date).map(x => ({ x, from: was.get(x.id).date })).sort((x, y) => asc(x.x, y.x)),
    stay: p ? b.events.filter(e => e.kind === 'match' && !c.done(e) && e.date >= p.from && e.date <= p.to && e.date >= c.today).sort(asc) : [],
  };
}
