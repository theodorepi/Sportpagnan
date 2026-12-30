// Ma course : temps visé, allure, estimation du jour, passages et résultat d'une épreuve de distance. Aucun accès à l'écran ici.
// Une course est un événement de type « match » d'un sport de distance. Partout : temps en minutes, distances en kilomètres.
// e.but = { t minutes visées, km distance de l'épreuve }. km y est gardé à part : après la course, e.km devient la distance relevée.
// Avant ce champ, l'objectif était un texte libre (e.aim) : on y lit un temps quand il y en a un, sinon il reste affiché tel quel.
// Pour construire dessus : prochaine (la course), but (temps visé), reste (jours et semaines), vaut (niveau du jour), cible (allure à tenir).
import { DAY, clock, dur, evDone, kdate, nf } from './logic.js';
import { races } from './forme.js';

const nb = x => typeof x === 'number' && isFinite(x) && x > 0;
const T_MAX = 6000, KM_MAX = 5000;
export const okBut = b => !!b && typeof b === 'object' && nb(b.t) && b.t <= T_MAX && (b.km === undefined || (nb(b.km) && b.km <= KM_MAX));
// Le temps visé tel qu'il s'enregistre, ou null
export const poser = (t, km) => { const b = { t, ...(km && { km }) }; return okBut(b) ? b : null; };

// ---------- Sports
// Allure tenue d'un bout à l'autre : allure, passages et séances « allure course ». À vélo, la vitesse n'est qu'une moyenne.
// Trail, VTT, ski, randonnée, triathlon : relief ou enchaînement, le temps seul. Une allure moyenne n'y voudrait rien dire.
const TENUE = ['running', 'marche', 'natation', 'rameur'], MOYENNE = ['velo', 'ht'];
export const tenue = s => TENUE.includes(s.id);
export const chiffree = s => tenue(s) || MOYENNE.includes(s.id);
// Minutes par kilomètre possibles. Plus vite, le temps saisi veut dire autre chose. Plus lentement aussi : « 4:30 » pour 10 km est une allure.
const VITE = { trail: 2.4, marche: 4, rando: 3, natation: 7, velo: .9, ht: .9, vtt: 1.2, rameur: 2.3, ski: .9, triathlon: 1.1 };
const LENT = { running: 15, marche: 25, natation: 70, velo: 12, ht: 12, rameur: 15, trail: 30, triathlon: 20 };
const vite = (s, km) => s.id === 'running' ? km < 3 ? 2 : km < 20 ? 2.4 : 2.65 : VITE[s.id] || .5; // juste sous les records du monde
const possible = (t, km, s) => t / km >= vite(s, km) && t / km <= (LENT[s.id] || 60);

// ---------- Lire un temps saisi
// « 45 », « 45 min », « 44:30 », « 44.30 », « 1:45:00 », « 1h45 », « 1 h 45 min 30 ». Des minutes, ou 0 si ce n'est pas un temps
function minutes(txt) {
  const t = String(txt ?? '').toLowerCase().replace(/\s/g, '')
    .replace(/(\d)(?:min|mn|m|['’′])(?=\d)/g, '$1:').replace(/(\d)(?:min|mn|m|['’′])$/, '$1') // 44’30, 45 min
    .replace(/(\d)(?:s|sec|["″”]|''|’’)$/, '$1').replace(/[.,](?=\d\d(?!\d))/g, ':'); // 44.30 veut dire 44:30, jamais 44 minutes et 18 secondes
  const ok = (...l) => l.every(x => x === undefined || +x < 60); // « 1:75 » n'est pas un temps
  if (/^\d{1,4}$/.test(t)) return +t;
  const h = t.match(/^(\d{1,2})h(?:(\d{1,2})(?::(\d{1,2}))?)?$/);
  if (h) return ok(h[2], h[3]) ? +h[1] * 60 + +(h[2] || 0) + +(h[3] || 0) / 60 : 0;
  const m = t.match(/^(\d{1,3}):(\d\d)(?::(\d\d))?$/);
  if (!m || !ok(m[2], m[3])) return 0;
  return m[3] === undefined ? +m[1] + +m[2] / 60 : +m[1] * 60 + +m[2] + +m[3] / 60;
}
// La distance tranche : sur un semi « 1:45 » veut dire 1 h 45, sur un marathon « 4 » veut dire 4 h, sur 50 m « 35 » veut dire 35 s. 0 si rien ne va
export function lire(txt, km = 0, s = {}) {
  const t = minutes(txt);
  if (!t || t > T_MAX) return 0;
  if (!km || possible(t, km, s)) return t;
  if (!/h|[:.,].*[:.,]/.test(String(txt).toLowerCase()) && t <= 100 && possible(t * 60, km, s)) return Math.round(t * 60);
  return /^\s*\d{1,3}\s*(?:s|sec)?\s*$/i.test(txt) && possible(t / 60, km, s) ? t / 60 : 0;
}
// L'ancien objectif : « sub 45 », « moins de 1h45 », « 45 min ». Un nombre seul peut être une place, et « finir » reste un texte
export function ancien(aim, km, s = {}) {
  const x = String(aim || '').toLowerCase().trim(), y = x.replace(/^(?:(?:sub|moins de|sous(?: les)?|en|<|viser|faire|objectif)\s*)+/, '');
  return !km || (x === y && /^\d+$/.test(y)) ? 0 : lire(y, km, s);
}
// Temps visé d'une course : { t, km (0 si inconnue), txt 1 s'il vient de l'ancien texte } ou null
export function but(e, s) {
  if (okBut(e?.but)) return { t: e.but.t, km: e.but.km || e.km || 0 };
  const t = ancien(e?.aim, e?.km, s);
  return t ? { t, km: e.km, txt: 1 } : null;
}

// ---------- Écrire un temps, un écart, une allure
const INS = '\u00a0', p2 = n => String(n).padStart(2, '0');
// « 1 h 45 », « 45 min », et les secondes seulement quand il y en a : « 44:30 »
export const temps = t => { const s = Math.round(t * 60); return s % 60 || s < 60 ? clock(s) : dur(s / 60).replace(/ /g, INS); };
// Écart en secondes : « 48 s », « 1 min 12 », « 1 h 02 »
export function ecart(sec) {
  const s = Math.abs(Math.round(sec)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, r = s % 60;
  if (h) return `${h}${INS}h${m ? INS + p2(m) : ''}`;
  return m ? `${m}${INS}min${r ? INS + p2(r) : ''}` : `${r}${INS}s`;
}
// Arrondie du côté qui tient l'objectif : à 4:59 au kilomètre, on finit un marathon après 3 h 30, il faut 4:58
export function allure(s, km, t) {
  if (!chiffree(s) || !nb(km) || !nb(t)) return '';
  const bas = v => clock(Math.floor(v + 1e-6));
  if (s.pace === 'h') return `${nf(Math.ceil(km / t * 600 - 1e-6) / 10)} km/h`;
  return s.pace === '100' ? `${bas(t * 6 / km)} /100 m` : `${bas(t * 60 / km)} /km`;
}

// ---------- La date
// { j jours, sem semaines, txt }. j négatif et txt vide : la date est passée
export function reste(today, date) {
  const j = Math.round((kdate(date) - kdate(today)) / DAY), sem = Math.round(j / 7);
  const txt = j < 0 ? '' : !j ? 'Aujourd’hui' : j === 1 ? 'Demain' : j < 14 ? `Dans ${j} jours` : `Dans ${sem} semaines`;
  return { j, sem, txt };
}
// La prochaine épreuve pas encore faite. est : ce qui compte comme une épreuve, max : jours devant soi
export function prochaine(events, today, est = () => true, max = Infinity) {
  const l = events.filter(e => e.kind === 'match' && e.date >= today && !evDone(e) && est(e) && reste(today, e.date).j <= max), k = e => e.date + (e.h || '');
  return l.sort((a, b) => k(a) < k(b) ? -1 : 1)[0] || null;
}

// ---------- Le niveau du jour sur cette distance
// { t, k: 'est', de, a: fourchette, act: sortie de départ, dur: courue à fond, sinon t est un minimum à ta portée } ou { t, k: 'rec', act } ou null
// Running : la formule de forme.js, avec ses limites. Ailleurs, rien de sûr à calculer : seulement ton meilleur temps sur la même distance.
const KM_MIN = 3, KM_FIN = 60; // en dessous et au-delà, la formule ne vaut plus rien
export function vaut(as, today, s, km) {
  if (!nb(km)) return null;
  if (s.id === 'running') {
    const r = km >= KM_MIN && km <= KM_FIN && races(as, today, [[km, '']]), x = r && r.list[0];
    return x?.from ? { t: x.t, k: 'est', act: x.from, dur: r.hard, ...fourchette(x.t, km, x.from.e.km) } : null;
  }
  if (!tenue(s)) return null;
  const act = as.filter(a => a.sp === s.id && a.date <= today && a.min > 0 && a.e?.km && Math.abs(a.e.km / km - 1) <= .02).sort((p, q) => p.min / p.e.km - q.min / q.e.km)[0];
  return act ? { t: act.min / act.e.km * km, k: 'rec', act } : null;
}
// Un repère, pas une mesure : 2 % autour d'une distance voisine, 4 % sinon. Plus lent si le marathon n'est déduit que de courses courtes.
// Ces marges sont des choix de l'appli.
function fourchette(t, km, km0) {
  const m = Math.abs(Math.log(km / km0)) < .25 ? .02 : .04, pas = t < 30 ? 1 / 6 : t < 75 ? .5 : 1;
  return { de: Math.floor(t * (1 - m) / pas) * pas, a: Math.ceil(t * (1 + m + (km > 41 && km0 < 35 ? .04 : 0)) / pas) * pas };
}
// Le temps visé face au niveau du jour : { k 'portee', 'loin', 'marge' ou 'flou' (on ne sait pas), d secondes à gagner, arrondies comme une estimation }
export function face(v, t) {
  const d = (v.t - t) * 60;
  if (v.k === 'rec') return { k: d > 0 ? 'loin' : 'marge', d };
  if (!v.dur && d > 0) return { k: 'flou', d: 0 }; // une sortie tranquille ne dit pas ce qu'on vaut à fond
  const pas = Math.abs(d) < 60 ? 10 : Math.abs(d) < 300 ? 30 : 60;
  return { k: t < v.de - 1e-6 ? 'loin' : t > v.a + 1e-6 ? 'marge' : 'portee', d: Math.round(d / pas) * pas };
}
// Sortie à faire pour avoir une estimation, en kilomètres. 0 s'il n'y a rien à attendre
export const manque = (s, km) => s.id === 'running' && km >= KM_MIN && km <= KM_FIN ? Math.max(3, Math.ceil(km / 4.4)) : 0;

// ---------- Temps de passage à allure régulière : [{ km, t secondes, n nom }], dix au plus, l'arrivée comprise
export function passages(s, km, t) {
  if (!tenue(s) || !nb(km) || !nb(t)) return [];
  const m = Math.round(km * 1000), marathon = m > 41000 && m < 43500, l = [];
  const pas = s.m ? [50, 100, 250, 500, 1000, 2000, 5000].find(p => m / p <= 10) : m <= 10080 ? 1000 : m <= 50000 ? 5000 : m <= 1e5 ? 10000 : 0;
  if (!pas || m / pas < 2) return [];
  for (let d = pas; d < m - pas * .08; d += pas) l.push(d); // un passage collé à l'arrivée n'apprend rien
  if (marathon) l.push(m / 2);
  const nom = d => d === m ? 'Arrivée' : marathon && d === m / 2 ? 'Semi' : s.m ? `${nf(d, 0)} m` : `${nf(d / 1000)} km`;
  return [...l.sort((a, b) => a - b), m].map(d => ({ km: d / 1000, t: Math.round(t * 60 * d / m), n: nom(d) }));
}

// ---------- Après la course : écart avec le temps visé, en secondes (positif : plus vite). null si la distance n'est pas celle prévue
export function bilan(e, s) {
  const b = but(e, s);
  if (!b || e.kind !== 'match' || !evDone(e) || !(e.min > 0) || (b.km && e.km && Math.abs(e.km / b.km - 1) > .05)) return null;
  const d = Math.round(b.t * 60) - Math.round(e.min * 60);
  return { d, t: b.t, txt: d > 0 ? `Objectif battu de ${ecart(d)}` : d ? `${ecart(d)} de plus que visé` : 'Objectif atteint, à la seconde' };
}

// ---------- Séances « allure course » ou « allure objectif » : l'allure de la prochaine course de ce sport
export const ALLURE = /^allure (?:de )?(?:course|objectif|visée)(?!\p{L})/iu;
export function cible(events, today, s) {
  if (!tenue(s)) return '';
  const e = prochaine(events, today, e => (e.sp || 'volley') === s.id && !!but(e, s)?.km), b = e && but(e, s);
  return b ? allure(s, b.km, b.t) : '';
}
// Étapes d'une séance avec l'allure en détail : l'écran, le mode géant et la voix la reprennent sans rien savoir de la course
export const avec = (b, al) => !al ? b : b.map(x => ({ ...x, st: x.st.map(y => ALLURE.test(y.n) && !y.g ? { ...y, g: al } : y) }));
