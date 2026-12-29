// Programmes de test. Chacun dit d'où il vient (src), ce que la source soutient (vu) et ce que l'appli a choisi seule (choix).
import { addDays, kdate } from './logic.js';
import { build } from './seances.js';
const S = (...st) => ['5min|Marche rapide|1', ...st, '5min|Marche tranquille|0'], c = '|Course facile|2', m = '|Marche|1';
const one = a => [a, a, a];
// 5 km : durées de course et de marche du plan britannique
const RUN = [
  one(S([7, '1min' + c, '90s' + m], '1min' + c)), one(S([5, '90s' + c, '2min' + m], '90s' + c)),
  one(S('90s' + c, '90s' + m, '3min' + c, '3min' + m, '90s' + c, '90s' + m, '3min' + c)),
  one(S('3min' + c, '90s' + m, '5min' + c, '150s' + m, '3min' + c, '90s' + m, '5min' + c)),
  [S([2, '5min' + c, '3min' + m], '5min' + c), S('8min' + c, '5min' + m, '8min' + c), S('20min' + c)],
  [S('5min' + c, '3min' + m, '8min' + c, '3min' + m, '5min' + c), S('10min' + c, '3min' + m, '10min' + c), S('25min' + c)],
  one(S('25min' + c)), one(S('28min' + c)), one(S('30min' + c)),
];
// Muscu : exercice, séries, répétitions, repos
const x = l => l.split('; ').map(t => { const [ex, s, r] = t.split(' '), [, n, lo, hi] = s.match(/(\d+)x(\d+)-(\d+)/); return { ex, sets: +n, lo: +lo, hi: +hi, rest: +r, ss: false }; });
const light = l => l.map(i => ({ ...i, sets: 2 }));
const fA = r => x(`back-squat 3x${r} 180; developpe-couche-barre 3x${r} 180; rowing-barre 3x${r} 150; gainage-planche 3x30-60 60`), fB = r => x(`souleve-de-terre 3x${r} 180; developpe-militaire-barre 3x${r} 180; tirage-vertical-prise-neutre 3x${r} 150; fente-arriere-halteres 2x8-10 90`);
const F = { A1: ['Force A, prise en main', fA('8-10')], B1: ['Force B, prise en main', fB('8-10')], A2: ['Force A', fA('5-6')], B2: ['Force B', fB('5-6')], A3: ['Force A, allégée', light(fA('5-6'))], B3: ['Force B, allégée', light(fB('5-6'))] };
const H1 = x('developpe-couche-barre 3x8-12 120; rowing-barre 3x8-12 120; developpe-incline-halteres 2x8-12 90; tirage-vertical-prise-neutre 2x8-12 90; elevations-laterales-halteres 3x12-15 60; curl-halteres 3x10-12 60; extension-triceps-a-la-poulie 3x10-12 60');
const H2 = x('developpe-couche-halteres 3x8-12 120; tirage-vertical-prise-large 3x8-12 120; ecarte-couche-halteres 2x10-15 90; rowing-assis-a-la-poulie 2x8-12 90; developpe-epaules-halteres 3x8-12 90; curl-marteau 2x10-12 60; barre-au-front 2x10-12 60');
const B1 = x('back-squat 3x8-12 150; souleve-de-terre-roumain 3x8-12 120; leg-extension 2x10-15 90; leg-curl-allonge 2x10-15 90; mollets-debout 3x10-15 60; gainage-planche 3x30-60 60');
const B2 = x('presse-a-cuisses 3x8-12 120; leg-curl-assis 3x8-12 90; fente-arriere-halteres 2x8-12 90; hip-thrust-barre 2x8-12 90; mollets-assis 3x10-15 60; gainage-lateral 3x20-40 45');
const M = { a: ['Haut du corps 1', H1], b: ['Bas du corps 1', B1], c: ['Haut du corps 2', H2], d: ['Bas du corps 2', B2], e: ['Haut du corps 1, allégée', light(H1)], f: ['Bas du corps 1, allégée', light(B1)], g: ['Haut du corps 2, allégée', light(H2)], h: ['Bas du corps 2, allégée', light(B2)] };
const ACSM = ['Recommandations 2026 du Collège américain de médecine du sport (ACSM)', 'https://acsm.org/resistance-training-guidelines-update-2026/'];
export const PROGS = [
  { id: 'run5k', sp: 'running', name: '5 km débutant', sub: '9 semaines, 3 sorties par semaine', per: 3, days: [2, 4, 0], gap: true, run: RUN,
    txt: 'Tu alternes course et marche, puis tu cours de plus en plus longtemps, jusqu’à 30 minutes d’affilée. Selon ton allure, c’est un peu moins ou un peu plus de 5 km.', need: 'Une paire de chaussures de course.',
    vu: 'Les durées de course et de marche, les 9 semaines, les 3 sorties et le jour de repos entre deux sorties viennent du plan « Couch to 5K ».', choix: 'Le choix des jours et la proposition de refaire une semaine difficile.', src: [['Plan « Couch to 5K » du service de santé britannique (NHS)', 'https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan']] },
  { id: 'force', sp: 'muscu', name: 'Prise de force', sub: '8 semaines, 3 séances par semaine', per: 3, days: [1, 3, 5], gap: true, t: F, wt: ['Prise en main, séries de 8 à 10', 'Prise en main, séries de 8 à 10', 'Force, séries de 5 ou 6', 'Semaine allégée, 2 séries par exercice', 'Force, séries de 5 ou 6', 'Force, séries de 5 ou 6', 'Force, séries de 5 ou 6', 'Semaine allégée, 2 séries par exercice'], w: ['A1 B1 A1', 'B1 A1 B1', 'A2 B2 A2', 'B3 A3 B3', 'A2 B2 A2', 'B2 A2 B2', 'A2 B2 A2', 'B3 A3 B3'].map(w => w.split(' ')),
    txt: 'Deux séances de tout le corps en alternance, avec des charges lourdes. Prends une charge que tu pourrais soulever une ou deux fois de plus. L’appli propose de monter quand tu réussis toutes tes séries.', need: 'Une barre, un rack, un banc, des haltères et une poulie. Tu dois déjà connaître les mouvements.',
    vu: 'Des charges lourdes, autour de 80 % du maximum, 2 à 3 séries par exercice, et chaque grande zone travaillée au moins deux fois par semaine.', choix: 'Les exercices, les répétitions, les temps de repos, l’ordre des semaines et les semaines allégées. La source précise que la planification compliquée ne change pas nettement les résultats.', src: [ACSM] },
  { id: 'muscle', sp: 'muscu', name: 'Prise de muscle', sub: '8 semaines, 4 séances par semaine', per: 4, days: [1, 2, 4, 5], t: M, wt: Array.from({ length: 8 }, (_, i) => i % 4 === 3 ? 'Semaine allégée, 2 séries par exercice' : 'Haut 1, bas 1, haut 2, bas 2'), w: Array.from({ length: 8 }, (_, i) => (i % 4 === 3 ? 'e f g h' : 'a b c d').split(' ')),
    txt: 'Haut et bas du corps, deux fois chacun par semaine. Garde une à trois répétitions en réserve. L’appli propose de monter quand tu atteins le haut de la fourchette partout.', need: 'Une salle avec barre, haltères, poulie et machines. Tu peux remplacer chaque exercice.',
    vu: 'Environ 10 séries par semaine pour les grandes zones, travaillées au moins deux fois. Aller jusqu’à l’échec n’est pas nécessaire.', choix: 'Les exercices, les répétitions, les temps de repos, la répartition haut et bas, et les semaines allégées.', src: [ACSM] },
];
export const weeks = p => (p.run || p.w).length;
// Dates des séances : les jours choisis, dans chaque fenêtre de sept jours à partir du départ
export const dates = (p, from, days) => Array.from({ length: weeks(p) }, (_, k) => { const a = addDays(from, 7 * k); return days.map(d => addDays(a, (d - kdate(a).getDay() + 7) % 7)).sort().map((date, i) => ({ date, w: k, i })); }).flat();
export const spaced = days => { const l = [...days].map(d => (d + 6) % 7).sort((a, b) => a - b); return l.every((d, i) => ((l[(i + 1) % l.length] - d + 7) % 7 || 7) > 1); };
// Tout ce qu'il faut ajouter à l'état pour lancer un programme
export function make(p, from, days, uid) {
  const pg = uid(), items = dates(p, from, days), o = { prog: { id: pg, p: p.id, from, days: [...days] }, seqs: [], tpls: [], events: [], plan: [] }, ids = {};
  for (const { date, w, i } of items) {
    if (p.run) {
      const b = p.run[w][i], key = JSON.stringify(b), n = `5 km, semaine ${w + 1}${p.run[w][0] !== p.run[w][1] ? `, sortie ${i + 1}` : ''}`;
      if (!ids[key]) { const q = { id: uid(), sp: p.sp, name: n, b: build(b), pg }; o.seqs.push(q); ids[key] = q; }
      const q = ids[key]; o.events.push({ id: uid(), sp: p.sp, date, kind: 'entr', feel: 0, h: '', min: Math.round(q.b.reduce((s, x) => s + x.r * x.st.reduce((t, y) => t + y.v, 0), 0) / 60), wo: q.id, name: n, pg, pw: w });
    } else {
      const k = p.w[w][i]; if (!ids[k]) { const [name, l] = p.t[k], t = { id: uid(), name, cat: 'muscu', items: structuredClone(l), pg }; o.tpls.push(t); ids[k] = t.id; }
      o.plan.push({ id: uid(), date, tpl: ids[k], pg, pw: w });
    }
  }
  return o;
}
// Les dernières séances d'une semaine : quand elle est refaite, seules les nouvelles comptent
export const last = (list, pg, w, per) => list.filter(x => x.pg === pg && x.pw === w).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).slice(per ? -per : Infinity);
// Refaire une semaine : elle est reprogrammée en entier à partir d'aujourd'hui au plus tôt, et la suite se décale d'autant. Rend le nombre de jours ajoutés
export function again(lists, pg, w, per, done, today, uid) {
  const l = last(lists.flat(), pg, w, per); let n = 7; if (!l.length) return 0; while (addDays(l[0].date, n) < today) n += 7;
  const cp = l.filter(done);
  for (const list of lists) {
    const copy = list.filter(x => cp.includes(x)).map(x => ({ id: uid(), date: addDays(x.date, n), pg, pw: w, ...(x.tpl ? { tpl: x.tpl } : { sp: x.sp, kind: 'entr', feel: 0, h: '', min: x.min, ...(x.wo && { wo: x.wo }), ...(x.name && { name: x.name }), ...(!x.wo && x.km && { km: x.km }) }) }));
    list.forEach(x => { if (x.pg === pg && x.pw >= w && !done(x)) x.date = addDays(x.date, n); }); list.push(...copy);
  }
  return n;
}
export const okProg = o => !!o && [o.id, o.p].every(k => typeof k === 'string' && /^[a-z0-9-]+$/.test(k)) && /^\d{4}-\d\d-\d\d$/.test(o.from) && Array.isArray(o.days) && o.days.every(d => Number.isInteger(d) && d >= 0 && d < 7) && (o.c === undefined || (Array.isArray(o.c) && o.c.every(Number.isInteger))) && (o.sig === undefined || typeof o.sig === 'number');
