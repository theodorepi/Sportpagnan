// Forme, fatigue, équilibre facile/intense, temps estimés en course et état du jour. Aucun accès à l'écran ici.
// as : liste d'activités { sp, date, min, l (muscu) ou e (événement) }, comme dans bilans.js. Tout renvoie null quand les données manquent.
// Des repères, pas des mesures médicales. Les seuils sont des choix de l'appli, les formules viennent des SOURCES.
import { DAY, addDays, kdate, loadOf } from './logic.js';
import { zones } from './cardio.js';

export const SOURCES = [
  ['Charge par l’effort ressenti : Foster et coll., 2001', 'https://pubmed.ncbi.nlm.nih.gov/11708692/'],
  ['Modèle forme et fatigue : Morton, Fitz-Clarke et Banister, 1990', 'https://doi.org/10.1152/jappl.1990.69.3.1171'],
  ['Durées de 42 et 7 jours : TrainingPeaks', 'https://www.trainingpeaks.com/learn/articles/the-science-of-the-performance-manager/'],
  ['Répartition facile et intense : Seiler et Kjerland, 2006', 'https://doi.org/10.1111/j.1600-0838.2004.00418.x'],
  ['Temps en course : Riegel, 1981', 'https://nku.edu/~longa/classes/mat375/docs/CrossCountry/riegel.pdf'],
  ['Écart sur marathon : Vickers et Vertosick, 2016', 'https://doi.org/10.1186/s13102-016-0052-y'],
  ['Intérêt des questions du matin : Saw et coll., 2016', 'https://doi.org/10.1136/bjsports-2015-094758'],
];
const x = a => a.l || a.e, days = (a, b) => Math.round((kdate(b) - kdate(a)) / DAY), tot = l => l.reduce((n, v) => n + v, 0);

// ---------- Forme (moyenne sur 42 jours) et fatigue (sur 7 jours), pondérées vers le récent et ramenées à une semaine
export const TF = 42, TA = 7, MIN = 28; // MIN : jours d'historique avant de montrer quelque chose
const kf = 1 - Math.exp(-1 / TF), ka = 1 - Math.exp(-1 / TA);
// Charge de chaque jour, muscu et sports confondus
export const daily = as => as.reduce((o, a) => { o[a.date] = (o[a.date] || 0) + loadOf({ min: a.min, feel: x(a).feel }); return o; }, {});
export const missing = (as, today) => { const l = as.filter(a => a.date <= today && a.min > 0); return { n: l.length, days: l.length ? days(l.reduce((m, a) => a.date < m ? a.date : m, today), today) + 1 : 0 }; };
export function shape(as, today) {
  const l = as.filter(a => a.date <= today && a.min > 0), m = missing(l, today), on = n => l.filter(a => a.date > addDays(today, -n));
  if (m.days < MIN || on(42).length < 6) return null;
  const d = daily(l), first = addDays(today, 1 - m.days), at = i => d[addDays(first, i)] || 0;
  // Départ sur la moyenne des quatre premières semaines : partir de zéro ferait croire à une progression
  let f = tot(Array.from({ length: MIN }, (_, i) => at(i))) / MIN, a = f; const all = [];
  // Aujourd'hui ne compte que si une activité est notée : la journée n'est pas finie
  for (let i = 0; i < m.days - (d[today] ? 0 : 1); i++) { f += (at(i) - f) * kf; a += (at(i) - a) * ka; all.push({ d: addDays(first, i), f: f * 7, a: a * 7 }); }
  const z = all.at(-1), old = all.at(-29), wk = tot(on(7).map(v => loadOf({ min: v.min, feel: x(v).feel }))), r = (z.f - z.a) / z.f, up = wk / z.f;
  // Une seule grosse séance fait bondir la fatigue de qui s'entraîne peu : la semaine entière doit le confirmer
  const st = r < -.3 && up >= 1.3 ? 'charge' : r < -.1 && up >= 1.1 ? 'hausse' : r > .25 ? 'repos' : 'stable';
  return { form: z.f, fat: z.a, r, st, up: old && all.length >= MIN + 28 ? z.f / old.f - 1 : null, pts: all.slice(Math.max(MIN - 1, all.length - 90)) };
}

// ---------- Facile, modéré, intense sur 4 semaines, en minutes
// Cardio : moins de 80 % du maximum, 80 à 90 %, au-delà. Sinon ressenti : Facile et Correct, Soutenu, Dur et Épuisant.
export function balance(as, today, fcm) {
  const z = [0, 0, 0], from = addDays(today, -28); let n = 0, hr = 0, skip = 0;
  as.filter(a => a.date > from && a.date <= today && a.min > 0).forEach(a => {
    const h = a.e?.hr?.b && fcm ? zones(a.e.hr, fcm) : null, t = h && tot(h), f = x(a).feel;
    if (t) { z[0] += (h[0] + h[1] + h[2]) / t * a.min; z[1] += h[3] / t * a.min; z[2] += h[4] / t * a.min; hr++; }
    else if (f) z[f < 3 ? 0 : f < 4 ? 1 : 2] += a.min; else return skip++;
    n++;
  });
  if (n < 4) return null;
  const s = tot(z), p = z.map(v => Math.round(v / s * 100)); p[p.indexOf(Math.max(...p))] += 100 - tot(p);
  return { min: z, pct: p, n, hr, skip };
}

// ---------- Temps estimés en course : t2 = t1 × (d2 / d1)^1,07 (Riegel, exposant moyen retenu par Vickers et Vertosick)
export const RACES = [[5, '5 km'], [10, '10 km'], [21.0975, 'Semi-marathon'], [42.195, 'Marathon']];
const EXP = 1.07, FAR = 4.4; // au-delà de 4,4 fois la distance courue, on ne prédit rien
export const riegel = (min, km, to) => min * (to / km) ** EXP;
// dist : autres distances que les quatre habituelles, voir course.js
export function races(as, today, dist = RACES) {
  const l = as.filter(a => a.sp === 'running' && a.date <= today && a.date > addDays(today, -90) && a.e?.km >= 3 && a.min / a.e.km >= 2.75 && a.min / a.e.km < 12);
  if (!l.length) return null;
  const list = dist.map(([km, name]) => {
    const b = l.filter(a => km / a.e.km <= FAR).map(a => ({ a, t: riegel(a.min, a.e.km, km) })).sort((p, q) => p.t - q.t)[0];
    // Sur marathon, la formule est trop rapide d'au moins 10 minutes pour la moitié des coureurs amateurs. Rien à corriger si la sortie était déjà de cette longueur.
    const t = b && b.t + (km > 41 && b.a.e.km < 35 ? 10 : 0), step = km < 6 ? 1 / 6 : km < 11 ? .5 : 1;
    return { km, name, t: b ? Math.round(t / step) * step : 0, from: b?.a || null, need: Math.ceil(km / FAR) };
  });
  return { list, hard: list.filter(r => r.from).every(r => r.from.e.kind === 'match' || r.from.e.feel >= 4) };
}

// ---------- Questions du jour : { d, g en un mot, s sommeil, c courbatures, f énergie }, de 1 (mal) à 3 (bien). g répond pour les questions sans réponse
export const ASK = [['s', 'Sommeil', ['Mauvais', 'Moyen', 'Bon']], ['c', 'Courbatures', ['Fortes', 'Légères', 'Aucune']], ['f', 'Énergie', ['À plat', 'Correcte', 'Au top']]];
export const okMat = m => !!m && /^\d{4}-\d\d-\d\d$/.test(m.d) && ['g', 's', 'c', 'f'].every(k => m[k] === undefined || [1, 2, 3].includes(m[k]));
export const answer = (mat, d, k, v) => { const o = mat.find(m => m.d === d) || (mat.push({ d }), mat.at(-1)); o[k] = v; return o; };
// st : état donné par shape, alert : signal de bilans.fatigue. Renvoie 'fort', 'normal', 'doux', ou null si une réponse manque
export function ready(mat, d, st, alert) {
  const m = mat.find(o => o.d === d); if (!m || ASK.some(([k]) => !m[k] && !m.g)) return null;
  const v = ASK.map(([k]) => m[k] || m.g), s = tot(v), low = v.filter(n => n === 1).length, tired = st === 'charge' || !!alert;
  const long = [0, 1, 2].every(i => { const o = mat.find(o => o.d === addDays(d, -i)); return (o?.f || o?.g) === 1; }); // à plat trois jours de suite
  return { k: low > 1 || s < 5 || (tired && s < 7) ? 'doux' : s > 7 && !low && !tired ? 'fort' : 'normal', tired, long, low: ASK.filter(([k]) => m[k] === 1).map(([, n]) => n) };
}
