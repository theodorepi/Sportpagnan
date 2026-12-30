// Hydratation : l'eau bue chaque jour, l'objectif, et le rappel pour boire pendant une séance. Aucun accès à l'écran ici, voir eau-ui.js.
// S.eau : [{ id, d jour, l [volumes bus, en ml], b objectif ce jour-là }]. S.set.eau : { b objectif, v verre, g gourde } en ml, { no: 1 } si refusé, absent tant que rien n'est choisi.
// Dans une séance en cours, v.eau est le moment du dernier rappel, ou de la dernière fois où la personne a bu, et v.eauA celui où le rappel affiché est apparu.
import { addDays, groups, nf, nextStep } from './logic.js';

export const BUT = { b: 2000, v: 250, g: 750 }, BORNES = { b: [500, 6000], v: [50, 1000], g: [200, 3000] };
export const CHOIX = { b: [1500, 2000, 2500, 3000], v: [150, 200, 250, 330], g: [500, 600, 750, 1000] };
const ent = (n, [a, z]) => Number.isInteger(n) && n >= a && n <= z, jour = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d);
export const okCfg = c => !!c && typeof c === 'object' && (c.no === 1 || Object.keys(BORNES).every(k => ent(c[k], BORNES[k])));
export const okEau = x => !!x && typeof x === 'object' && jour(x.d) && Array.isArray(x.l) && x.l.every(n => ent(n, [1, 6000])) && ent(x.b, BORNES.b);
export const suivi = s => !!s.set.eau && !s.set.eau.no;

// 250 : 25 cl. 1500 : 1,5 L
export const vol = ml => ml > 0 && ml < 1000 ? `${nf(ml / 10, 1)} cl` : `${nf(ml / 1000, 2)} L`;
export const du = (s, d) => s.eau.find(x => x.d === d), somme = x => x ? x.l.reduce((n, v) => n + v, 0) : 0;
// L'objectif d'un jour reste celui qu'il avait : le changer aujourd'hui ne récrit pas hier
export const but = (s, d, auj) => d === auj ? s.set.eau.b : du(s, d)?.b || s.set.eau.b;
export function boire(s, d, ml) { let x = du(s, d); if (!x) s.eau.push(x = { id: 'eau' + d.replace(/-/g, ''), d, l: [], b: s.set.eau.b }); x.l.push(ml); }
export function retire(s, d, n) { const x = du(s, d); if (!x) return; x.l.splice(n, 1); if (!x.l.length) s.eau = s.eau.filter(y => y !== x); }
// Un nouvel objectif vaut pour aujourd'hui, pas pour les jours passés
export function regle(s, c, auj) { s.set.eau = c; const x = du(s, auj); if (x) x.b = c.b; }
export const semaine = (s, auj) => Array.from({ length: 7 }, (_, i) => { const d = addDays(auj, i - 6), v = somme(du(s, d)), b = but(s, d, auj); return { d, v, b, ok: v >= b }; });

// ---------- Rappel pendant une séance
// Une vraie pause (exercice fini, tour fini, récupération) suffit dès 17 minutes. Sans pause de ce genre, le rappel n'attend pas plus de 30 minutes.
export const PAUSE = 17 * 6e4, VISE = 20 * 6e4, TARD = 30 * 6e4, RESTE = 5 * 6e4;
const depuis = (v, now) => now - (v.eau ?? v.start);
export const montre = (v, now = Date.now()) => !!v?.eauA && now - v.eauA < RESTE;
export const cache = v => { delete v.eauA; };
const rappelle = (v, now) => { v.eau = v.eauA = now; return true; };
// Muscu : la série it.sets vient d'être validée, avant que l'écran ne passe à la suite. vrai : c'est le moment de boire
export function serie(v, it, now) {
  cache(v); const t = depuis(v, now); if (t < PAUSE) return false;
  const reste = i => [...i.sets, ...(v.duo && !v.duo.off && i.p || [])].some(s => !s.ok), fini = !v.items.some(reste); if (fini && !v.fin) return false; // séance finie : plus besoin de rappel
  if (!groups(v.items).find(g => g.includes(it)).some(reste)) return rappelle(v, now);
  return t >= TARD && nextStep(v.items, v.items.indexOf(it)).rest ? rappelle(v, now) : false; // jamais au milieu d'un superset
}
// Circuit : s est l'étape qui commence
export const circuit = (v, s, now) => { const t = depuis(v, now); return s.k === 'pause' && t >= PAUSE || s.k === 'rest' && t >= TARD ? rappelle(v, now) : false; };
// Séance guidée : x est l'étape qui commence, y la précédente
export const etape = (v, x, y, now) => { const t = depuis(v, now); return !!x && !v.ech && (t >= TARD || t >= PAUSE && (x.z === 0 || !!y && x.i !== y.i)) ? rappelle(v, now) : false; };
// Et pendant une longue étape : à 20 minutes si elle se termine trop tard pour attendre, sinon à 30
export const enRoute = (v, x, now) => !v.ech && !v.pausedAt && !v.done && depuis(v, now) >= (x.u === 't' && v.from + x.v * 1000 > (v.eau ?? v.start) + TARD ? VISE : TARD) ? rappelle(v, now) : false;

export const SOURCES = [['Anses : 1,5 à 2 litres d’eau par jour pour un adulte', 'https://www.anses.fr/fr/content/eau-en-bouteille-ou-eau-du-robinet-bonnes-pratiques-de-consommation'], ['Hew-Butler et coll., 2017 : boire à sa soif pendant l’effort, sans se forcer', 'https://doi.org/10.3389/fmed.2017.00021']];
