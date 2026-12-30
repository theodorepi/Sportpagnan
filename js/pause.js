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

/* Ce que l'appli doit fournir, dans c : today ; done(x) fait ; busy(x) séance en cours, à ne pas toucher ; club(e) entraînement où l'on peut être absent ; back(x) séance retirée qui a encore sa place (saison, séance existante) ; twin(e) même sport déjà noté ce jour-là ; log(x) bilan de cette séance fait ce jour-là sans passer par le planning ; fixe(o) programme calé sur la date d'une course (prepa.js) : il ne recule jamais, ce qui tombe dans la pause est sauté.
   s : { plan, events, prog, paus }, modifié sur place. */
const todo = (s, c, from) => [...s.plan, ...s.events].filter(x => x.date >= from && !c.done(x) && !c.busy(x) && !x.tmp);
const add = (p, x, date) => { if (x.date === date) return; const o = p.mv.find(m => m[0] === x.id); if (o) o[2] = date; else p.mv.push([x.id, x.date, date]); x.date = date; };
const asc = (a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0, back = (p, c) => addDays(p.to, 1) > c.today ? addDays(p.to, 1) : c.today, span = (a, b) => Math.round((kdate(b) - kdate(a)) / DAY);
const shift = (o, p, n) => { if (n > 0) { o.from = addDays(o.from, 7 * n); p.pf[o.id] = (p.pf[o.id] || 0) + n; } };
/* Modèle tout prêt : les séances se suivent, chacune prend la place de la suivante et la fin recule d'autant.
   Programme de la personne : la semaine type ne se défait pas. Il recule d'un nombre entier de semaines, au plus près de la durée de la pause : aucune en dessous de quatre jours, une de quatre à dix.
   Aucune séance dans la pause : rien ne bouge. Ce qui tombe encore dans la pause est sauté. Un programme pas encore commencé attend la reprise, sans rien sauter. Rend les séances sautées. */
function slide(s, p, c) {
  const min = back(p, c), all = todo(s, c, p.from).filter(x => x.pg).sort(asc), skip = new Set();
  for (const o of s.prog) {
    const f = all.filter(x => x.pg === o.id); if (!f.length) continue;
    if (!o.days.length) {
      const neuf = ![...s.plan, ...s.events].some(x => x.pg === o.id && c.done(x)), n = c.fixe?.(o) ? 0 : neuf ? Math.max(0, Math.ceil(span(f[0].date, min) / 7)) : f.some(x => x.date >= p.from && x.date <= p.to) ? Math.round((span(p.from, p.to) + 1) / 7) : 0;
      for (const x of f) { const d = addDays(x.date, 7 * n); if (d >= min) add(p, x, d); else if (n || d <= p.to) skip.add(x); }
      shift(o, p, n); continue;
    }
    const d = f.map(x => x.date).filter(x => x >= min), last = f.at(-1).date, first = f[0].date;
    if (d.length < f.length) for (let z = last >= min ? addDays(last, 1) : min; d.length < f.length; z = addDays(z, 1)) if (o.days.includes(kdate(z).getDay())) d.push(z);
    f.forEach((x, i) => add(p, x, d[i])); shift(o, p, Math.floor(span(first, d[0]) / 7));
  }
  return skip;
}
// Séances sorties du planning, gardées dans la pause pour pouvoir revenir
function drop(s, p, out) { p.pl.push(...s.plan.filter(x => out.has(x))); p.ev.push(...s.events.filter(x => out.has(x))); s.plan = s.plan.filter(x => !out.has(x)); s.events = s.events.filter(x => !out.has(x)); }
function put(s, p, c) {
  Object.assign(p, { pl: [], ev: [], mv: [], pf: {} }); const out = slide(s, p, c);
  for (const x of todo(s, c, p.from).filter(x => x.date <= p.to && !x.pg && x.kind !== 'match')) { if (p.keep && alone(x, c)) { let d = x.date; while (d < back(p, c)) d = addDays(d, 7); add(p, x, d); } else out.add(x); }
  drop(s, p, out); s.paus.push(p);
}
// Séance prévue une seule fois : la seule qui serait perdue, donc la seule qu'on propose de décaler
export const alone = (x, c) => !x.pg && !x.serie && !x.auto && x.kind !== 'match' && !c.club(x);
// Tout ce que la pause a changé revient, sauf ce qui a été fait, déplacé ou supprimé depuis. Une séance retirée ne revient pas si le même sport a été noté ce jour-là : elle ferait doublon
function lift(s, p, c) {
  const by = new Map([...s.plan, ...s.events].map(x => [x.id, x])), prog = new Set(s.prog.map(o => o.id));
  p.mv.forEach(([k, a, b]) => { const x = by.get(k); if (x && x.date === b && !c.done(x) && !c.busy(x)) x.date = a; });
  const ok = x => !by.has(x.id) && (!x.pg || prog.has(x.pg)) && c.back(x) && (x.pg || !c.twin(x));
  s.plan.push(...p.pl.filter(ok)); s.events.push(...p.ev.filter(ok)); s.plan.forEach(x => { if (x.pg && !x.log && x.date >= p.from && x.date < c.today) { const l = c.log(x); if (l) x.log = l; } });
  s.prog.forEach(o => { if (p.pf[o.id]) o.from = addDays(o.from, -7 * p.pf[o.id]); }); s.paus = s.paus.filter(x => x !== p);
}
// Programme refait ou reprogrammé : ses nouvelles dates font foi, les pauses n'ont plus rien à lui rendre
export const forget = (s, o) => { const ids = new Set([...s.plan, ...s.events].filter(x => x.pg === o).map(x => x.id)); s.paus.forEach(p => { delete p.pf[o]; p.pl = p.pl.filter(x => x.pg !== o); p.ev = p.ev.filter(x => x.pg !== o); p.mv = p.mv.filter(m => !ids.has(m[0])); }); };
const touch = (a, b) => a.from <= addDays(b.to, 1) && b.from <= addDays(a.to, 1);
/* Déclare une pause (n : { id, from, to, keep }), ou change celle qui a cet id. Deux pauses qui se touchent n'en font qu'une. n.to vide : la pause disparaît.
   Pause retirée après son début : les séances de programme qui restaient à faire repartent d'aujourd'hui, elles ne retombent pas dans le passé.
   Les pauses qui suivent sont levées puis remises dans l'ordre des dates, pour que chacune parte du bon planning. Rend la pause obtenue. */
export function declare(s, n, c) {
  const old = s.paus.find(p => p.id === n.id), z = n.to && { id: n.id, from: n.from, to: n.to, ...(n.keep && { keep: 1 }) }, gone = new Set(old ? [old] : []);
  if (z) for (let again = true; again;) { again = false; for (const p of s.paus) if (!gone.has(p) && touch(p, z)) { gone.add(p); again = true; if (p.from < z.from) z.from = p.from; if (p.to > z.to) z.to = p.to; } }
  const i = s.paus.findIndex(p => gone.has(p) || z && p.from > z.from), tail = i < 0 ? [] : s.paus.slice(i); [...tail].reverse().forEach(p => lift(s, p, c));
  if (!z && old && old.from < c.today) slide(s, { from: old.from, to: old.to < c.today ? old.to : addDays(c.today, -1), mv: [], pf: {} }, c);
  [...tail.filter(p => !gone.has(p)), ...(z ? [z] : [])].sort((a, b) => a.from < b.from ? -1 : 1).forEach(p => put(s, p, c));
  return z || null;
}
// Programme ajouté ou refait pendant une pause, ou avant : ses séances glissent aussi
export const refit = (s, c) => s.paus.filter(p => p.to >= c.today).sort((a, b) => a.from < b.from ? -1 : 1).forEach(p => { if (todo(s, c, p.from).some(x => x.pg && x.date <= p.to)) drop(s, p, slide(s, p, c)); });

// Copie de travail : l'aperçu passe par les mêmes calculs que la vraie pause
export const copy = s => ({ plan: s.plan.map(x => ({ ...x })), events: s.events.map(x => ({ ...x })), prog: s.prog.map(x => ({ ...x })), paus: structuredClone(s.paus) });
// Ce qui change entre deux états, regroupé pour la lecture
export function compare(a, b, p, c) {
  const l = s => [...s.plan, ...s.events], was = new Map(l(a).map(x => [x.id, x])), now = new Map(l(b).map(x => [x.id, x]));
  const end = (s, o) => l(s).filter(x => x.pg === o.id && !c.done(x) && x.date >= c.today).sort(asc);
  return {
    prog: a.prog.map(o => { const x = end(a, o), y = end(b, o); return { o, next: p && y.find(z => z.date > p.to) || y[0], end: y.at(-1)?.date, was: x.at(-1)?.date, skip: x.filter(z => !now.has(z.id)), moved: y.some(z => was.get(z.id)?.date !== z.date) }; }).filter(x => x.moved || x.skip.length),
    out: l(a).filter(x => !now.has(x.id) && !x.pg).sort(asc), back: l(b).filter(x => !was.has(x.id)).sort(asc),
    mv: l(b).filter(x => !x.pg && was.has(x.id) && was.get(x.id).date !== x.date).map(x => ({ x, from: was.get(x.id).date })).sort((x, y) => asc(x.x, y.x)),
    stay: p ? b.events.filter(e => e.kind === 'match' && !c.done(e) && e.date >= p.from && e.date <= p.to && e.date >= c.today).sort(asc) : [],
  };
}
