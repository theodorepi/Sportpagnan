// « Ta première semaine » : quelques séances simples, réparties sur sept jours. Des règles fixes, sans accès à l'écran.
// Repères publics (sources dans README.md) : renforcer les grandes zones au moins deux jours par semaine, 8 à 12 répétitions, 2 séries puis 3,
// et alterner marche et course avec un jour de repos entre deux sorties. Le choix des exercices et des jours est celui de l'appli.
import { addDays, estimate, kdate } from './logic.js';
import { build, flat } from './seances.js';
import { scaleB } from './plans.js';
import { PROGS } from './programmes.js';
import { spHits } from './gene.js';

export const LIEUX = [['rien', 'Rien'], ['halteres', 'Haltères'], ['salle', 'Une salle']];
// Muscu : exercice, répétitions ou secondes, repos. Deux séries partout, jambes, hanches, dos, abdos, poitrine, épaules et bras à chaque fois
const T = {
  rien: ['Tout le corps', 'squat-au-poids-du-corps 8-12 60; pompes-inclinees 8-12 75; pont-fessier 8-12 60; superman 8-12 45; dead-bug 8-10 45; gainage-planche 20-30 45',
    'Tout le corps 2', 'chaise-au-mur 20-40 60; pompes-inclinees 8-12 75; pont-ischios-talons-eloignes 20-30 60; bird-dog 8-10 45; pompes-scapulaires 8-12 45; gainage-lateral 15-30 45'],
  halteres: ['Tout le corps, haltères', 'goblet-squat 8-12 75; developpe-au-sol-halteres 8-12 75; rowing-haltere-a-un-bras 8-12 60; souleve-de-terre-roumain-halteres 8-12 75; elevations-laterales-halteres 8-12 60; gainage-planche 20-30 45',
    'Tout le corps 2, haltères', 'fente-arriere-halteres 8-10 60; developpe-epaules-halteres 8-12 75; rowing-haltere-a-un-bras 8-12 60; pont-fessier 8-12 60; curl-halteres 8-12 60; dead-bug 8-10 45'],
  salle: ['Tout le corps, machines', 'presse-a-cuisses 8-12 90; developpe-machine-convergente 8-12 90; tirage-vertical-prise-large 8-12 90; leg-curl-assis 8-12 75; developpe-epaules-machine 8-12 75; gainage-planche 20-30 45',
    'Tout le corps 2, machines', 'leg-extension 8-12 75; rowing-machine 8-12 90; developpe-machine-convergente 8-12 90; abduction-machine 8-12 60; curl-a-la-poulie 8-12 60; gainage-lateral 15-30 45'],
};
const tpl = (id, name, cat, l) => ({ id, name, cat, items: l.split('; ').map(t => { const [ex, r, rest] = t.split(' '), [lo, hi] = r.split('-'); return { ex, sets: 2, lo: +lo, hi: +hi, rest: +rest, ss: false }; }) });
export const force = (g, n) => tpl(`debut-${g}-${n + 1}`, T[g][n * 2], 'muscu', T[g][n * 2 + 1]);
export const mobilite = () => tpl('debut-mobilite', 'Mobilité douce', 'mob', 'chat-vache 8-10 15; rotations-thoraciques-a-quatre-pattes 8-10 15; world-s-greatest-stretch 5-6 15; flechisseurs-de-hanche-a-genou 20-30 15; 90-90 6-8 15; posture-de-l-enfant-bras-tendus 30-40 15');

// Marche et course : les étapes du plan 5 km débutant, dans l'ordre, une seule fois chacune
const ETAPES = [...new Map(PROGS.find(p => p.id === 'run5k').run.flat().map(b => [JSON.stringify(build(b)), b])).values()];
const FACILE = { velo: ['Sortie facile', '30min|Allure facile'], ht: ['Séance facile', '30min|Allure facile'], natation: ['Nage facile', '50m|Échauffement', [12, '25m|Nage complète|2', '30s|Repos|0'], '50m|Retour au calme'],
  marche: ['Marche rapide', '5min|Marche tranquille|0', '20min|Marche rapide|2', '5min|Marche tranquille|0'], rameur: ['Séance facile', '3min|Échauffement', [5, '3min|Régulier|1', '1min|Repos|0'], '3min|Retour au calme|0'],
  elliptique: ['Séance facile', '20min|Allure régulière|1'], corde: ['Corde facile', '5min|Échauffement', [8, '30s|Corde|2', '30s|Repos|0'], '3min|Étirements des mollets|0'],
  yoga: ['Yoga doux', '3min|Mise en route', [6, '2min|Posture tenue|1', '30s|Repos|0'], '3min|Respiration|0'], hiit: ['HIIT doux, sans saut', '6min|Échauffement', [2, ...['Squats', 'Pompes sur genoux', 'Pont de hanches', 'Gainage'].flatMap(n => [`30s|${n}|2`, '30s|Repos|0'])], '4min|Étirements|0'] };
const COMME = { trail: 'running', vtt: 'velo', rando: 'marche' };
export const seq = (sp, k = COMME[sp] || sp) => k === 'running' ? { sp, name: 'Marche et course', b: build(ETAPES[0]) } : { sp, name: FACILE[k][0], b: build(FACILE[k].slice(1)) };
// Ce qu'un débutant peut faire seul dans ce sport. Vide : le sport a ses propres horaires (club, cours, sortie), l'appli ne les invente pas
export const seuls = s => s.id === 'triathlon' ? [seq('triathlon', 'running'), seq('triathlon', 'velo')] : (COMME[s.id] || s.id) === 'running' || FACILE[COMME[s.id] || s.id] ? [seq(s.id)] : s.id !== 'ski' && s.k === 'dist' ? [seq(s.id, 'velo')] : [];
export const cours = l => l.filter(s => !seuls(s).length);

const jour = d => kdate(d).getDay(), mod = d => (d + 7) % 7;
// Ordre des séances : f muscu, e sport qui se fait seul, w marche, m mobilité. Sans sport choisi, qui a de quoi soulever fait surtout de la muscu
const AVEC = ['', 'e', 'ef', 'efe', 'efef', 'efefm'], SANS = ['', 'f', 'ff', 'fwf', 'fwfw', 'fwfmf'], FER = ['', 'f', 'ff', 'fff', 'fwff', 'fwfmf'];
// Jours libres les mieux répartis : jamais deux jours de suite la même chose, le moins possible de jours d'affilée, et on commence tôt
function place(ks, pris) {
  let best = null; const n = ks.length, go = (from, l) => {
    if (l.length === n) {
      const w = Array(7).fill(''); pris.forEach(d => { w[d] = 'c'; }); l.forEach((d, i) => { w[d] = ks[i]; }); const on = w.flatMap((k, d) => k ? [d] : []); let c = Math.min(l[0], ...pris) * 1.2 + l.reduce((a, b) => a + b, 0) * .01;
      on.forEach((d, i) => { const gap = i + 1 < on.length ? on[i + 1] - d : on[0] + 7 - d; c += gap * gap * .05; });
      w.forEach((k, d) => { const x = w[(d + 1) % 7]; if (k && x) c += (k === x && k !== 'c' ? 10 : 1) + (w[(d + 2) % 7] ? 2 : 0); });
      if (!best || c < best.c) best = { c, l }; return;
    }
    for (let d = from; d < 7; d++) if (!pris.includes(d)) go(d + 1, [...l, d]);
  }; go(0, []); return best.l;
}
// o : from premier jour, n jours par semaine, g matériel, sports [{ id, k, min }], club { sport: [jours 0-6] }, gene
// bloc : jours à laisser libres (pause, match, veille de match, séance déjà prévue).
// Rend les séances { d jour à partir de from, k 't' muscu | 's' séance d'un sport | 'c' cours, x contenu, sp, min }
export function semaine({ from, n, g, sports = [], club = {}, gene = [], bloc = [] }) {
  const ok = id => !spHits(id, gene).length, C = cours(sports).flatMap(s => (club[s.id] || []).map(j => ({ d: mod(j - jour(from)), k: 'c', sp: s.id, min: s.min || 60 }))), pris = [...new Set(C.map(c => c.d))], off = bloc.filter(d => !pris.includes(d));
  const E = sports.filter(s => ok(s.id)).flatMap(seuls), r = Math.max(0, Math.min(n, 7 - off.length) - pris.length), ks = (E.length ? r === 1 && pris.length ? 'f' : AVEC[r] : (g === 'rien' ? SANS : FER)[r]).split(''); let e = 0, f = 0;
  const S = ks.map(k => k === 'f' ? muscu(force(g, f++ % 2)) : k === 'e' ? sport(E[e++ % E.length]) : k === 'w' && ok('marche') ? sport(seq('marche')) : muscu(mobilite())), ds = r ? place(ks, [...pris, ...off]) : [];
  return ranger([...C, ...S.map((x, i) => ({ ...x, d: ds[i] }))]);
}
const muscu = t => ({ k: 't', sp: 'muscu', x: t }), sport = q => ({ k: 's', sp: q.sp, x: q });
export const ranger = l => l.sort((a, b) => a.d - b.d);
// De quoi remplacer une séance, dans l'ordre où on les propose
export const autres = ({ g, sports = [], gene = [] }) => { const ok = id => !spHits(id, gene).length; return [muscu(force(g, 0)), muscu(force(g, 1)), ...sports.filter(s => ok(s.id)).flatMap(seuls).map(sport), ...(ok('marche') && !sports.some(s => s.id === 'marche') ? [sport(seq('marche'))] : []), muscu(mobilite())]; };
// Changer de jour : si le jour est pris, les deux séances s'échangent. Un cours ne bouge pas
export function bouger(l, n, d) { const o = l.find(x => x.d === d && x !== l[n]); if (o?.k === 'c' || l[n].k === 'c') return l; if (o) o.d = l[n].d; l[n].d = d; return ranger(l); }

// Nombre de jours, matériel ou jours de club changés après des retouches : ce que la personne a choisi reste, on ajoute ou on retire seulement la différence.
// l retouchée, avant et neuf : les semaines composées avec les anciens et les nouveaux réglages, g le nouveau matériel
export function garder(l, avant, neuf, g, bloc = []) {
  const seul = z => z.filter(r => r.k !== 'c'), club = neuf.filter(r => r.k === 'c'), pris = new Set(club.map(c => c.d)), nom = r => r.sp + r.x.name;
  const mien = seul(l).map(r => { const m = /^debut-(\w+)-(\d)$/.exec(r.x.id || ''); return { ...(m ? muscu(force(g, m[2] - 1)) : r), d: r.d }; });
  const but = Math.max(0, Math.min(7 - pris.size, mien.length + seul(neuf).length - seul(avant).length));
  // En trop : d'abord celle dont le club prend le jour, sinon la dernière
  while (mien.length > but) { const i = mien.findIndex(r => pris.has(r.d)); mien.splice(i < 0 ? -1 : i, 1); }
  const out = [...club, ...mien.filter(r => !pris.has(r.d))], reste = mien.filter(r => pris.has(r.d)), fois = r => out.filter(x => x.k !== 'c' && nom(x) === nom(r)).length;
  // Le jour libre le plus loin des autres séances
  const loin = d => Math.min(...out.map(r => Math.min(mod(d - r.d), mod(r.d - d)))), libre = () => [0, 1, 2, 3, 4, 5, 6].filter(d => !out.some(r => r.d === d)).sort((a, b) => bloc.includes(a) - bloc.includes(b) || (out.length ? loin(b) - loin(a) || a - b : a - b))[0];
  while (out.length < but + club.length) out.push({ ...(reste.shift() || seul(neuf).sort((a, b) => fois(a) - fois(b))[0]), d: libre() });
  return ranger(out);
}

// ---------- La semaine d'après. Les séances placées portent ps : le premier jour de leur semaine
export const okSem = s => !!s && /^\d{4}-\d\d-\d\d$/.test(s.f);
export const lot = (S, f) => [...S.plan, ...S.events].filter(x => x.ps === f && f);
const fait = x => x.tpl ? !!x.log : !!(x.feel || x.ok);
// Finie quand tout est fait ou passé, et au plus tard au bout de sept jours. Sans réponse, la question disparaît une semaine plus tard
export function bilan(S, today) {
  const s = S.set.sem; if (!okSem(s) || s.no || S.prog?.length) return null; const l = lot(S, s.f), n = l.filter(fait).length;
  return l.length && today < addDays(s.f, 14) && (today >= addDays(s.f, 7) || l.every(x => fait(x) || x.date < today)) ? { n, of: l.length } : null;
}
// Un peu plus : une troisième série en muscu, l'étape suivante en course, sinon environ 20 %, un tour ou cinq minutes. null : rien à ajouter
export function plus(r) {
  if (r.k === 't') return r.x.cat === 'mob' || r.x.circ || !r.x.items.some(i => i.sets < 3) ? null : { ...r, x: { ...r.x, items: r.x.items.map(i => ({ ...i, sets: Math.max(3, i.sets) })) } };
  if (r.k !== 's') return null; const j = JSON.stringify(r.x.b), i = ETAPES.findIndex(b => JSON.stringify(build(b)) === j);
  if (i >= 0) return i + 1 < ETAPES.length ? { ...r, x: { ...r.x, b: build(ETAPES[i + 1]) } } : null;
  const st = flat(r.x), z = Math.max(...st.map(s => s.z)), v = Math.max(...st.filter(s => s.z >= Math.min(2, z) && s.u === 't').map(s => s.v), 0), t = Math.max(...r.x.b.map(x => x.r)), b = scaleB(r.x.b, t > 1 ? Math.max(1.2, (t + 1) / t) : v < 600 ? 1.2 : (v + 300) / v); return JSON.stringify(b) === j ? null : { ...r, x: { ...r.x, b } };
}
// La même semaine, aux mêmes jours, à partir de from. more : un peu plus. bloc : une séance qui tombe sur un de ces jours passe au jour libre le plus proche, un cours est laissé de côté pendant une pause (hors)
export function suite(S, from, more, bloc = [], hors = []) {
  const f = S.set.sem.f, l = lot(S, f).flatMap(x => {
    const d = mod(jour(x.date) - jour(from)), t = x.tpl && S.tpls.find(t => t.id === x.tpl), q = x.wo && S.seqs.find(q => q.id === x.wo);
    const r = t ? { ...muscu(structuredClone(t)), d } : q ? { ...sport(structuredClone(q)), d } : x.tpl || x.wo ? null : { d, k: 'c', sp: x.sp || 'volley', min: x.min, ...(x.h && { h: x.h }), ...(x.place && { place: x.place }) };
    return r ? [r] : [];
  }).filter(r => r.k !== 'c' || !hors.includes(r.d)); const libres = () => [0, 1, 2, 3, 4, 5, 6].filter(d => !bloc.includes(d) && !l.some(r => r.d === d));
  l.filter(r => r.k !== 'c' && bloc.includes(r.d)).forEach(r => { const d = libres().sort((a, b) => Math.abs(a - r.d) - Math.abs(b - r.d))[0]; if (d === undefined) l.splice(l.indexOf(r), 1); else r.d = d; });
  return ranger(more ? l.map(r => { const p = plus(r); return p ? { ...p, up: 1 } : r; }) : l);
}
// Le cours de ce sport déjà au calendrier ce jour-là : la saison du club et la première semaine peuvent donner les mêmes jours
export const cours1 = (S, sp, date) => S.events.find(e => e.date === date && e.kind === 'entr' && !e.wo && (e.sp || 'volley') === sp);
// Range les séances dans l'état : une séance déjà là est reprise, mise à jour seulement si elle a grandi
export function poser(S, l, from, uid, min) {
  for (const r of l) {
    const date = addDays(from, r.d), ps = from;
    if (r.k === 'c') { const o = cours1(S, r.sp, date); if (o) { o.ps = ps; continue; } S.events.push({ id: uid(), sp: r.sp, date, kind: 'entr', feel: 0, h: r.h || '', min: r.min, ...(r.place && { place: r.place }), ps }); continue; }
    if (r.k === 't') { const o = S.tpls.find(t => t.id === r.x.id); if (!o) S.tpls.push(structuredClone(r.x)); else if (r.up) o.items = structuredClone(r.x.items); S.plan.push({ id: uid(), date, tpl: r.x.id, ps }); continue; }
    const b = JSON.stringify(r.x.b); let q = S.seqs.find(q => r.x.id ? q.id === r.x.id : !q.pg && q.sp === r.sp && q.name === r.x.name && JSON.stringify(q.b) === b); if (!q) S.seqs.push(q = { ...structuredClone(r.x), id: r.x.id || uid() }); else if (r.up) q.b = structuredClone(r.x.b);
    S.events.push({ id: uid(), sp: r.sp, date, kind: 'entr', feel: 0, h: '', min: min(r), wo: q.id, name: q.name, ps });
  }
}
export const duree = t => estimate(t.items);
