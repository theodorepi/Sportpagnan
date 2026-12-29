// « Propose-moi une séance » : des règles fixes, sans IA et sans accès à l'écran.
// On garde ce qui tient dans le temps et le matériel du jour, on écarte les zones gênées, les muscles encore frais d'hier et le trop dur
// quand la fatigue est là, puis on classe : ce qui est délaissé d'abord. Chaque proposition dit pourquoi (why).
import { addDays, circLen, estimate, groups, isSec, kdate, DAY, dur } from './logic.js';
import { bilan, charge, exosPour, musclesOf, nom } from './muscles.js';
import { HARD, apply, hits, spHits, zones } from './gene.js';
import { fatigue } from './bilans.js';
import { ready, shape } from './forme.js';
import { build, flat, qty, secs, total, typesOf } from './seances.js';
import { TOP } from './exos.js';

export const TEMPS = [20, 30, 45, 60, 90];
const MARGE = 1.1;    // une séance peut dépasser le temps donné de 10 %
const FRAIS = 3;      // séries reçues hier ou aujourd'hui à partir desquelles un muscle est épargné
const PART_MAX = .35; // part du travail qu'une séance peut mettre sur des muscles à épargner

// Se fait seul, sur place ou dehors. Les autres types d'un sport à plusieurs ne sont jamais proposés.
const SEUL = { boxe: 'sac cardio', muay: 'sac cardio', karate: 'kihon kata cardio', martial: 'kata cardio', judo: 'cardio', jjb: 'cardio', mma: 'cardio', lutte: 'cardio', basket: 'poste', squash: 'ghost solo', petanque: 'point tir', gym: 'force equi soup', athle: 'sprint demi gammes' };
// Tests, simulations, sécurité ou partenaire : à choisir soi-même
const JAMAIS = { running: 'test', natation: 'test libre', rameur: 'test eau', ht: 'ftp', trail: 'nuit', triathlon: 'm', hyrox: 'simu', ski: 'hors', vtt: 'dh enduro', escalade: 'voie falaise grande campus vitesse simu', crossfit: 'duo', danse: 'couple battle', arc: 'compt' };
const SANS = new Set(['running', 'trail', 'marche', 'rando', 'yoga', 'hiit', 'danse', 'karate', 'martial']);
const DOUX = new Set(['yoga', 'marche', 'golf', 'petanque', 'arc']);
const dit = (o, sp, id) => (o[sp] || '').split(' ').includes(id);
export const seul = (s, ty) => s.k === 'club' ? dit(SEUL, s.id, ty) : !(s.id in SEUL && !dit(SEUL, s.id, ty)) && !dit(JAMAIS, s.id, ty);

// Temps habituel, ramené au choix le plus proche
export function tempsDe(acts) {
  const l = acts.slice(0, 20).map(a => a.min).filter(m => m >= 10).sort((a, b) => a - b), m = l[l.length >> 1] || 45;
  return TEMPS.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a);
}

// Dureté : 0 facile, 1 normale, 2 dure
export function dureSeq(q, s, min) {
  const l = flat(q), haut = l.reduce((n, x) => n + (x.z >= 3 ? secs(x, s) : 0), 0) / 60, z = Math.max(0, ...l.map(x => x.z));
  if (DOUX.has(s.id)) return z > 2 ? 1 : 0;
  return z > 3 || haut > 12 ? 2 : z > 1 || min > 60 ? 1 : 0;
}
export const dureTpl = (t, exo) => t.cat === 'mob' ? 0 : t.cat === 'explo' || (t.circ && t.cat !== 'prev') || t.items.filter(i => i.hi <= 5 && exo(i.ex).type === 'kg').length * 2 >= t.items.length ? 2 : 1;

const minTpl = t => t.circ ? circLen(t.circ, t.items.length) / 60 : estimate(t.items) + (t.fin?.items.length ? circLen(t.fin.circ, t.fin.items.length) / 60 : 0);
const et = l => l.length < 2 ? l[0] || '' : `${l.slice(0, -1).join(', ')} et ${l.at(-1)}`;
const muscles = l => et(l.slice(0, 3).map(m => nom(m).toLowerCase())), cap = s => s[0].toUpperCase() + s.slice(1);

// Retire ce qui gêne, ce qui demande un matériel absent, puis la fin de la séance si elle est trop longue. null : il n'en resterait pas assez.
function tailler(t, o) {
  const non = i => { const e = o.exo(i.ex); return e.gone ? 'x' : hits(e, o.gene).length ? 'g' : o.gear(e) ? '' : 'm'; };
  const vu = t.items.map(non), out = { ...t, items: apply(t.items, vu.flatMap((v, n) => v ? [{ n, to: '-' }] : []), o.exo) }, fin = !t.circ && t.fin?.items.length ? t.fin : null, coupe = { g: vu.includes('g') ? zones(t.items.flatMap(i => hits(o.exo(i.ex), o.gene))) : '', m: vu.includes('m') };
  if (fin && !fin.items.some(non)) out.fin = fin; else delete out.fin;
  if (fin && !out.fin) coupe.t = true;
  if (!t.circ) {
    if (out.fin && minTpl(out) > o.min * MARGE) { delete out.fin; coupe.t = true; }
    while (out.items.length > 3 && minTpl(out) > o.min * MARGE) { out.items = groups(out.items).slice(0, -1).flat(); coupe.t = true; }
  }
  const assez = out.items.length === t.items.length || (out.items.length >= 3 && out.items.length * 2 > t.items.length);
  return out.items.length && assez ? { t: out, coupe } : null;
}

// Séance composée avec les muscles les moins travaillés, pour ne jamais rester sans muscu faute de matériel
const BASE = ['quadriceps', 'dorsaux', 'pectoraux', 'ischios', 'épaules', 'abdos', 'fessiers', 'lombaires', 'triceps', 'biceps', 'mollets'];
function composer(o, bil, frais) {
  const n = Object.fromEntries(bil.tous.map(m => [m.id, m.n])), neg = bil.neg.map(m => m.id), rang = m => (neg.includes(m) ? -100 : 0) + n[m];
  const pool = o.exos.filter(e => ['muscu', 'cali', 'prev'].includes(e.cat) && !['cm', 'cht'].includes(e.type) && !HARD.test(e.id) && o.gear(e) && !hits(e, o.gene).length);
  const gout = e => (o.recent.includes(e.id) ? -50 : 0) + (TOP.indexOf(e.id) + 1 || 90), items = [], faits = new Set();
  for (const m of BASE.filter(x => !frais.includes(x)).sort((a, b) => rang(a) - rang(b) || BASE.indexOf(a) - BASE.indexOf(b))) {
    if (faits.has(m) || items.length > 5) continue;
    const e = exosPour(m, pool, frais).filter(x => !items.some(i => i.ex === x.id)).map((x, i) => [x, gout(x) + i]).sort((a, b) => a[1] - b[1])[0]?.[0]; if (!e) continue;
    const l = [...items, { ...o.item(e.id), ss: false }]; if (estimate(l) > o.min * MARGE) break;
    items.push(l.at(-1)); musclesOf(e).fort.forEach(k => faits.add(k));
  }
  return items.length < 2 ? null : { name: 'Sur mesure', cat: 'muscu', items };
}

// o : today, acts (du plus récent au plus ancien), tpls, seqs, sports, plan, events, mat, gene, exo, exos, recent, gear(exo), sans, min, item(id), pace(sport)
export function propose(o) {
  const { today, acts, exo } = o, lim = o.min * MARGE, sh = shape(acts, today), ft = fatigue(acts, today), rd = ready(o.mat, today, sh?.st, ft), tired = sh?.st === 'charge' || !!ft;
  const demain = addDays(today, 1), match = o.events.find(e => e.kind === 'match' && !(e.feel || e.ok) && (e.date === today || e.date === demain)), fait = acts.some(a => a.date === today && a.min >= 20), proche = d => d === today || d === demain;
  const reste = o.plan.some(p => p.date === today && !p.log && o.tpls.some(t => t.id === p.tpl)) || o.events.some(e => e.date === today && !(e.feel || e.ok));
  const max = match || rd?.k === 'doux' || (!rd && tired) ? 0 : tired || fait || reste ? 1 : 2, fort = rd?.k === 'fort' && max === 2;
  // Muscles à épargner : travaillés hier ou aujourd'hui, ou prévus d'ici demain
  const prevu = [...o.plan.filter(p => proche(p.date) && !p.log).map(p => o.tpls.find(t => t.id === p.tpl)).filter(Boolean).map(t => gym(t)), ...o.events.filter(e => proche(e.date) && !(e.feel || e.ok)).map(e => ({ sp: e.sp || 'volley', date: today, min: e.min || 60 }))];
  function gym(t) { return { sp: 'muscu', date: today, l: { items: [...t.items, ...(t.fin?.items || []).map(i => ({ ...i, sets: t.fin.circ.rounds }))].map(i => ({ ex: i.ex, sets: Array(t.circ ? t.circ.rounds : i.sets).fill({ a: 0, b: 1 }) })) } }; }
  const lourds = (l, a) => Object.entries(charge(l, a, demain, exo).par).filter(([, v]) => v.s + v.e >= FRAIS).sort((a, b) => b[1].s + b[1].e - a[1].s - a[1].e).map(([m]) => m);
  const hier = lourds(acts, addDays(today, -1)), dem = lourds(prevu, today), frais = [...new Set([...hier, ...dem])], bil = bilan(acts, today, exo), neg = bil.neg.map(m => m.id);
  const bientot = new Set([...o.plan.filter(p => !p.log).map(p => [p.date, p.tpl]), ...o.events.filter(e => e.wo && !(e.feel || e.ok)).map(e => [e.date, e.wo])].filter(([d]) => d >= today && d <= addDays(today, 2)).map(x => x[1]));
  const jours = d => Math.round((kdate(today) - kdate(d)) / DAY), dernier = f => { const a = acts.find(f); return a ? jours(a.date) : null; };
  const dureHier = acts.some(a => a.date >= addDays(today, -2) && (a.l || a.e).feel >= 4);

  const out = [];
  function ajoute(c, act, vuIl, mien, coupe = {}) {
    const lvl = c.lvl, m = Math.round(c.min); if (lvl > max || c.min > lim || (max && c.min < o.min * .4)) return;
    if (vuIl !== null && vuIl < 3 && lvl) return; // la même il y a moins de trois jours
    const par = charge([act], today, demain, exo).par, val = v => v.s + v.e, tot = Object.values(par).reduce((n, v) => n + val(v), 0), sur = frais.reduce((n, k) => n + (par[k] ? val(par[k]) : 0), 0) / (tot || 1);
    if (lvl && sur > PART_MAX) return;
    const aide = neg.filter(k => par[k] && val(par[k]) >= 2), sp = dernier(a => a.sp === c.sp), pause = sp !== null && sp > 4 && sp < 120;
    const score = 6 * Math.min(1, c.min / o.min) + Math.min(8, aide.reduce((n, k) => n + 4 * Math.min(1, val(par[k]) / 3), 0)) + (sp === null ? acts.length ? 2 : c.sp === 'muscu' ? 2 : 3 : pause ? Math.min(6, (sp - 4) / 2) : 0)
      + (vuIl !== null && vuIl < 60 ? 4 : mien ? 3 : 0) - (vuIl !== null && vuIl < 7 ? 3 : 0) - sur * 10 + (lvl === 2 ? (fort ? 4 : 0) - (dureHier ? 6 : 0) - (sh?.st === 'hausse' ? 4 : 0) - (acts.length < 8 ? 4 : 0) : 0) - (c.k === 'mes' ? 3 : 0) + (c.id === 'full' && !acts.some(a => a.l) ? 2 : 0) - (lvl === 0 && max && c.sp === 'muscu' ? 5 : 0);
    // Au plus trois raisons, les plus utiles d'abord
    const why = [];
    if (coupe.g) why.push(`Sans les exercices qui sollicitent ${coupe.g}.`);
    if (aide.length) why.push(`${cap(muscles(aide))} : peu travaillés ces dernières semaines.`); else if (c.k === 'mes') why.push(acts.length ? 'Composée avec ce que tu as le moins travaillé cette semaine.' : 'Composée pour travailler tout le corps.');
    if (pause) why.push(`${c.nom} : rien depuis ${sp} jours.`); else if (sp === null && acts.length) why.push(`${c.nom} : rien de noté pour l’instant.`);
    if (hier.length && lvl && sur < .2) why.push(`Laisse récupérer ${muscles(hier)}.`); else if (dem.length && lvl && sur < .2) why.push(`Épargne ${muscles(dem)} pour ce qui est prévu ensuite.`);
    if (coupe.m) why.push('Sans les exercices qui demandent un matériel que tu n’as pas.');
    if (coupe.t) why.push(`Raccourcie pour tenir en ${dur(o.min)}.`);
    out.push({ ...c, min: m, score, why });
  }

  // Muscu : ses séances d'abord, raccourcies ou allégées si besoin, puis une séance composée
  for (const t of o.tpls) {
    if (t.pg || !t.items.length || t.id === 'activ' || bientot.has(t.id)) continue;
    const r = tailler(t, o); if (!r) continue;
    ajoute({ k: 'tpl', id: t.id, t: r.t, name: t.name, sp: 'muscu', nom: 'Muscu', min: minTpl(r.t), lvl: dureTpl(r.t, exo) }, gym(r.t), dernier(a => a.l?.tpl === t.id), !!t.an || !/^(push|pull|legs|full|calif|calisk|detente|mobil|preven|emom|tabata|circexplo)$/.test(t.id), r.coupe);
  }
  const sur = max && composer(o, bil, frais); if (sur) ajoute({ k: 'mes', id: '', t: sur, name: sur.name, sp: 'muscu', nom: 'Muscu', min: minTpl(sur), lvl: 1 }, gym(sur), null, false);

  // Les autres sports : ses séances, puis les séances types
  for (const s of o.sports) {
    if (s.id === 'muscu' || (o.sans && !SANS.has(s.id)) || spHits(s.id, o.gene).length) continue;
    const mes = o.seqs.filter(q => q.sp === s.id && !q.pg && flat(q).length), pace = o.pace(s.id), cle = b => JSON.stringify(b);
    const voir = (c, q, id, mien) => { const min = total(q, s, pace).min; ajoute({ ...c, q, name: q.name, sp: s.id, nom: s.name, min, lvl: dureSeq(q, s, min) }, { sp: s.id, date: today, min }, id ? dernier(a => a.e?.wo === id) : null, mien); };
    for (const q of mes) if (!bientot.has(q.id) && (!q.ty || q.ty.split('+').every(t => seul(s, t)))) voir({ k: 'seq', id: q.id }, q, q.id, !typesOf(s).some(t => t.name === q.name));
    let court = false;
    for (const t of typesOf(s)) {
      if (!seul(s, t.id)) continue;
      const q = { sp: s.id, name: t.name, ty: t.id, b: build(t.b) }, x = q.b.length === 1 && q.b[0].r === 1 && q.b[0].st.length === 1 && q.b[0].st[0], min = total(q, s, pace).min;
      // Un effort continu se raccourcit sans rien perdre de son intérêt
      if (x && min > lim) { if (court) continue; court = true; x.v = x.u === 't' ? o.min * 60 : Math.max(500, Math.floor(x.v * o.min / min / 500) * 500); q.name = `${t.name} ${qty(x)}`; }
      if (!mes.some(m => m.ty === t.id && cle(m.b) === cle(q.b))) voir({ k: 'type', id: t.id }, q, '', false);
    }
  }

  // Le meilleur d'abord, puis on varie les sports
  const list = [], vus = {};
  while (out.length && list.length < 8) {
    const n = c => c.score - 6 * (vus[c.sp] || 0), b = out.reduce((a, c) => n(c) > n(a) ? c : a);
    out.splice(out.indexOf(b), 1); vus[b.sp] = (vus[b.sp] || 0) + 1; list.push(b);
  }
  const tete = match ? `Compétition ${match.date === today ? 'aujourd’hui' : 'demain'} : seulement du facile.` : max === 0 ? `${rd?.k === 'doux' && !tired ? 'Tu te sens moins bien aujourd’hui' : 'Tes derniers jours sont chargés'} : seulement du facile. Te reposer est aussi un bon choix.` : fort ? 'Tu te sens bien : bon jour pour forcer.' : max === 1 ? `${tired ? 'Tes derniers jours sont chargés' : fait ? 'Ce n’est pas ta première séance du jour' : 'Tu as autre chose de prévu aujourd’hui'} : rien de trop dur.` : '';
  list.forEach(c => { c.why = [...(tete ? [tete] : []), ...c.why].slice(0, 3); if (!c.why.length) c.why = ['Elle tient dans le temps que tu as.']; });
  return { list, max, tete };
}
