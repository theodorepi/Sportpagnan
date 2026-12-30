// Rétrospective d'une année : choisit les images qui ont quelque chose à dire, et rien de plus. Aucun accès à l'écran ici, le dessin est dans retro-images.js.
// Jamais dedans : fréquence cardiaque, poids, mesures, ressenti, noms d'activités, d'adversaires et de lieux. Parcours et photos seulement si la personne les ajoute.
import { DAY, METRICS, addDays, countSets, dkey, dur, kdate, monday, nf, recordsIn, volume, won } from './logic.js';
import { beaten, bounds, recap, weekRuns } from './bilans.js';

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const s = (n, un, pl = un + 's') => `${nf(n, 0)} ${n < 2 ? un : pl}`, tot = (l, f) => l.reduce((n, a) => n + f(a), 0), jour = k => { const d = kdate(k); return `${d.getDate() === 1 ? '1er' : d.getDate()} ${MOIS[d.getMonth()]}`; };
export const temps = min => min < 600 ? [dur(min), 'de sport'] : [nf(min / 60, 0), 'heures de sport'];
const kmTxt = km => km < 10 ? nf(km, 1) : nf(km, 0);
// Les exemples ne comptent que s'il n'y a rien d'autre
export const reels = acts => { const l = acts.filter(a => !(a.l || a.e).demo); return l.length ? l : acts; };
// Du 20 décembre au 31 janvier. Une fois regardée, elle quitte l'accueil, et revient en janvier quand l'année est complète
export function season(acts, today, seen = '') {
  const m = today.slice(5), y = m >= '12-20' ? today.slice(0, 4) : m <= '01-31' ? String(today.slice(0, 4) - 1) : '', k = y && y + (m >= '12-20' ? 'a' : 'b');
  return y && seen !== k && reels(acts).filter(a => a.date.startsWith(y) && a.date <= today).length > 2 ? { y, k, end: m <= '01-31' } : null;
}
// Première et dernière date couvertes : l'année entière si elle a commencé tôt, sinon à partir de la première activité
export function span(list, year, today) {
  const first = list[0].date, from = first < `${year}-01-15` ? `${year}-01-01` : first, to = today < `${year}-12-31` ? today : `${year}-12-31`, days = Math.round((kdate(to) - kdate(from)) / DAY) + 1;
  return { from, to, days, txt: from === to ? `Le ${jour(from)}` : from.slice(5, 7) === to.slice(5, 7) ? `Du ${jour(from).split(' ')[0]} au ${jour(to)}` : `Du ${jour(from)} au ${jour(to)}` };
}
const recTxt = (m, v) => `${nf(v, METRICS[m].d ?? 1)} ${METRICS[m].unit}`;
// x : { exo, spOf, name, sol, tint, logs, events } fournis par l'appli ; opt : { tr, ph } ajoutés à la demande
export function build(all, year, today, x, opt = {}) {
  const b = bounds('year', year), src = reels(all), demo = src.some(a => (a.l || a.e).demo), r = recap(src.filter(a => a.date <= today), b.from, b.to); if (!r.n) return null;
  const list = [...r.list].sort((p, q) => p.date < q.date ? -1 : p.date > q.date ? 1 : p.o - q.o), sp = span(list, year, today), court = sp.days <= 120, sols = r.by.slice(0, 5).map(o => x.sol(o.sp)), t = temps(r.min), out = [], add = (k, alt, o) => out.push({ k, alt, ...o });
  const sport = o => ({ sp: x.sol(o.sp), name: x.name(o.sp), c: x.tint(o.sp) }), run = weekRuns(list.map(a => a.date), sp.to, x.off).best;
  const kick = court ? 'Mon sport en' : 'Mon année de sport', sub = demo ? 'Données d’exemple' : sp.txt;
  add('une', `${kick} ${year}. ${sub}.`, { year, kick, sub, sols });
  if (r.min) add('temps', `${t.join(' ')}, ${s(r.n, 'activité')}, ${s(r.days, 'jour actif', 'jours actifs')}.`, { sp: sols[0], v: t[0], u: t[1], stats: [[nf(r.n, 0), r.n < 2 ? 'activité' : 'activités'], [nf(r.days, 0), r.days < 2 ? 'jour actif' : 'jours actifs'], ...(r.long.min && r.n > 2 ? [[dur(r.long.min), 'la plus longue']] : [])] });
  // Le calendrier : douze colonnes, ou les seules semaines suivies quand il y en a peu
  const parJour = {}; list.forEach(a => { const l = parJour[a.date] ||= []; if (!l.some(z => z.n === a.sp)) l.push({ n: a.sp, sp: x.sol(a.sp), c: x.tint(a.sp) }); });
  if (r.days > 1) add('jours', `${s(r.days, 'jour actif', 'jours actifs')} sur ${nf(sp.days, 0)}.`, { year, n: r.days, sub: `sur ${nf(sp.days, 0)}`, by: parJour, from: sp.days < 8 ? sp.from : court ? monday(sp.from) : b.from, to: sp.to, start: sp.from, court, leg: r.by.slice(0, 6).map(sport) });
  if (r.by.length > 1 && r.min) { const l = r.by.filter(o => o.min).slice(0, r.by.length > 6 ? 5 : 6); if (l.length > 1) add('sports', `${s(r.by.length, 'sport')} : ${l.map(o => `${x.name(o.sp)} ${dur(o.min)}`).join(', ')}.`, { n: r.by.length, rows: l.map(o => ({ ...sport(o), min: o.min, v: o.min < 600 ? dur(o.min) : `${nf(o.min / 60, 0)} h`, d: `${nf(o.n, 0)} fois` })), more: r.by.length - l.length }); }
  // Distance
  const ks = list.filter(a => a.e?.km > 0), km = tot(ks, a => a.e.km), kb = r.by.filter(o => o.km).sort((p, q) => q.km - p.km);
  if (km >= 1) {
    const top = ks.reduce((p, q) => q.e.km > p.e.km ? q : p), up = tot(ks, a => a.e.dp || 0), courbe = ks.length > 5 && sp.days > 40; let c = 0; const pts = [[0, 0]]; ks.forEach(a => { const d = Math.round((kdate(a.date) - kdate(sp.from)) / DAY); c += a.e.km; pts.push([d / (sp.days - 1 || 1), c / km]); }); pts.push([1, 1]);
    add('dist', `${kmTxt(km)} kilomètres.`, { sp: x.sol(kb[0].sp), v: kmTxt(km), u: km < 2 ? 'kilomètre' : 'kilomètres', sub: kb.length > 1 ? kb.slice(0, 3).map(o => `${x.name(o.sp)} ${kmTxt(o.km)}`).join(', ') : x.name(kb[0].sp), pts: courbe ? pts : null, seul: ks.length < 2, bars: courbe ? null : ks.slice(-12).map(a => a.e.km / top.e.km), ax: [jour(sp.from), jour(sp.to)], stats: [...(ks.length > 1 ? [[`${kmTxt(top.e.km)} km`, 'la plus longue']] : []), ...(up >= 100 ? [[`${nf(up, 0)} m`, 'de dénivelé']] : [])] });
  }
  if (opt.tr?.length) add('traces', `${s(opt.tr.length, 'parcours', 'parcours')}.`, { n: opt.tr.length, l: opt.tr.slice(-35) });
  // Muscu : les exercices les plus faits, avec leur meilleure charge
  const gym = list.filter(a => a.l), kg = tot(gym, a => volume(a.l, x.exo)), sets = tot(gym, a => countSets(a.l));
  if (sets >= 3) {
    const e = {}; gym.forEach(a => a.l.items.forEach(i => { const w = i.sets.filter(z => !z.k); if (!w.length || x.exo(i.ex).gone) return; const o = e[i.ex] ||= { id: i.ex, n: 0, a: 0, b: 0 }; o.n += w.length; w.forEach(z => { o.a = Math.max(o.a, z.a || 0); o.b = Math.max(o.b, z.b || 0); }); }));
    const l = Object.values(e).sort((p, q) => q.n - p.n).map(o => ({ ...o, e: x.exo(o.id) })), bar = l.filter(o => o.e.type === 'kg' && o.e.equip?.includes('barre') && o.a > 20).sort((p, q) => q.a - p.a)[0];
    const v = kg >= 1e4 ? [nf(kg / 1000, kg < 1e5 ? 1 : 0), 'tonnes soulevées'] : kg ? [nf(kg, 0), 'kilos soulevés'] : [nf(sets, 0), sets < 2 ? 'série' : 'séries'];
    add('muscu', `${v.join(' ')} en ${s(gym.length, 'séance')} de muscu.`, { v: v[0], u: v[1], sub: `en ${s(gym.length, 'séance')} de muscu`, bar: bar?.a || 0, rows: l.slice(0, 4).map(o => [o.e.name, ['kg', 'pc', 'secl'].includes(o.e.type) && o.a ? `${nf(o.a, 1)} kg` : s(o.n, 'série')]) });
  }
  // Records : du point de départ au meilleur de l'année. L'estimation de charge maximale n'est pas montrée, elle n'a pas été faite
  let n = 0; const rec = {}, spo = {}, evs = {};
  for (const a of list) {
    if (a.l) { const q = recordsIn(x.logs, a.l, x.exo); n += q.length; q.filter(z => !['e1', 'bw1'].includes(z.m)).forEach(z => { const k = z.ex + z.m, o = rec[k]; if (o) { o.to = z.to; o.n++; } else rec[k] = { ex: z.ex, m: z.m, from: z.from, to: z.to, n: 1 }; }); }
    else { const m = x.spOf(a.sp), q = beaten(evs[a.sp] ||= x.evs(a.sp), a.e, m); n += q.length; q.forEach(z => { const k = a.sp + ' ' + z.k, o = spo[k]; if (o) o[2] = x.recV(z, m); else spo[k] = [`${x.name(a.sp)}, ${z.name[0].toLowerCase()}${z.name.slice(1)}`, x.recV(z.from, m), x.recV(z, m)]; }); }
  }
  const best = Object.values(Object.values(rec).filter(z => z.from > 0).map(z => ({ ...z, g: METRICS[z.m].low ? z.from / z.to : z.to / z.from })).sort((p, q) => q.g - p.g).reduce((o, z) => { const y = o[z.ex]; if (!y || (y.m === 'reps' && z.m !== 'reps')) o[z.ex] = z; return o; }, {})).sort((p, q) => (p.m === 'reps') - (q.m === 'reps') || q.g - p.g).slice(0, 5);
  // Muscu et autres sports se partagent les cinq lignes
  const la = best.map(z => [x.exo(z.ex).name, nf(z.from, METRICS[z.m].d ?? 1), recTxt(z.m, z.to)]), lb = Object.values(spo).filter(z => z[1] !== z[2]), nb = Math.min(lb.length, Math.max(2, 5 - la.length)), rows = [...la.slice(0, 5 - nb), ...lb.slice(0, nb)];
  if (n && (rows.length || n > 2)) add('records', `${s(n, 'record battu', 'records battus')}.`, { n, rows });
  // Mois et jour préférés : seulement avec assez de recul, et un vrai premier
  const mo = Array.from({ length: 12 }, (_, i) => { const l = list.filter(a => +a.date.slice(5, 7) === i + 1), y = {}; l.forEach(a => { y[a.sp] = (y[a.sp] || 0) + a.min; }); return { min: tot(l, a => a.min), sp: x.sol(Object.entries(y).sort((p, q) => q[1] - p[1])[0]?.[0] || r.by[0].sp) }; }), mx = mo.reduce((p, q, i) => q.min > mo[p].min ? i : p, 0);
  if (!court && mo.filter(m => m.min).length > 2) add('mois', `${MOIS[mx]}, le plus gros mois : ${dur(mo[mx].min)}.`, { v: MOIS[mx][0].toUpperCase() + MOIS[mx].slice(1), sub: `Le plus gros mois : ${mo[mx].min < 600 ? dur(mo[mx].min) : `${nf(mo[mx].min / 60, 0)} heures`}`, l: mo.map(m => ({ h: m.min / mo[mx].min, sp: m.sp })), best: mx });
  const wd = Array(7).fill(0); Object.keys(parJour).forEach(d => { wd[(kdate(d).getDay() + 6) % 7]++; }); const w = Math.max(...wd), wi = wd.indexOf(w);
  if (r.days > 11 && wd.filter(v => v === w).length === 1) add('rythme', `Jour préféré : le ${JOURS[wi]}, ${w} fois.${run > 2 ? ` ${run} semaines d’affilée.` : ''}`, { v: JOURS[wi][0].toUpperCase() + JOURS[wi].slice(1), sub: `Le jour préféré : ${nf(w, 0)} fois`, l: wd.map(v => v / w), nb: wd, best: wi, stats: run > 2 ? [[nf(run, 0), 'semaines d’affilée']] : [] });
  // Rencontres, dans l'ordre. Le sport qui en compte le plus
  const ms = r.by.map(o => ({ o, l: list.filter(a => a.sp === o.sp && a.e?.kind === 'match').map(a => won(a.e.res)).filter(v => v !== null) })).sort((p, q) => q.l.length - p.l.length)[0], g = ms.l.filter(v => v > 0).length;
  if (ms.l.length > 2 && g) add('match', `${s(g, 'victoire')} sur ${ms.l.length} en ${x.name(ms.o.sp)}.`, { sp: x.sol(ms.o.sp), n: g, u: g < 2 ? 'victoire' : 'victoires', sub: `sur ${ms.l.length} rencontres, ${x.name(ms.o.sp)}`, l: ms.l, nul: ms.l.includes(0) });
  if (opt.ph?.length) add('photos', `${s(opt.ph.length, 'photo')}.`, { year, ids: opt.ph.slice(0, 6) });
  add('fin', `${year} : ${t.join(' ')}, ${s(r.n, 'activité')}.`, { year, sub, sols, rows: [[t[0], t[1]], [nf(r.n, 0), r.n < 2 ? 'activité' : 'activités'], [nf(r.days, 0), r.days < 2 ? 'jour actif' : 'jours actifs'], ...(km >= 1 ? [[kmTxt(km), km < 2 ? 'kilomètre' : 'kilomètres']] : []), ...(n ? [[nf(n, 0), n < 2 ? 'record battu' : 'records battus']] : []), ...(run > 2 ? [[nf(run, 0), 'semaines d’affilée']] : [])].slice(0, 6) });
  return out;
}
// Ce que la personne peut ajouter : ses parcours, ses photos
export const extras = (acts, year) => { const l = reels(acts).filter(a => a.date.startsWith(year)); return { tr: l.filter(a => a.e?.tr).reverse(), ph: l.flatMap(a => (a.l || a.e).ph || []) }; };
