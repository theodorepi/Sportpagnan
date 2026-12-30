// Records et leur histoire : chaque fois qu'un record a été battu, ceux qui comptent le plus, et la prochaine marche. Aucun accès à l'écran.
// Un record : { id, disc, k sorte, name, u unité, low (le plus petit gagne), steps [{ v, b, d jour, log | ev }] du premier au plus récent, n fois pratiqué, n12 fois en 12 semaines, last dernier jour }
import { DAY, addDays, dkey, e1rm, historyOf, isSec, kdate, monday } from './logic.js';
import { bests, extras, secs } from './bilans.js';
import { gradeRank } from './seances.js';

const days = (a, b) => Math.round((kdate(b) - kdate(a)) / DAY);
// Garde les valeurs qui battent toutes celles d'avant. l : [{ v, b, d, … }] dans l'ordre du temps ; b départage deux valeurs égales
export function marches(l, low = false) {
  const out = []; let m = null;
  for (const x of l) if (x.v > 0 && (!m || (low ? x.v < m.v - 1e-9 : x.v > m.v + 1e-9) || (Math.abs(x.v - m.v) < 1e-9 && !low && (x.b || 0) > (m.b || 0)))) {
    // Plusieurs mieux le même jour : une seule marche, la dernière
    if (m?.d === x.d) out.pop(); out.push(m = x);
  }
  return out;
}
const fini = (r, dates, today) => { const from = addDays(today, -84), j = [...new Set(dates)].sort(); return { ...r, n: j.length, n12: j.filter(d => d >= from).length, last: j.at(-1) || '' }; };

// ---------- Exercices : la charge, les répétitions, le temps, la mesure ou le chrono, puis le lest à part
const U = { kg: 'kg', cm: 'cm', cht: 'chr', sec: 'sec', secl: 'sec', pc: 'reps', rep: 'reps' };
export function ofExo(logs, e, today) {
  const h = historyOf(logs, e.id), a = ['kg', 'cm', 'cht'].includes(e.type), out = [], j = h.map(x => dkey(x.t));
  const of = (f, o) => h.flatMap(x => x.work.map(s => ({ v: s[f] || 0, b: s[o] || 0, d: dkey(x.t), log: x.log })));
  const base = { disc: e.cat, name: e.name, ex: e.id }, all = h.flatMap(x => x.work.map(s => ({ e: e1rm(s), d: dkey(x.t) })));
  const s1 = marches(a ? of('a', 'b') : of('b', 'a'), e.type === 'cht');
  if (s1.length) out.push(fini({ ...base, id: 'x.' + e.id, k: 'ex', u: U[e.type], low: e.type === 'cht', steps: s1, ...(e.type === 'kg' && { e1: Math.max(...all.map(x => x.e)), e12: Math.max(0, ...all.filter(x => x.d >= addDays(today, -84)).map(x => x.e)) }) }, j, today));
  if (e.type === 'pc' || e.type === 'secl') { const s2 = marches(of('a', 'b').filter(x => x.b > 0)); if (s2.length) out.push(fini({ ...base, id: 'l.' + e.id, k: 'lest', u: 'lest', sec: isSec(e.type), name: `${e.name} avec lest`, steps: s2 }, h.filter(x => x.work.some(s => s.a > 0)).map(x => dkey(x.t)), today)); }
  return out;
}

// ---------- Sports. es : activités faites de ce sport, dans l'ordre du temps
export function ofSport(es, s, today) {
  const by = {}, j = es.map(e => e.date), out = [], add = (k, name, u, low, l, x) => { const steps = marches(l, low); if (steps.length) out.push(fini({ id: `s.${s.id}.${k}`, disc: s.id, k, name, u, low, steps, ...x }, j, today)); };
  const mk = es.filter(e => extras([e], s).mark);
  if (mk.length && s.id === 'hyrox') add('mark', 'Meilleur temps', 's', true, mk.map(e => ({ v: secs(e.gr), txt: e.gr, d: e.date, ev: e.id })));
  else if (mk.length) { const st = []; for (const e of mk) if (!st.length || extras([st.at(-1), e], s).mark === e) st.push(e); add('mark', s.mark, 'txt', false, st.map((e, i) => ({ v: i + 1, txt: e.gr, d: e.date, ev: e.id }))); }
  for (const e of es) for (const b of bests([e], s)) (by[b.k] ||= { ...b, l: [] }).l.push({ v: b.v, d: e.date, ev: e.id, ...(b.u === 'gr' && { txt: e.gr }), ...(b.k[0] === 't' && { km: e.km }) });
  bests(es, s).forEach(b => add(b.k, b.name, b.u, b.u === 's', by[b.k].l, { route: s.pace === 'km' }));
  const h = s.pace === 'h', kms = es.filter(e => e.km && e.min && e.km >= (s.m ? .2 : s.pace === 'km' ? 3 : 1));
  if (kms.length) add('allure', h ? 'Meilleure vitesse' : 'Meilleure allure', h ? 'vit' : 'allure', !h, kms.map(e => ({ v: h ? e.km / e.min * 60 : e.min / e.km, km: e.km, min: e.min, d: e.date, ev: e.id })), { cent: s.pace === '100' });
  const wk = {}, f = s.k === 'dist' ? 'km' : 'min'; es.forEach(e => { const k = monday(e.date); wk[k] = (wk[k] || 0) + (e[f] || 0); });
  add('sem', 'Plus grosse semaine', f, false, Object.entries(wk).sort((a, b) => a[0] < b[0] ? -1 : 1).map(([d, v]) => ({ v, d, wk: d })));
  return out;
}
// ---------- Tests et mesures. pts : [{ d, v }] du plus ancien au plus récent
export const ofTest = (q, pts, today) => { const steps = marches(pts.map(p => ({ v: p.v, d: p.d })), q.low); return steps.length ? fini({ id: 't.' + q.k, disc: 'tests', k: 'test', name: q.name, u: 't', q: q.k, unit: q.unit, dg: q.d, low: !!q.low, steps }, pts.map(p => p.d), today) : null; };

// ---------- Ce qu'on montre en grand
const GROS = ['back-squat', 'front-squat', 'developpe-couche-barre', 'souleve-de-terre', 'developpe-militaire-barre', 'tractions-pronation', 'muscle-up-barre', 'dips', 'hip-thrust-barre'];
const POIDS = { t: 1, km: .8, voie: 1, bloc: 1, mark: 1, allure: .6, dp: .45, min: .2, sem: .25, ex: .7, lest: .75, test: .7 };
export const battu = (r, today, n = 14) => r.steps.length > 1 && days(r.steps.at(-1).d, today) <= n;
// Pratiqué souvent en ce moment, battu il n'y a pas longtemps, et déjà battu plusieurs fois ; les grands mouvements et les distances connues passent devant
export function note(r, today) {
  const l = r.steps.at(-1), w = POIDS[r.k[0] === 't' && r.k !== 'test' ? 't' : r.k] ?? .5, gros = r.k === 'ex' && GROS.includes(r.ex) ? 1.45 : 1;
  return w * gros * (.15 + Math.min(1, r.n12 / 12) + 1.1 * Math.exp(-Math.max(0, days(l.d, today)) / 40) + .12 * Math.min(4, r.steps.length - 1)) * (r.steps.length > 1 ? 1 : .5);
}
// Une durée ou une semaine ne se met en grand que si elle raconte une progression
export const fort = r => !['sem', 'min'].includes(r.k) || r.steps.length > 3;
// D'abord ce qui a été battu depuis moins de quatre mois, et un seul par discipline tant qu'il y en a d'autres : le reste se trouve dans la grille
export function phares(l, today, n = 3) {
  const frais = r => battu(r, today, 120), s = l.map(r => [note(r, today) + (frais(r) ? 9 : 0), r]).sort((a, b) => b[0] - a[0]).map(x => x[1]), out = [], pris = new Set();
  for (const tour of [r => frais(r) && !pris.has(r.disc), r => !pris.has(r.disc), () => true]) for (const r of s) if (out.length < n && !out.includes(r) && tour(r) && !out.some(o => o.ex && o.ex === r.ex)) { out.push(r); pris.add(r.disc); }
  return out;
}

// ---------- D'où on vient : écart entre le premier et le record, et jours entre les deux
export const chemin = r => { const a = r.steps[0], b = r.steps.at(-1); return a === b || r.u === 'txt' || r.u === 'gr' ? null : { d: Math.abs(b.v - a.v), j: days(a.d, b.d), de: a }; };
// Points d'un escalier, entre 0 et 1, plus haut voulant toujours dire mieux. Le dernier palier va jusqu'à aujourd'hui, et reste assez long pour se voir
export function escalier(r, today) {
  const s = r.steps, t0 = +kdate(s[0].d), der = +kdate(s.at(-1).d), t1 = Math.max(+kdate(today), der + (der - t0) * .2), vs = s.map(x => x.v), lo = Math.min(...vs), hi = Math.max(...vs);
  return s.map(x => ({ x: t1 > t0 ? (+kdate(x.d) - t0) / (t1 - t0) : 0, y: hi > lo ? (r.low ? hi - x.v : x.v - lo) / (hi - lo) : 1 }));
}

// Trop de marches dans une petite carte : les plus petites se fondent dans la suivante
export function simple(p, n) { p = [...p]; while (p.length > n) { let k = 1; for (let i = 2; i < p.length - 1; i++) if (p[i + 1].y - p[i - 1].y < p[k + 1].y - p[k - 1].y) k = i; p.splice(k, 1); } return p; }

// ---------- La prochaine marche : petite, ronde, et seulement si elle a un sens. pas : plus petit écart de charge
const GR = ['', 'a', 'a+', 'b', 'b+', 'c', 'c+'], T_PAS = { t1: 5, t5: 15, t10: 30, 't21.0975': 60, 't42.195': 120, mark: 60 };
const plusBas = (v, p) => { let n = Math.floor(v / p) * p; while (v - n < v * .004) n -= p; return n; };
export const monte = g => { const m = String(g).trim().match(/^([3-9])([abc]?)(\+?)$/i); if (!m) return ''; let n = +m[1], i = GR.indexOf(m[2].toLowerCase() + m[3]); if (i < 0 || !m[2]) return m[3] || !m[2] ? `${n}${/[A-C]/.test(g) ? 'A' : 'a'}` : ''; if (++i > 6) { n++; i = 1; } if (n > 9) return ''; const t = `${n}${GR[i]}`; return /[A-C]/.test(m[2]) ? t.toUpperCase() : t; };
export function marche(r, pas = 2.5) {
  const l = r.steps.at(-1), v = l.v;
  if (r.u === 'kg') {
    const g = r.steps.slice(-4).map((s, i, a) => i ? s.v - a[i - 1].v : 0).filter(x => x >= .5 && x <= 5), n = Math.round((v + (g.length ? Math.min(...g) : pas)) * 100) / 100;
    // Répétitions possibles à cette charge d'après les 12 dernières semaines ; 0 : la forme du moment ne suffit pas encore
    const b = r.e12 ? Math.min(l.b, n <= r.e12 ? Math.max(1, Math.floor(30 * (r.e12 / n - 1) + 1e-9)) : 0) : null; return { v: n, b };
  }
  if (r.u === 'lest') return { v: Math.round((v + pas) * 100) / 100, b: null };
  if (r.u === 'reps') return { v: v + 1 };
  if (r.u === 'sec') return { v: v + (v < 20 ? 2 : v < 60 ? 5 : v < 180 ? 10 : 30) };
  if (r.u === 'cm') { const g = r.steps.map((s, i, a) => i ? s.v - a[i - 1].v : 0).filter(x => x >= 1); return { v: v + Math.min(5, ...(g.length ? g : [1])) }; }
  if (r.u === 'chr') return { v: Math.round((v - Math.max(.01, v * .01)) * 100) / 100 };
  if (r.u === 't') return { v: r.low ? Math.round((v - Math.max(.01, v * .01)) * 100) / 100 : v + (r.dg ? .5 : 1) };
  if (r.u === 's') return { v: plusBas(v, T_PAS[r.k] || 15) };
  if (r.u === 'gr') { const t = monte(l.txt); return t && gradeRank(t) > gradeRank(l.txt) ? { txt: t } : null; }
  // Une distance de course toute proche, sinon le kilomètre suivant
  if (r.k === 'km') { const c = r.route && [5, 10, 21.1, 42.2].find(x => x > v && x <= v * 1.12); return { v: c || (v < 3 ? Math.ceil((v + .05) * 10) / 10 : Math.floor(v + 1 + 1e-9)) }; }
  if (r.k === 'dp') return { v: (Math.floor(v / 50) + 1) * 50 };
  if (r.u === 'allure') { const p = r.cent ? 10 : 5; return { v: (Math.ceil(v * 60 / p - 1e-9) - 1) * p / 60 }; }
  if (r.u === 'vit') return { v: Math.ceil((v + .2) * 2 - 1e-9) / 2 };
  return null; // Plus longue durée, plus grosse semaine : se dépasser à tout prix n'est pas un but
}
// Une vieille marque ne se reprend pas là où on l'a laissée
export const arret = (r, today) => r.last ? days(r.last, today) : 0;
