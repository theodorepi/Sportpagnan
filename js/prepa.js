// « Me préparer » : un plan jusqu'à une course à pied, à partir de ce que la personne court vraiment. Aucun accès à l'écran ici.
// Le plan sort au format des programmes créés (plans.js), une liste de séances par semaine dans ov, avec en plus co = { e course, d jour, km }.
// Une semaine est une période de sept jours qui finit le jour de la course ou un multiple de sept jours avant : l'allègement tombe juste quel que soit le jour J.
import { DAY, addDays, evDone, kdate } from './logic.js';
import { build } from './seances.js';
import { blank } from './plans.js';
import { shape } from './forme.js';
import { baseOf } from './sports.js';

// Ce que disent les études, chacune avec son lien (et '42' si elle ne parle que du marathon), puis les choix de l'appli. Affichés sous le plan. Chaque phrase a été comparée au résumé de l'étude : ne rien ajouter sans refaire cette lecture
export const VU = [
  ['Chez 5 205 coureurs, il y avait plus de blessures après une sortie de plus de 10 % au-dessus de la plus longue du mois. Le plan ne le fait jamais, sans rien garantir pour autant.', 'Frandsen et coll., 2025', 'https://doi.org/10.1136/bjsports-2024-109380'],
  ['Baisser le volume de 41 à 60 % avant l’épreuve, en gardant la vitesse, améliore les temps en endurance.', 'Wang et coll., 2023, 14 études', 'https://doi.org/10.1371/journal.pone.0282838'],
  ['Avant un marathon, baisser régulièrement pendant trois semaines allait avec un meilleur temps que baisser à peine. C’est un lien, pas une preuve.', 'Smyth et Lawlor, 2021, 158 000 coureurs', 'https://doi.org/10.3389/fspor.2021.735220', '42'],
  ['Sur marathon, moins de 40 km par semaine ou aucune sortie de 25 km allait avec un temps plus lent.', 'Fokkema et coll., 2020', 'https://doi.org/10.1111/sms.13725', '42'],
  ['Sur 10 km, courir surtout facile fait progresser au moins autant que courir plus souvent à allure moyenne.', 'Muñoz et coll., 2014, 30 coureurs', 'https://doi.org/10.1123/ijspp.2012-0350'],
  ['Monter de 10 % par semaine n’a pas évité de blessures à des débutants : la hausse douce du plan est une prudence, pas une garantie.', 'Buist et coll., 2008', 'https://doi.org/10.1177/0363546507307505'],
  ['Un entraîneur conseille 24 à 40 km par semaine avant de commencer un plan marathon.', 'Hal Higdon, TrainingPeaks', 'https://www.trainingpeaks.com/blog/weekly-mileage-before-starting-a-marathon-training-program/', '42'],
];
export const CHOIX = 'partir de la moyenne de tes quatre dernières semaines, monter de 8 % par semaine avec une semaine plus légère sur quatre, courir à l’allure de course une fois par semaine, ne pas enchaîner deux très longues sorties avant un marathon. La durée des plans et les distances minimales aussi.';

// ---------- Les quatre distances
// de, a : distances acceptées. max : semaines au plus. al : part du volume gardée les dernières semaines. base : km par semaine au départ.
// mini : sortie longue sans laquelle le plan est refusé, long : celle qu'il vise quand le volume le permet, lmax et tmax (minutes) : au-delà, elle n'est plus allongée. vol : volume où la hausse s'arrête. rep : fractions en mètres, fmax : leur total
export const DIST = [
  { id: '5', nom: '5 km', un: 'un 5 km', km: 5, de: 4, a: 6.5, max: 10, al: [.5], base: 8, jours: 2, mini: 5, long: 6, lmax: 10, tmax: 80, vol: 30, rep: [400, 500, 1000], fmax: 5000, z: 3 },
  { id: '10', nom: '10 km', un: 'un 10 km', km: 10, de: 8, a: 12, max: 12, al: [.7, .45], base: 10, jours: 2, mini: 6.5, long: 10, lmax: 16, tmax: 110, vol: 40, rep: [500, 1000, 2000], fmax: 8000, z: 3 },
  { id: '21', nom: 'semi-marathon', un: 'un semi', km: 21.1, de: 18, a: 23, max: 16, al: [.7, .45], base: 15, jours: 2, mini: 14, long: 18, lmax: 20, tmax: 150, vol: 50, rep: [1000, 2000, 3000], fmax: 10000, z: 2 },
  { id: '42', nom: 'marathon', un: 'un marathon', km: 42.2, de: 41, a: 43.5, max: 20, al: [.8, .6, .4], base: 25, jours: 3, mini: 25, long: 30, lmax: 32, tmax: 180, vol: 65, rep: [2000, 3000, 5000], fmax: 15000, z: 2 },
];
export const distOf = km => DIST.find(d => km >= d.de && km <= d.a) || null;
export const sait = (sp, km) => sp === 'running' && !!distOf(km);

// ---------- Ce qui est vraiment couru
const ecart = (a, b) => Math.round((kdate(b) - kdate(a)) / DAY), tot = l => l.reduce((n, v) => n + v, 0), half = x => Math.round(x * 2) / 2, bas = x => Math.floor(x * 2 + 1e-9) / 2;
export const ALLURE = 6.5; // min/km, tant qu'aucune sortie n'en donne une
// { sem : km des quatre dernières périodes de sept jours, base : leur moyenne, long : la plus longue sortie des 30 derniers jours, al : allure habituelle, n sorties, jours : km par jour de semaine sur 8 semaines }
export function vecu(as, today) {
  const l = as.filter(a => a.e && baseOf(a.sp) === 'running' && a.date <= today && a.date > addDays(today, -56)), avec = l.filter(a => a.e.km > 0 && a.min > 0).slice(0, 12);
  const al = avec.length ? tot(avec.map(a => a.min)) / tot(avec.map(a => a.e.km)) : ALLURE, km = a => a.e.km > 0 ? a.e.km : (a.min || 0) / al, age = a => ecart(a.date, today);
  const sem = [3, 2, 1, 0].map(k => tot(l.filter(a => Math.floor(age(a) / 7) === k).map(km))), jours = Array.from({ length: 7 }, () => ({ n: 0, km: 0 }));
  l.forEach(a => { const j = jours[kdate(a.date).getDay()]; j.n++; j.km += km(a); });
  return { sem, base: tot(sem) / 4, long: Math.max(0, ...l.filter(a => age(a) <= 30).map(km)), al: Math.min(12, Math.max(3.5, al)), n: l.filter(a => age(a) < 28).length, jours };
}

// ---------- Les jours
const tour = (a, b) => Math.min((a - b + 7) % 7, (b - a + 7) % 7), lundi = d => (d + 6) % 7;
// Jours déjà pris chaque semaine : { jour : sports }. Cours de club de la saison, et tout ce qui revient au moins une semaine sur deux
export function pris(events, saisons, today) {
  const o = {}, add = (d, sp) => { (o[d] ||= new Set()).add(sp); }, c = {};
  for (const [sp, z] of saisons) if (z && z.to >= today) for (const d in z.days) add(d, sp);
  events.filter(e => !evDone(e) && !e.pg && baseOf(e.sp || 'volley') !== 'running' && e.date >= today && e.date < addDays(today, 28)).forEach(e => { const k = `${kdate(e.date).getDay()} ${e.sp || 'volley'}`; c[k] = (c[k] || 0) + 1; });
  for (const k in c) if (c[k] > 1) add(...k.split(' '));
  return Object.fromEntries(Object.entries(o).map(([d, s]) => [d, [...s]]));
}
// Jours proposés, trois au moins : ceux où la personne court déjà, sans les jours pris, puis les plus espacés
export function proposer(v, occ, d, jourJ) {
  const n = Math.min(5, Math.max(3, Math.round(v.n / 4))), libre = x => !occ[x], l = [];
  const vus = v.jours.map((j, i) => [i, j.n]).filter(([i, k]) => k > 1 && libre(i)).sort((a, b) => b[1] - a[1]).map(([i]) => i);
  for (const i of vus) if (l.length < n) l.push(i);
  while (l.length < n) {
    // Sans habitude : le week-end d'abord pour la sortie longue, et jamais la veille de la course si on peut l'éviter
    const note = x => (l.length ? Math.min(...l.map(y => tour(x, y))) : [0, 6].includes(x) ? 3 : 0) - (libre(x) ? 0 : 5) - (x === (jourJ + 6) % 7 ? .5 : 0) + ([2, 4, 0].includes(x) ? .2 : 0);
    l.push([0, 6, 2, 4, 3, 5, 1].filter(x => !l.includes(x)).sort((a, b) => note(b) - note(a))[0]);
  }
  return l.sort((a, b) => lundi(a) - lundi(b));
}
// Le jour de la sortie longue (celui où l'on court le plus, sinon le week-end), puis la séance rapide le plus loin possible. null si elles se touchent
export function roles(jours, v) {
  const moy = d => v.jours[d].n > 1 ? v.jours[d].km / v.jours[d].n : 0, top = Math.max(...jours.map(moy)), note = d => (top && moy(d) > top * .93 ? 2 : 0) + ([0, 6].includes(d) ? 1 : 0) + (d ? 0 : .1);
  for (const lg of [...jours].sort((a, b) => note(b) - note(a))) {
    const vit = jours.filter(d => tour(d, lg) > 1).sort((a, b) => tour(b, lg) - tour(a, lg) || lundi(a) - lundi(b))[0];
    if (vit !== undefined) return { lg, vit, f: jours.filter(d => d !== lg && d !== vit) };
  }
  return null;
}

// ---------- Les séances, toutes en distance : le total d'une semaine est exact
const kmT = k => `${String(k).replace('.', ',')} km`;
export const facile = k => ({ r: 'f', km: k, name: `Footing ${kmT(k)}`, ty: 'endu', b: [`${k}km|Footing facile|1`] });
export const longue = k => ({ r: 'l', km: k, name: `Sortie longue ${kmT(k)}`, ty: 'long', b: [`${k}km|Allure facile|1`] });
// m : mètres à l'allure de course, cap : km au plus en tout. Échauffement et retour au calme arrondissent le total au demi-kilomètre
// mini : distance à atteindre en allongeant l'échauffement, pour qui ne court que deux fois
export function rapide(d, m, cap, mini = 0) {
  const trot = x => x < 1000 ? 200 : 400, lim = bas(cap), fixe = lim < 4.5 ? 1.5 : 2, r1 = n => Math.round(n * 1000);
  const l = d.rep.map(x => ({ x, n: Math.min(8, Math.floor(m / x + 1e-9), Math.floor((lim - fixe) * 1000 / (x + trot(x)) + 1e-9)) })).filter(o => o.n > 1), o = l.filter(o => o.n > 2).at(-1) || l[0];
  if (!o) return null;
  const corps = o.n * (o.x + trot(o.x)) / 1000, km = Math.min(Math.max(bas(mini), Math.ceil((corps + (corps > 5 ? 4 : corps > 2.5 ? 3 : 2)) * 2) / 2), lim), reste = km - corps, fin = reste >= 3 ? 1.5 : reste >= 2 ? 1 : .5;
  return { r: 'v', km, vif: o.n * o.x / 1000, name: `${o.n} × ${o.x < 1000 ? `${o.x} m` : kmT(o.x / 1000)} allure course`, ty: 'spe', b: [`${r1(reste - fin)}m|Échauffement|1`, [o.n, `${o.x}m|Allure objectif|${d.z}`, `${trot(o.x)}m|Trot|0`], `${r1(fin)}m|Retour au calme|1`] };
}
// Mètres rapides : 19 % de la semaine, et jusqu'à 25 % quand la semaine est si courte qu'il ne resterait qu'une fraction
const vite = (d, V, part = 1) => Math.max(Math.min(d.fmax, V * 190) * part, V * 250 >= d.rep[0] * 2 ? d.rep[0] * 2 : 0);
const VMIN = 2.5; // km : en dessous, une sortie n'est plus une sortie

// Une semaine : V km visés, n sorties, cap : km au plus pour une sortie, need : sortie longue à atteindre, av : avancée du plan de 0 à 1, sa part grandit avec
function semaine(d, V, n, cap, need, lcap, part = 1, av = 0) {
  cap = Math.min(cap, lcap); const p = n < 3 ? .6 : .42; V = Math.min(V, n < 3 ? cap / p : cap * (1.85 + .8 * (n - 2))); // ce que ces sorties peuvent porter
  const q = rapide(d, vite(d, V, part), Math.min(cap, V * (n < 3 ? .42 : .37) < VMIN && V > 6.5 ? VMIN : V * (n < 3 ? .42 : .37)), n < 3 ? V * .4 : 0), Q = q?.km || 0;
  let L = Math.min(cap, Math.max(p * V, n < 3 ? 0 : Math.min(need, V * ((V < 16 ? .52 : .47) + .08 * av)))), f = Math.max(0, n - (q ? 2 : 1));
  if (V - Q - L < VMIN && f && V - Q - VMIN >= VMIN) L = Math.min(L, V - Q - VMIN);
  L = Math.max(L, Q);
  L = L < 7 ? Math.max(Math.min(VMIN, cap), L) : bas(L); // au demi-kilomètre près, 10 % d'une petite sortie se perdraient
  L = Math.floor(L * 10 + 1e-9) / 10; f = Math.min(f, Math.floor((V - Q - L) / VMIN + .01));
  const l = [longue(L)]; if (q) l.push(q);
  let r = Math.max(0, V - Q - L); for (let i = f; i > 0; i--) { const k = Math.max(VMIN, Math.min(bas(cap), bas(Math.min(L * .8, Math.max(12, L * .55))), half(r / i))); if (k <= bas(cap)) { l.push(facile(k)); r -= k; } }
  return l;
}
// La dernière semaine : pas de sortie longue, la vitesse reste, de moins en moins de kilomètres
function derniere(d, V, n, cap) {
  const q = n > 0 ? rapide(d, vite({ ...d, fmax: d.fmax / 2 }, V), Math.min(cap, Math.max(VMIN, V * .7))) : null, l = q ? [q] : []; let r = V - (q?.km || 0);
  for (let i = n - l.length; i > 0; i--) { const k = Math.min(bas(cap), i > 1 ? 8 : 5 /* la dernière tombe deux ou trois jours avant */, half(r / i)); if (k < VMIN) { r = Math.max(r, 0); if (r < VMIN - .5 || i > 1) continue; } const x = Math.max(VMIN, k); if (x > cap) continue; l.push(facile(x)); r -= x; }
  return l.length || !n ? l : [facile(VMIN)];
}

// Semaines du plan : [{ l séances, km, k: 'monte', 'leger' ou 'baisse' }]. doux : la première est allégée
export function semaines(d, v, n, nb, o = {}) {
  const T = Math.min(d.al.length, n), B = n - T, out = [], hist = [v.long], lim = Math.min(v.base * 2, Math.max(v.base, d.vol)), lcap = Math.min(d.lmax, d.tmax / v.al);
  const cap = () => Math.max(...hist.slice(-4)) * 1.1; let niv = v.base, haut = v.base, hl = 0, dernier = v.base; // cap : la source porte sur 30 jours, quatre semaines d'avant suffisent
  const tenu = w => { const km = tot(w.l.map(s => s.km)); out.push({ ...w, km }); hist.push(Math.max(...w.l.map(s => s.km), 0)); return km; };
  for (let k = 0; k < B; k++) {
    const leger = (k === 0 && o.doux) || (k % 4 === 3 && k < B - 1);
    if (k && !leger) niv = Math.min(lim, niv * 1.08); const V = leger ? niv * .75 : Math.min(niv, haut * 1.1);
    const avant = d.id === '42' && out.length && out.at(-1).k === 'monte' ? plusLongue(out.slice(-1)) : 0, court = avant >= besoin(d, v); // marathon : jamais deux très longues sorties d'affilée
    const l = semaine(d, V, nb, cap(), leger ? 0 : Math.min(d.long, lcap), leger ? Math.max(VMIN, Math.min(lcap, hl || v.long) * .8) : court ? avant * .75 : lcap, leger ? .7 : o.suite ? 1 : [.6, .8][k] || 1, k / Math.max(1, B - 1)), km = tenu({ l, k: leger ? 'leger' : 'monte' });
    if (!leger) { haut = Math.max(k ? haut : 0, km); hl = Math.max(hl, ...l.filter(s => s.r === 'l').map(s => s.km)); dernier = km; }
  }
  if (!B) { haut = v.base; hl = v.long; dernier = v.base; }
  d.al.slice(-T).forEach((a, i) => { const V = haut * a, fin = i === T - 1, prev = out.at(-1)?.km ?? dernier, W = Math.min(V, prev * .95);
    tenu({ k: 'baisse', l: fin ? derniere(d, W, o.fin ?? nb, Math.min(cap(), 10)) : semaine(d, W, nb, Math.min(cap(), Math.max(VMIN, hl * (i === T - 2 ? .65 : .8))), 0, lcap) }); });
  return out;
}
const besoin = (d, v) => Math.min(d.mini, bas(d.tmax / v.al));
const monte = (d, v, n, nb) => semaines(d, v, n, nb).filter(w => w.k !== 'baisse');
const plusLongue = W => Math.max(0, ...W.flatMap(w => w.l.filter(s => s.r === 'l').map(s => s.km)));
// Le nombre de jours choisi ne fait jamais basculer la réponse : on regarde ce qui tient avec trois ou quatre sorties, et tient dit si deux suffisent
const parJours = (d, v, n) => [3, 4].map(j => monte(d, v, n, j));
// Le niveau est-il suffisant avant l'allègement ? Un marathon demande aussi le volume de la source
const pret = (d, v, n) => parJours(d, v, n).some(W => plusLongue(W) >= besoin(d, v) && (d.id !== '42' || W.some(w => w.km >= 40)));

// Ces jours-là suffisent-ils ? Un peu de souplesse : la réponse de fond est donnée par refus
export const tient = (d, v, n, nb) => plusLongue(monte(d, v, n, nb)) >= besoin(d, v) * .78;

// ---------- Possible ou pas
// null si le plan tient. Sinon { k: 'rien' aucune sortie, 'court' trop près, 'jours', 'volume' départ trop bas, 'long' sortie longue hors de portée, a, b : ce qu'on a et ce qu'il faut, autre : distance qui tient, sem : semaines qu'il faudrait }
// suite : plan déjà commencé, on le refait tant qu'il reste un minimum de course dans les jambes
export function refus(d, v, today, date, suite) {
  if (suite) return v.base < 6 || v.long < VMIN ? { k: 'rien' } : null;
  const n = combien(today, date), autre = () => [...DIST].reverse().find(x => x.km < d.km && n >= x.al.length + 2 && v.base >= x.base && pret(x, v, Math.min(n, x.max)));
  if (v.n < 3 || v.base < DIST[0].base || !v.long) return { k: 'rien' };
  // Une ou deux semaines avant l'allègement ne construisent rien : le plan ne vaut que si la sortie longue est déjà là
  if (n <= d.al.length || (n < d.al.length + 2 && !pret(d, v, n))) return { k: 'court', j: ecart(today, date), autre: v.long < besoin(d, v) ? autre() : undefined };
  if (v.base < d.base) return { k: 'volume', a: v.base, b: d.base, autre: autre() };
  if (pret(d, v, Math.min(n, d.max))) return null;
  let sem = 0; for (let k = n + 1; k <= d.max && !sem; k++) if (pret(d, v, k)) sem = k;
  return { k: 'long', a: Math.max(...parJours(d, v, Math.min(n, d.max)).map(plusLongue)), b: besoin(d, v), sem, autre: autre() };
}
// Semaines entières jusqu'à la course, en comptant aujourd'hui
export const combien = (today, date) => Math.floor((ecart(today, date) + 1) / 7);

// ---------- Le plan daté
// o : { e course, d distance, v vécu, jours, today, events, suite (plan refait en route), doux }
// Rend { from, n, sem: [{ from, km, k, l: [{ d, date, r, km, name, ty, b }] }], bouge : séances déplacées pour un match, saute : retirées }
export function plan({ e, d, v, jours, today, events, doux, suite }) {
  const n = Math.min(d.max, combien(today, e.date)), from = addDays(e.date, 1 - 7 * n), R = roles(jours, v); if (!R || n < 1) return null;
  const veille = addDays(e.date, -1), fin = jours.filter(x => { const t = jourDans(addDays(from, 7 * (n - 1)), x); return t < veille; }), sem = semaines(d, v, n, jours.length, { doux, suite, fin: fin.length });
  const match = new Map(events.filter(x => x.kind === 'match' && x.id !== e.id && !evDone(x)).map(x => [x.date, x])); let bouge = 0, saute = 0;
  const out = sem.map((w, k) => {
    const a = addDays(from, 7 * k), z = addDays(a, 6), dern = k === n - 1, l = [];
    // Une autre course à pied dans la semaine remplace la séance rapide
    const course = [...match.values()].some(x => x.date >= a && x.date <= z && baseOf(x.sp || 'volley') === 'running');
    const f = dern ? [...fin].sort((x, y) => jourDans(a, x) < jourDans(a, y) ? -1 : 1) : R.f, vj = dern ? [...f].sort((x, y) => Math.abs(ecart(jourDans(a, x), e.date) - 4) - Math.abs(ecart(jourDans(a, y), e.date) - 4))[0] : R.vit, reste = f.filter(x => !dern || x !== vj || !w.l.some(s => s.r === 'v'));
    // Les footings vont d'abord loin des deux grosses séances
    if (!dern) reste.sort((x, y) => Math.min(tour(y, R.lg), tour(y, R.vit)) - Math.min(tour(x, R.lg), tour(x, R.vit)) || lundi(x) - lundi(y));
    for (const s of [...w.l].sort((x, y) => 'lvf'.indexOf(x.r) - 'lvf'.indexOf(y.r))) {
      if (s.r === 'v' && course) { saute++; continue; }
      let x = s.r === 'l' ? R.lg : s.r === 'v' ? vj : reste.shift(); if (x === undefined) continue; let date = jourDans(a, x);
      const occ = t => match.has(t) || l.some(y => y.date === t) || jours.some(j => jourDans(a, j) === t);
      const colle = t => s.r !== 'f' && l.some(y => y.r !== 'f' && Math.abs(ecart(y.date, t)) < 2);
      if (match.has(date)) { const t = [1, -1, 2, -2].map(q => addDays(date, q)).find(t => t >= a && t <= z && t >= today && t < (dern ? veille : addDays(z, 1)) && !occ(t) && !colle(t)); if (!t) { saute++; continue; } date = t; bouge++; }
      l.push({ ...s, date, d: kdate(date).getDay() });
    }
    l.sort((x, y) => x.date < y.date ? -1 : 1); return { from: a, k: w.k, km: tot(l.map(s => s.km)), l };
  });
  return { from, n, sem: out, bouge, saute };
}
const jourDans = (a, d) => addDays(a, (d - kdate(a).getDay() + 7) % 7);
// Première semaine allégée quand la charge récente est nettement au-dessus de l'habitude
export const charge = (as, today) => shape(as, today)?.st === 'charge';

// Ce qui entre dans S : { p programme, seqs }. Une même séance n'existe qu'une fois
export function ranger(P, e, uid) {
  const id = uid(), p = { ...blank(id), name: String(e.opp || '').trim().slice(0, 80) || `Préparer ${distOf(e.km).un}`, n: P.n, co: { e: e.id, d: e.date, km: e.km } }, seqs = [], ids = {};
  const s = x => { const key = x.name + JSON.stringify(x.b), q = ids[key] ||= seqs[seqs.push({ id: uid(), sp: 'running', name: x.name, ty: x.ty, b: build(x.b), pg: id }) - 1]; return { id: uid(), d: x.d, k: 's', ref: q.id, sp: 'running', min: 0 }; };
  P.sem.forEach((w, k) => { p.ov[k] = { l: w.l.map(s) }; }); p.wk = P.sem[0].l.map(s); return { p, seqs };
}
// Sorties déjà prévues entre le début du plan et la course, hors programme
export const prevues = (events, from, to) => events.filter(e => (e.sp || 'volley') === 'running' && e.kind !== 'match' && !evDone(e) && !e.pg && e.date >= from && e.date < to);
