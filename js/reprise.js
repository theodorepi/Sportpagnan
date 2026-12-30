// Reprise après une vraie coupure sur un exercice : repartir un peu plus bas, puis revenir vite. Aucun accès à l'écran.
//
// Ce que disent les études :
// - après 14 jours d'arrêt, la force n'a pas baissé de façon mesurable : 1,7 % au développé couché, 0,9 % au squat, chez 12 sportifs
//   de force (Hortobágyi et coll., 1993, PMID 8371654) ;
// - elle tient jusqu'à 3 semaines, puis baisse plus vite ; 14,5 % de moins en moyenne pour des arrêts de 7 semaines en moyenne, chez des
//   joueurs de rugby et de football américain de haut niveau (McMaster et coll., 2013, doi 10.1007/s40279-013-0031-3) ;
// - plus l'arrêt dure, plus la baisse est grande, et elle touche davantage les séries longues que la force maximale, et les plus de
//   65 ans (Bosquet et coll., 2013, 103 études, doi 10.1111/sms.12047) ;
// - ce qui est perdu en 10 semaines revient vite à la reprise (Halonen et coll., 2024, doi 10.1111/sms.14739).
// Donc : deux ou trois semaines de vacances ne changent rien. De 3 à 4 semaines, l'appli ne propose juste pas de monter.
// Ce qui est un choix de l'appli, qu'aucune étude ne fixe : baisser dès 4 semaines ; les paliers de PALIERS ; doubler la baisse sur les
// répétitions et les secondes ; remonter d'un dixième par séance ; compter la moitié du poids du corps pour les mouvements qui n'en
// soulèvent qu'une partie.
import { DAY, dkey, kdate, historyOf, varOf } from './logic.js';
import { musclesOf } from './muscles.js';

export const SEUIL = 28, PAUSE = 21, VIF = 14; // baisser, ne plus monter, un muscle encore entraîné
const PALIERS = [[365, .3], [112, .2], [56, .15], [SEUIL, .1]]; // jours sans l'exercice, part de charge en moins
const jours = (a, b) => Math.round((kdate(dkey(b)) - kdate(dkey(a))) / DAY); // jours du calendrier : l'heure et le changement d'heure ne comptent pas
const max = (w, k) => Math.max(...w.map(s => s[k] || 0)), temps = t => t === 'sec' || t === 'secl';

// « 16 jours », « 6 semaines », « 5 mois », « plus d’un an »
export const duree = j => j < 28 ? `${j} jours` : j < 112 ? `${Math.floor(j / 7)} semaines` : j < 365 ? `${Math.floor(j / 30.4)} mois` : 'plus d’un an';

// Ses muscles principaux ont-ils continué à travailler avec d'autres exercices depuis moins de deux semaines ?
function entretenu(logs, e, now, exo) {
  const m = musclesOf(e).fort, vus = new Set(); if (!m.length) return false;
  for (const l of logs) if (l.t <= now && jours(l.t, now) < VIF) for (const i of l.items) { const x = exo(i.ex); if (i.ex !== e.id && x.cat !== 'mob' && i.sets.some(s => s.b > 0)) musclesOf(x).fort.forEach(k => vus.add(k)); }
  return m.filter(k => vus.has(k)).length * 2 >= m.length;
}

// Les secondes proposées restent dans l'objectif de la séance, comme dans mkItem (js/app.js)
const prevu = (e, it, b) => temps(e.type) ? Math.max(it.lo || 0, Math.min(it.hi || it.lo || b, b)) : b;

// Nouvelle valeur à la place de « was » : { f, was, v } avec f 'a' (charge ou lest) ou 'b' (répétitions ou secondes), null si rien ne change vraiment
function valeur(e, it, w, part, { step, bar, corps }) {
  const lest = e.type === 'pc' && max(w, 'a') > 0;
  if (e.type === 'kg' || lest) {
    const was = max(w, 'a'), poids = lest ? (corps || 70) * (e.bw ? 1 : .5) : 0;
    const v = Math.max(e.bar && !lest ? Math.min(bar, was) : 0, Math.round((was - (was + poids) * part) / step) * step);
    return was > 0 && v < was && (v > 0 || lest) ? { f: 'a', was, v: Math.round(v * 100) / 100 } : null;
  }
  const s = temps(e.type), pas = s ? 5 : 1, was = prevu(e, it, max(w, 'b')), v = Math.max(pas, Math.round(was * (1 - Math.min(.5, part * 2)) / pas) * pas);
  return was - v >= (s ? 5 : 2) ? { f: 'b', was, v } : null;
}
// e : exercice, it : sa place dans la séance (pour l'isométrique et l'excentrique, à part). o : { exo, step, bar, corps, gene }
// { k: 'pause' } pour garder la même charge sans monter, { k: 'bas', j, f, was, v } pour reprendre plus bas, { k: 'retour', f, was, v } à la séance d'après, null sinon
export function reprise(logs, e, it, now, o) {
  if (!['kg', 'pc', 'rep', 'sec', 'secl'].includes(e.type) || e.cat === 'mob') return null;
  const h = historyOf(logs, e.id, now, varOf(it)).filter(x => !x.circ), last = h.at(-1); if (!last) return null;
  // Fait autrement depuis (en circuit, en excentrique) : ce n'est pas une coupure
  const vu = Math.max(...logs.filter(l => l.t < now && l.items.some(i => i.ex === e.id && i.sets.some(s => s.b > 0))).map(l => l.t)), j = jours(vu, now);
  if (j >= PAUSE) {
    const n = PALIERS.findIndex(p => j >= p[0]), tient = entretenu(logs, e, now, o.exo); if (tient && j < 56) return null; if (n < 0) return { k: 'pause' };
    const part = tient ? .1 : PALIERS[o.gene ? Math.max(0, n - 1) : n][1], v = valeur(e, it, last.work, part, o);
    return v ? { k: 'bas', j, ...v } : { k: 'pause' }; // trop peu à enlever : même charge
  }
  // Retour au niveau d'avant : dès la séance suivante après une petite baisse, par étapes après une grosse. Jamais avec une gêne.
  if (o.gene) return null;
  let n = h.length - 1; while (n > 0 && jours(h[n - 1].t, h[n].t) < SEUIL) n--;
  if (!n || h.length - n > 4) return null;
  const av = h[n - 1].work, f = e.type === 'kg' || (e.type === 'pc' && max(av, 'a') > 0) ? 'a' : 'b', vise = w => f === 'b' ? prevu(e, it, max(w, 'b')) : max(w, 'a'), but = vise(av), was = vise(last.work);
  if (h.slice(n).some(x => vise(x.work) >= but)) return null; // déjà revenu, ou il n'a pas baissé
  const r = last.work.map(s => s.r).filter(x => x !== undefined), dur = r.length && r.reduce((a, b) => a + b, 0) / r.length <= .5;
  if (dur || (f === 'a' && last.work.filter(s => s.b < it.lo).length * 2 > last.work.length)) return null; // la reprise était déjà difficile
  const pas = f === 'a' ? o.step : temps(e.type) ? 5 : 1, plus = f === 'a' ? (but + (e.type === 'pc' ? (o.corps || 70) * (e.bw ? 1 : .5) : 0)) * .1 : but * .2;
  const v = Math.min(but, Math.round((Math.max(was + pas, Math.round((was + plus) / pas) * pas)) * 100) / 100);
  return { k: 'retour', f, was, v, but };
}
// Applique le conseil aux séries qui restent, en gardant leurs écarts entre elles (une série plus légère le reste)
export function appliquer(e, it, r, { step, bar }) {
  const a = r.f === 'a', pas = a ? step : temps(e.type) ? 5 : 1;
  for (const s of it.sets) if (!s.ok && !s.k) {
    const was = s[r.f], n = was === r.was || !was ? r.v : Math.max(a ? 0 : Math.min(pas, was), Math.min(r.v, Math.round(was * r.v / r.was / pas) * pas));
    s[r.f] = Math.round((a && e.bar && was >= bar ? Math.max(Math.min(bar, r.v), n) : n) * 100) / 100; if (a) s.a0 = s.a;
  }
}
// Les mots de l'écran : depuis quand, la valeur conseillée, celle d'avant
export function mots(r, e, nf) {
  const dit = (n, long) => r.f === 'a' ? !n ? 'sans lest' : `${nf(n, 2)} kg${e.type === 'pc' ? ' de lest' : ''}` : `${n} ${temps(e.type) ? long ? 'secondes' : 's' : long ? 'répétitions' : 'reps'}`;
  return { sans: r.j ? `Pas fait depuis ${duree(r.j)}` : '', v: dit(r.v, 1), was: r.f === 'a' ? `${nf(r.was, 2)} kg` : dit(r.was), a: r.f === 'a' && r.v ? 'à ' : '', ici: r.v ? `à ${dit(r.v)}` : 'sans lest' };
}
