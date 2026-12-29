// Muscles sollicités : correspondance exercice ou sport vers muscles, et bilan sur une période. Aucun accès à l'écran ici.
import { TABLE } from './muscles-liste.js';
import { addDays, kdate, DAY } from './logic.js';

const NOMS = { quadriceps: 'Quadriceps', ischios: 'Ischio-jambiers', fessiers: 'Fessiers', mollets: 'Mollets', abdos: 'Abdominaux', obliques: 'Obliques', lombaires: 'Bas du dos', dorsaux: 'Grands dorsaux', 'trapèzes': 'Trapèzes', pectoraux: 'Pectoraux', 'épaules': 'Épaules', triceps: 'Triceps', biceps: 'Biceps', 'avant-bras': 'Avant-bras', 'fléchisseurs': 'Fléchisseurs de hanche', adducteurs: 'Adducteurs', tibial: 'Avant du tibia', fibulaires: 'Côté du mollet' };
// Même ordre que MUS dans tools/gestes3d/moteur.js : la table générée et les zones du personnage en dépendent
export const IDS = Object.keys(NOMS);
export const nom = m => NOMS[m];
// Petits muscles : comptés et affichés s'ils travaillent, mais jamais signalés comme négligés
const PETITS = new Set(['fléchisseurs', 'adducteurs', 'tibial', 'fibulaires', 'avant-bras']);

const lit = s => [...s].map(c => IDS[c.charCodeAt(0) - 97]);
const EXO = new Map(TABLE.split(' ').filter(Boolean).map(l => { const [id, m] = l.split(':'), [f, a] = m.split('/'); return [id, { fort: lit(f), aide: lit(a) }]; }));
// Exercices créés par la personne : seule leur zone est connue
const ZONES = {
  Pectoraux: ['pectoraux', 'triceps épaules'], Dos: ['dorsaux trapèzes', 'biceps'], 'Épaules': ['épaules', 'triceps trapèzes'], 'Épaule': ['épaules', 'trapèzes'], Biceps: ['biceps', 'avant-bras'], Triceps: ['triceps', ''], 'Avant-bras': ['avant-bras', ''], Poignets: ['avant-bras', ''],
  Quadriceps: ['quadriceps', 'fessiers'], Ischios: ['ischios', 'fessiers'], Fessiers: ['fessiers', 'ischios'], Mollets: ['mollets', ''], Abdos: ['abdos', 'obliques'], Tronc: ['abdos obliques', 'lombaires'], Genou: ['quadriceps', 'fessiers'], Cheville: ['mollets', ''],
  'Détente': ['quadriceps fessiers mollets', 'ischios'], 'Pliométrie': ['quadriceps fessiers mollets', 'ischios'], 'Appuis et vitesse': ['quadriceps fessiers mollets', 'ischios'], 'Puissance du haut': ['pectoraux dorsaux épaules', 'triceps abdos'], 'Haltérophilie': ['quadriceps fessiers trapèzes', 'ischios lombaires épaules'],
};
const mots = s => s ? s.split(' ') : [], RIEN = { fort: [], aide: [] };
// { fort, aide } pour un exercice complet (voir exo() dans js/store.js). zone : vrai quand on ne connaît que la zone.
export const musclesOf = e => EXO.get(e.id) || (ZONES[e.group] ? { fort: mots(ZONES[e.group][0]), aide: mots(ZONES[e.group][1]), zone: true } : RIEN);

// Sports : équivalent en séries pour une heure. Ce sont des ordres de grandeur choisis à la main, pas des mesures.
const SPORTS = Object.fromEntries(`
running mollets 3 quadriceps 3 ischios 2 fessiers 2 fléchisseurs 1 tibial 1
trail quadriceps 4 mollets 3 fessiers 3 ischios 2 fléchisseurs 1 tibial 1 fibulaires 1
marche mollets 1 quadriceps .5 fessiers .5
rando mollets 2 quadriceps 2 fessiers 2 ischios 1
velo quadriceps 4 fessiers 2.5 ischios 1.5 mollets 1.5
vtt quadriceps 4 fessiers 3 ischios 1.5 mollets 1.5 avant-bras 1.5 épaules .5
ht quadriceps 4 fessiers 2.5 ischios 1.5 mollets 1.5
natation dorsaux 4 épaules 4 triceps 2 pectoraux 2 trapèzes 1 abdos 1 quadriceps 1 fessiers 1
triathlon quadriceps 3 fessiers 2 mollets 2 ischios 1.5 dorsaux 1 épaules 1
rameur quadriceps 3 dorsaux 3 fessiers 2 trapèzes 2 lombaires 2 ischios 1.5 avant-bras 1.5 biceps 1 abdos 1
ski quadriceps 3 fessiers 2 adducteurs 1 mollets 1 abdos 1
elliptique quadriceps 2 fessiers 2 ischios 1 mollets 1
corde mollets 6 quadriceps 2 avant-bras 2 épaules 1
escalade avant-bras 5 dorsaux 4 biceps 2 épaules 2 trapèzes 1.5 abdos 1.5
crossfit quadriceps 4 fessiers 4 épaules 3 dorsaux 2 pectoraux 2 triceps 2 trapèzes 2 abdos 2 ischios 2 lombaires 2 mollets 1
hyrox quadriceps 4 fessiers 3 mollets 3 ischios 2 dorsaux 2 épaules 2 avant-bras 2 trapèzes 1 triceps 1 lombaires 1 abdos 1
hiit quadriceps 3 fessiers 2 abdos 3 épaules 2 pectoraux 2 mollets 2 triceps 1
yoga abdos 1.5 lombaires 1 épaules 1 obliques 1 fessiers .5
danse mollets 2 quadriceps 1.5 fessiers 1.5 abdos 1
gym épaules 3 abdos 3 dorsaux 2 pectoraux 2 triceps 2 quadriceps 2 mollets 2 avant-bras 2 fessiers 1
athle quadriceps 3 fessiers 3 ischios 3 mollets 3 abdos 1 épaules 1
volley quadriceps 2 mollets 2 fessiers 1.5 épaules 2 abdos 1
beach quadriceps 2.5 mollets 2.5 fessiers 2 épaules 2 abdos 1
foot quadriceps 2 ischios 2 mollets 2 fessiers 1.5 adducteurs 2 fléchisseurs 1
basket quadriceps 2.5 mollets 2.5 fessiers 2 ischios 1 épaules 1
hand quadriceps 2 mollets 2 fessiers 1.5 épaules 2 abdos 1 pectoraux .5
rugby quadriceps 2.5 fessiers 2.5 ischios 2 mollets 2 épaules 1.5 trapèzes 1.5 dorsaux 1 lombaires 1 abdos 1
hockey quadriceps 2.5 fessiers 2.5 adducteurs 2 ischios 1 mollets 1 obliques 1 avant-bras 1
tennis épaules 2 quadriceps 2 mollets 2 fessiers 1.5 avant-bras 2 obliques 1.5
padel épaules 1.5 quadriceps 2 mollets 2 fessiers 1.5 avant-bras 2 obliques 1
badminton épaules 2 quadriceps 2.5 mollets 2.5 fessiers 1.5 avant-bras 2 obliques 1
squash quadriceps 2.5 fessiers 2 mollets 2 épaules 1.5 avant-bras 2 obliques 1
pickle quadriceps 1.5 mollets 1.5 fessiers 1 épaules 1 avant-bras 1
ping avant-bras 1 épaules 1 quadriceps 1 mollets 1 obliques .5
boxe épaules 4 mollets 2 abdos 2 obliques 2 triceps 2 quadriceps 1.5 dorsaux 1 pectoraux 1
muay épaules 3 obliques 2.5 abdos 2 fessiers 2 quadriceps 2 mollets 2 fléchisseurs 2 triceps 1
karate quadriceps 2 fessiers 2 fléchisseurs 2 épaules 2 obliques 1.5 mollets 1.5 abdos 1
martial quadriceps 2 fessiers 2 épaules 2 abdos 1.5 obliques 1.5 mollets 1 dorsaux 1
judo dorsaux 3 avant-bras 3 quadriceps 2 fessiers 2 trapèzes 2 lombaires 2 abdos 2 biceps 1.5 épaules 1
jjb dorsaux 3 avant-bras 3 abdos 2.5 adducteurs 2 fessiers 1.5 biceps 1.5 ischios 1
lutte dorsaux 3 quadriceps 2.5 fessiers 2.5 trapèzes 2 lombaires 2 avant-bras 2 abdos 2 biceps 1
mma épaules 2.5 dorsaux 2 quadriceps 2 fessiers 2 abdos 2 obliques 1.5 avant-bras 1.5 mollets 1
escrime quadriceps 2.5 fessiers 2 mollets 1.5 adducteurs 1 avant-bras 1 épaules 1
equitation adducteurs 2 abdos 1 lombaires 1 fessiers 1
golf obliques 1 lombaires .5 fessiers .5 mollets .5 avant-bras .5
arc dorsaux 1.5 trapèzes 1.5 épaules 1.5 avant-bras 1
petanque épaules .3 avant-bras .3`.trim().split('\n').map(l => { const [id, ...r] = l.split(' '); return [id, Object.fromEntries(r.flatMap((m, i) => i % 2 ? [] : [[m, +r[i + 1]]]))]; }));
export const sportMuscles = id => SPORTS[id] || null;

// Une série compte 1 pour un muscle principal et 0,5 pour un muscle qui aide (Pelland et al., Sports Medicine 2026, méthode « fractional »)
export const PART = .5;
const HEURES = 2; // au-delà, une longue sortie facile ne compte pas davantage
// Séries reçues par chaque muscle entre deux jours (fin exclue) : { muscle: { s séries, e estimées d'après les sports } }
export function charge(acts, from, to, exo) {
  const out = {}, add = (m, k, v) => { (out[m] ||= { s: 0, e: 0 })[k] += v; }, inconnus = new Set();
  for (const a of acts) {
    if (a.date < from || a.date >= to) continue;
    if (a.l) for (const i of a.l.items) {
      const x = exo(i.ex); if (x.cat === 'mob') continue; // s'étirer n'est pas renforcer
      const n = i.sets.filter(s => !s.k).length, m = musclesOf(x); m.fort.forEach(k => add(k, 's', n)); m.aide.forEach(k => add(k, 's', n * PART));
    } else if (SPORTS[a.sp]) for (const [k, v] of Object.entries(SPORTS[a.sp])) add(k, 'e', v * Math.min(HEURES, (a.min || 0) / 60));
    else inconnus.add(a.sp);
  }
  return { par: out, inconnus: [...inconnus] };
}
const total = o => o ? o.s + o.e : 0;
// Paliers de Schoenfeld, Ogborn et Krieger (2017) : moins de 5 séries par semaine, 5 à 9, 10 et plus
export const PEU = 5, BIEN = 10;
export const niveau = n => n < .5 ? 0 : n < PEU ? 1 : n < BIEN ? 2 : 3;
// Bilan à une date : sept derniers jours par muscle, et muscles négligés sur quatre semaines.
// neg reste vide tant que l'historique fait moins de deux semaines, ou si rien n'a été noté depuis quatre semaines.
export function bilan(acts, jour, exo) {
  const fin = addDays(jour, 1), sem = charge(acts, addDays(fin, -7), fin, exo), mois = charge(acts, addDays(fin, -28), fin, exo);
  const first = acts.reduce((m, a) => a.date < m ? a.date : m, fin), sems = Math.min(4, (kdate(fin) - kdate(first)) / DAY / 7);
  const tous = IDS.map(id => ({ id, nom: NOMS[id], n: total(sem.par[id]), s: sem.par[id]?.s || 0, e: sem.par[id]?.e || 0, moy: total(mois.par[id]) / Math.max(1, sems) }));
  const actif = Object.keys(mois.par).length, neg = sems >= 1.99 && actif ? tous.filter(m => !PETITS.has(m.id) && m.moy < PEU && m.n < PEU).sort((a, b) => a.moy - b.moy).slice(0, 3) : [];
  return { tous, neg, sems, vide: !tous.some(m => m.n >= .5), inconnus: sem.inconnus, estime: tous.some(m => m.e) };
}
// Exercices qui ciblent un muscle, les plus directs d'abord. exclus : muscles à épargner (gêne, fatigue).
export const exosPour = (m, exos, exclus = []) => exos.filter(e => { const x = musclesOf(e); return e.cat !== 'mob' && x.fort.includes(m) && ![...x.fort, ...x.aide].some(k => exclus.includes(k)); }).sort((a, b) => musclesOf(a).fort.indexOf(m) - musclesOf(b).fort.indexOf(m) || musclesOf(a).fort.length - musclesOf(b).fort.length);
