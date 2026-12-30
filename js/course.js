// Ma course : temps visé, allure, estimation du jour, passages et résultat d'une épreuve de distance. Aucun accès à l'écran ici.
// e.but = { t minutes visées, km distance de l'épreuve } sur un événement de type « match ». km y est gardé à part : après la course, e.km devient la distance relevée.
// Avant ce champ, l'objectif était un texte libre (e.aim) : on y lit un temps quand il y en a un, sinon il reste affiché tel quel.
import { DAY, clock, dur, evDone, kdate, nf } from './logic.js';
import { races } from './forme.js';

const nb = x => typeof x === 'number' && isFinite(x) && x > 0;
export const okBut = b => !!b && typeof b === 'object' && nb(b.t) && b.t <= 6000 && (b.km === undefined || (nb(b.km) && b.km <= 5000));
// Sports où l'allure se tient d'un bout à l'autre : allure, passages et séances « allure course ». À vélo, la vitesse n'est qu'une moyenne.
// Trail, VTT, ski, randonnée, triathlon : relief ou enchaînement, le temps seul. Une allure moyenne n'y voudrait rien dire.
const TENUE = ['running', 'marche', 'natation', 'rameur'], MOYENNE = ['velo', 'ht'];
export const tenue = s => TENUE.includes(s.id), chiffree = s => tenue(s) || MOYENNE.includes(s.id);
// Plus vite que ça, en minutes par kilomètre, un temps saisi veut dire autre chose
const VITE = { running: 2.2, trail: 2.2, marche: 4, rando: 3, natation: 7, velo: .9, ht: .9, vtt: 1.2, rameur: 2.3, ski: .9, triathlon: 1.1 }, vite = s => VITE[s.id] || .5;
// Et plus lentement que ça non plus : « 4:30 » pour 10 km est une allure, pas un temps
const LENT = { running: 15, marche: 25, natation: 70, velo: 12, ht: 12, rameur: 15, trail: 30, triathlon: 20 }, va = (t, km, s) => t / km >= vite(s) && t / km <= (LENT[s.id] || 60);

// ---------- Temps visé
// « 45 », « 45 min », « 44:30 », « 1:45:00 », « 1h45 », « 1 h 45 min 30 ». Renvoie des minutes, 0 si ce n'est pas un temps
function minutes(txt) {
  const t = String(txt ?? '').toLowerCase().replace(/\s/g, '').replace(/(\d)(?:min|mn|m|['’′])(?=\d)/g, '$1:').replace(/(\d)(?:min|mn|m|['’′])$/, '$1').replace(/(\d)(?:s|sec|["″])$/, '$1').replace(',', '.');
  const h = t.match(/^(\d{1,2})h(?:(\d{1,2})(?::(\d{1,2}))?)?$/); if (h) return +h[1] * 60 + +(h[2] || 0) + +(h[3] || 0) / 60;
  if (/^\d{1,4}(\.\d+)?$/.test(t)) return +t;
  const m = t.match(/^(\d{1,3}):(\d{1,2})(?::(\d{1,2}))?$/); return !m ? 0 : m[3] === undefined ? +m[1] + +m[2] / 60 : +m[1] * 60 + +m[2] + +m[3] / 60;
}
// Sur un semi, « 1:45 » veut dire 1 h 45 et sur un marathon « 4 » veut dire 4 h : la distance tranche. 0 si aucun des deux ne va
export function lire(txt, km = 0, s = {}) {
  const t = minutes(txt); if (!t || t > 6000) return 0; if (!km || va(t, km, s)) return t;
  return !/h|:.*:/.test(String(txt).toLowerCase()) && t <= 100 && va(t * 60, km, s) ? t * 60 : 0;
}
// L'ancien objectif : « sub 45 », « moins de 1h45 », « 45 min ». Un nombre seul peut être une place, et « finir » reste un texte
export function ancien(aim, km, s = {}) {
  const x = String(aim || '').toLowerCase().trim(), y = x.replace(/^(?:(?:sub|moins de|sous(?: les)?|en|<|viser|faire|objectif)\s*)+/, ''); return !km || (x === y && /^\d+$/.test(y)) ? 0 : lire(y, km, s);
}
export function but(e, s) {
  if (okBut(e?.but)) return { t: e.but.t, km: e.but.km || e.km || 0 };
  const t = ancien(e?.aim, e?.km, s); return t ? { t, km: e.km, txt: 1 } : null;
}

// ---------- Écriture des temps
export const temps = t => { const s = Math.round(t * 60); return s % 60 || s < 60 ? clock(s) : dur(s / 60).replace(/ /g, '\u00a0'); };
export const chrono = clock;
export const ecart = s => { s = Math.abs(Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, r = s % 60; return h ? `${h}\u00a0h${m ? `\u00a0${String(m).padStart(2, '0')}` : ''}` : m ? `${m}\u00a0min${r ? `\u00a0${String(r).padStart(2, '0')}` : ''}` : `${r}\u00a0s`; };
// Arrondie du côté qui tient l'objectif : à 4:59 au kilomètre, on finit un marathon après 3 h 30, il faut 4:58
export function allure(s, km, t) {
  if (!chiffree(s) || !nb(km) || !nb(t)) return ''; const bas = v => clock(Math.floor(v + 1e-6));
  return s.pace === 'h' ? `${nf(Math.ceil(km / t * 600 - 1e-6) / 10)} km/h` : s.pace === '100' ? `${bas(t * 6 / km)} /100 m` : `${bas(t * 60 / km)} /km`;
}

// ---------- Combien de temps reste-t-il
export function reste(today, date) {
  const j = Math.round((kdate(date) - kdate(today)) / DAY), sem = Math.round(j / 7);
  return { j, sem, txt: j < 0 ? '' : !j ? 'Aujourd’hui' : j === 1 ? 'Demain' : j < 14 ? `Dans ${j} jours` : `Dans ${sem} semaines` };
}
// La prochaine épreuve pas encore faite. est : ce qui compte comme une épreuve, max : jours devant soi
export const prochaine = (events, today, est = () => true, max = Infinity) => events.filter(e => e.kind === 'match' && e.date >= today && !evDone(e) && est(e) && reste(today, e.date).j <= max).sort((a, b) => a.date + (a.h || '') < b.date + (b.h || '') ? -1 : 1)[0] || null;

// ---------- Ce que tu vaux aujourd'hui sur cette distance : { t, k 'est' ou 'rec', a activité, dur } ou null
// Running : la formule de forme.js, avec ses limites. Ailleurs, rien de sûr à calculer : seulement ton meilleur temps sur la même distance.
export function vaut(as, today, s, km) {
  if (!nb(km)) return null;
  if (s.id === 'running') { const r = km >= 3 && km <= 60 && races(as, today, [[km, '']]), x = r && r.list[0]; return x?.from ? { t: x.t, k: 'est', a: x.from, dur: r.hard } : null; }
  if (!tenue(s)) return null;
  const a = as.filter(a => a.sp === s.id && a.date <= today && a.min > 0 && a.e?.km && Math.abs(a.e.km / km - 1) <= .02).sort((p, q) => p.min / p.e.km - q.min / q.e.km)[0];
  return a ? { t: a.min / a.e.km * km, k: 'rec', a } : null;
}
// Sortie à faire pour avoir une estimation, en kilomètres. 0 s'il n'y a rien à attendre
export const manque = (s, km) => s.id === 'running' && km >= 3 && km <= 60 ? Math.max(3, Math.ceil(km / 4.4)) : 0;

// ---------- Temps de passage à allure régulière : [{ km, t secondes, n nom }], dix au plus, l'arrivée comprise
export function passages(s, km, t) {
  if (!tenue(s) || !nb(km) || !nb(t)) return [];
  const m = Math.round(km * 1000), pas = s.m ? [50, 100, 250, 500, 1000, 2000, 5000].find(p => m / p <= 10) : m <= 10080 ? 1000 : m <= 50000 ? 5000 : m <= 1e5 ? 10000 : 0, l = [];
  if (!pas || m / pas < 2) return [];
  for (let d = pas; d < m - pas * .08; d += pas) l.push(d); // un passage collé à l'arrivée n'apprend rien
  if (m > 41000 && m < 43500) l.push(m / 2);
  return [...l.sort((a, b) => a - b), m].map(d => ({ km: d / 1000, t: Math.round(t * 60 * d / m), n: d === m ? 'Arrivée' : d === m / 2 && m > 41000 && m < 43500 ? 'Semi' : s.m ? `${nf(d, 0)} m` : `${nf(d / 1000)} km` }));
}

// ---------- Après la course : écart avec le temps visé, en secondes (positif : plus vite). null si la distance n'est pas celle prévue
export function bilan(e, s) {
  const b = but(e, s); if (!b || e.kind !== 'match' || !evDone(e) || !(e.min > 0) || (b.km && e.km && Math.abs(e.km / b.km - 1) > .05)) return null;
  const d = Math.round(b.t * 60) - Math.round(e.min * 60);
  return { d, t: b.t, txt: d > 0 ? `Objectif battu de ${ecart(d)}` : d ? `${ecart(d)} de plus que visé` : 'Objectif atteint, à la seconde' };
}

// ---------- Séances « allure course » ou « allure objectif » : l'allure de la prochaine course de ce sport
export const ALLURE = /^allure (?:de )?(?:course|objectif|visée)\b/i;
export function cible(events, today, s) {
  if (!tenue(s)) return ''; const e = prochaine(events, today, e => (e.sp || 'volley') === s.id && !!but(e, s)?.km), b = e && but(e, s); return b ? allure(s, b.km, b.t) : '';
}
// Étapes d'une séance avec l'allure en détail : l'écran, le mode géant et la voix la reprennent sans rien savoir de la course
export const avec = (b, al) => !al ? b : b.map(x => ({ ...x, st: x.st.map(y => ALLURE.test(y.n) && !y.g ? { ...y, g: al } : y) }));
