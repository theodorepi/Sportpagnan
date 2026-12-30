// Gêne ou blessure signalée : quels exercices sollicitent la zone, et par quoi les remplacer.
// Repères généraux classés par articulation et par mouvement, non relus par un professionnel de santé. L'appli ne diagnostique rien et n'impose rien.
// Donnée de santé : S.gene reste sur le téléphone et dans les sauvegardes. Elle ne doit entrer dans aucun lien, aucune image, aucun fichier de montre (un test le vérifie).
import { TOP } from './exos.js';
import { musclesOf } from './muscles.js';

// Nom, puis « à ton / à ta … »
export const ZONES = {
  c: ['Cou', 'ton cou'], e: ['Épaule', 'ton épaule'], u: ['Coude', 'ton coude'], p: ['Poignet, main', 'ton poignet'],
  t: ['Haut du dos', 'ton haut du dos'], b: ['Bas du dos', 'ton bas du dos'], h: ['Hanche, aine', 'ta hanche'], q: ['Avant de cuisse', 'ton avant de cuisse'],
  i: ['Arrière de cuisse', 'ton arrière de cuisse'], g: ['Genou', 'ton genou'], m: ['Mollet, tendon', 'ton mollet'], k: ['Cheville, pied', 'ta cheville'],
};
export const LEVELS = [['1', 'Légère'], ['2', 'Nette']];

// Sollicitation : lettre de la zone puis 1 (un peu) ou 2 (beaucoup). Rien : la zone travaille à peine.
// Tout nouvel exercice de exos.js doit avoir sa place ici, un test le vérifie.
const RAW = `
e2u1p1t1 developpe-couche-barre developpe-couche-halteres developpe-incline-barre developpe-incline-halteres developpe-decline-barre developpe-couche-vitesse
e1u1p1 developpe-machine-convergente developpe-au-sol-halteres
e1u2p2 developpe-couche-prise-serree
e2u1 ecarte-couche-halteres pec-deck
e1u1 ecarte-poulie-vis-a-vis ecarte-poulie-basse
e2u1t1 pull-over-haltere
b2h2i2t1p1g1q1e1 souleve-de-terre
b2h2i1t1p1g1q1e1 souleve-de-terre-sumo
b2t2e1u1i1p1 rowing-barre rowing-pendlay rowing-t-bar
t2e1u1b1p1 rowing-haltere-a-un-bras rowing-assis-a-la-poulie
t2e1u1 rowing-buste-appuye rowing-machine
e2t2u1p1 tirage-vertical-prise-large
e1t2u1p1 tirage-vertical-prise-neutre tirage-vertical-a-un-bras
e1t2 pull-over-a-la-poulie
c2t2e1p1 shrugs-halteres
b2i1h1 extension-lombaire-au-banc
b2i2h2t1c1 good-morning
e2u1p1b1t1c1 developpe-militaire-barre
e2u1p1c1 developpe-epaules-halteres developpe-arnold developpe-epaules-machine
e1u1p1b1 landmine-press-a-un-bras
e2u1p1b1g1k1c1 push-press
e2c1 elevations-laterales-halteres elevations-laterales-poulie elevations-frontales
e1t2b1 oiseau-halteres
e1t2 oiseau-machine face-pull
e2c2u1p1t1 tirage-menton-prise-large
u2p2 curl-barre
u2p1 curl-barre-ez curl-halteres curl-marteau curl-pupitre curl-a-la-poulie curl-concentre
u2p1e1 curl-incline-halteres
u2p1 extension-triceps-a-la-poulie
u2e1p1 extension-triceps-au-dessus-de-la-tete
u2p1e1 barre-au-front
u2b1 kickback-haltere
e2u2p1 dips-machine
p2u1 curl-poignets extension-des-poignets
p2t1b1e1u1c1h1k1 marche-du-fermier
p2e2u1t1 suspension-a-la-barre
b2h2q2g2i1k1t1e1 back-squat
g2q2h2b1k1t1p1e1 front-squat
g2q2h1b1k1p1 goblet-squat
g2q2h1k1 hack-squat
g2q2h1b1 presse-a-cuisses
g2q2 leg-extension
g2q2h2k1i1p1 squat-bulgare-halteres
g2q2h1k1i1p1 fente-avant-halteres fentes-marchees
g1q2h1k1i1p1 fente-arriere-halteres
g2q2h1k1p1 montee-sur-box-halteres
b2h2i2t1p1e1 souleve-de-terre-roumain souleve-de-terre-roumain-halteres
h2i2b1k2p1 souleve-de-terre-jambes-tendues-sur-une-jambe
i2g1 leg-curl-allonge leg-curl-assis
h2i1b1g1 hip-thrust-barre
h2i1g1 hip-thrust-sur-une-jambe
h2i1b1 pull-through-a-la-poulie
h1 abduction-machine
h2 adduction-machine
m2k2t1 mollets-debout
m2k2 mollets-assis mollets-sur-une-jambe
b1c1 crunch-a-la-poulie crunch-au-sol
h1b1 releve-de-jambes-au-sol
e2b2p1 roue-abdominale
b2h1 russian-twist sit-up-decline
b2h2i2e1p1g1 swing-kettlebell swing-kettlebell-explosif
e2p1u1b1h1g1k1c1 turkish-get-up
e1u1p2 pompes pompes-inclinees
e2u1p2 pompes-declinees
e1u2p2 pompes-diamant
e2u2p2 pompes-archer pompes-a-un-bras pompes-pseudo-planche
e2u1p1 pompes-sur-parallettes pompes-aux-anneaux
e2u2p2c1 pompes-piquees pompes-piquees-pieds-sureleves pompes-en-equilibre-au-mur pompes-en-equilibre-libres
e2u2p1 dips dips-negatifs dips-aux-anneaux dips-barre-droite dips-coreens
e2u1p1 dips-assistes-a-l-elastique
e2u2t2p1 tractions-pronation tractions-supination tractions-prise-neutre tractions-negatives tractions-explosives tractions-poitrine-a-la-barre tractions-archer tractions-aux-anneaux
e2u2t2p1h1 tractions-en-l
e1u1t2p1 tractions-assistees-a-l-elastique tractions-australiennes rowing-aux-anneaux
e1t2p1 tractions-scapulaires
u2e1p1t1 curl-aux-anneaux
u2e1p1 extension-triceps-aux-anneaux
e2u2p2t2 muscle-up-barre muscle-up-negatif muscle-up-a-l-elastique muscle-up-aux-anneaux
e2u1t2p1b1 front-lever-groupe front-lever-groupe-avance front-lever-une-jambe front-lever-ecarte front-lever montees-en-front-lever-groupe
e2u2t2p1b1 rowing-front-lever-groupe
e2u2t1p1b1 back-lever-groupe back-lever
e2u1p1t1 skin-the-cat
e2u2p2 inclinaison-planche planche-groupee planche-groupee-avancee planche-ecartee planche pompes-en-planche-groupee
e1u1p2 crow-pose
e2u1p2c1 equilibre-ventre-au-mur equilibre-dos-au-mur decolles-d-equilibre-au-mur equilibre-libre montee-en-equilibre-groupee marche-en-equilibre
e1u1p1h1 l-sit-au-sol l-sit-groupe
e1u1p2h2i1 v-sit
e1p1h1b1 releve-de-genoux-suspendu
e1p1h2b1 releve-de-jambes-suspendu
e2p1h2b1i1 pieds-a-la-barre
e2p1h1b2 essuie-glaces
b2e1c1h1 dragon-flag dragon-flag-negatif
b1h1c1 hollow-hold hollow-rocks
b2c1 arch-hold
e2u2p2b2 drapeau-groupe drapeau
g1q1h1k1 squat-au-poids-du-corps
g2q2h2k2 pistol-squat
g2q2h1k1 pistol-squat-assiste
g2q2h1k1 shrimp-squat
g2q2h2k2i1 squat-cosaque
g2q2k1 sissy-squat
g2q2 chaise-au-mur
h1i1 pont-fessier
e1u1p2g1q1m1k1b1h1 burpees
g2q2m2k2h1 countermovement-jump squat-jump saut-d-attaque-avec-elan box-jump box-jump-depart-assis box-jump-sur-une-jambe
g2q2m2k2h1e1 saut-de-contre
g2q2m2k2h1 drop-jump depth-jump-vers-box reception-de-saut-freinee sauts-de-haies
g2q2m2k2h2 sauts-groupes fentes-sautees squat-bulgare-saute
g2q2m2k2h1b1t1 squat-saute-halteres squat-saute-barre-hexagonale
g2q2m2k2h2i2 saut-en-longueur-sans-elan triple-bond-sans-elan foulees-bondissantes
g2q2m2k2h1i1 cloche-pied-enchaine bonds-lateraux
m2k2g1 pogo-jumps pogo-jumps-sur-une-jambe
m2k2g1p1 corde-a-sauter corde-a-sauter-double-tour
g2q2m1k1h1 montee-sur-box-explosive
i2m2k2h2g1q2 sprint-5-metres sprint-10-metres sprint-20-metres depart-au-signal
i2m2k2h2g2q2 navette-5-10-5 pas-croises-et-sprint
g1k2m2h2q1 pas-chasses-rapides
m2k2g1 appuis-rapides-sur-place echelle-de-rythme
e2u1b1 lancer-de-medecine-ball-au-dessus-de-la-tete
e2u1b1h1 lancer-de-medecine-ball-au-sol
b2e1h1g1 lancer-de-medecine-ball-en-rotation
e1u1p1 passe-poitrine-medecine-ball
b2e1h2i1g1q1k1 lancer-de-medecine-ball-vers-l-arriere
e2u2p2 pompes-claquees
b2h2g2q2e2p2u1t2c1k2m1i1 epaule-debout arrache-debout
b2h2g1q1i2e2p2u1t2c1k1m1 epaule-suspendu
b2h2i2t2c2e1p1g1q1k1m1 tirage-d-epaule
e2b2h2i1g1q1p1u1k1 arrache-haltere-a-un-bras
e2u1p2b1g2q2k2m1c1t1 jete-debout
e1 dislocations-d-epaules glisses-au-mur rotations-controlees-d-epaule dormeur etirement-des-pectoraux-a-la-porte etirement-du-grand-dorsal
e2p2u1 suspension-passive
e1g1 posture-de-l-enfant-bras-tendus
t1p1e1 rotations-thoraciques-a-quatre-pattes
t1e1 livre-ouvert
t1c1 extension-thoracique-au-rouleau
t1b1p1c1 chat-vache
t1e1p1c1 passe-sous-le-corps
b2p1c1 cobra
b1t1 torsion-allongee
b2e2p2u1t1c1 pont-complet
h1i1g1t1p1b1 world-s-greatest-stretch
h2g1 90-90 etirement-90-90-tenu pigeon
h1q1g1 flechisseurs-de-hanche-a-genou
h1q2g2 couch-stretch
h2g1 grenouille
h1g1k1b1 squat-profond-tenu
h1g1k1b1t1 squat-profond-avec-rotation
h1i2 balances-de-jambe-avant-arriere
h2 balances-de-jambe-lateraux
h1 rotations-controlees-de-hanche
h2 papillon
h2g1 fente-laterale-dynamique
k1m1 genou-au-mur mobilite-de-cheville-a-l-elastique
m2k1 etirement-des-mollets-jambe-tendue etirement-du-soleaire
k1 cercles-de-chevilles
i2 etirement-des-ischios-a-l-elastique
i2b2 pince-assise
b2i2t1c1 jefferson-curl
e1p1i1m1 chien-tete-en-bas
e1p2i2m1b1 inchworm
q2g1k1 etirement-des-quadriceps-debout
q1p1e1 rouleau-quadriceps
m1p1e1 rouleau-mollets
p1 mobilite-des-poignets
p2 etirement-des-flechisseurs-des-poignets
e1 rotation-externe-a-l-elastique rotation-externe-haltere-allonge rotation-interne-a-l-elastique
e2 rotation-externe-bras-a-90 deceleration-d-epaule-a-l-elastique
e1t1 ecartes-a-l-elastique elevations-en-t elevations-en-w
e2t1 elevations-en-y
e1p2 pompes-scapulaires
e1p1u1 port-de-kettlebell-retournee
i2g1 nordic-curl nordic-curl-assiste
q2g2 nordic-inverse
g1q2 squat-espagnol
g2q1k1 descente-de-marche-controlee montee-poliquin
g1q1 extension-terminale-du-genou
h1g1 marche-laterale-a-l-elastique
h1 clamshell
h2g1e1 planche-copenhague
i2h1 pont-ischios-talons-eloignes
k1 equilibre-sur-une-jambe
k2g1h1 equilibre-en-etoile
m2k2 mollets-excentriques
k1 releves-de-pointe-au-mur eversion-a-l-elastique
k2g2m2q1 saut-et-reception-sur-une-jambe
e1b1 gainage-planche
e2b1 gainage-lateral
b1 pallof-press pallof-press-elastique
h1 dead-bug
b1p1e1 bird-dog
b2e1 rotation-a-la-poulie bucheron-a-la-poulie
b2 superman
e1p2g1q1 marche-de-l-ours
b1p2t1c1e1 port-de-valise
c2 flexions-du-cou-allonge`;

const read = s => Object.fromEntries((s.match(/[a-z]\d/g) || []).map(x => [x[0], +x[1]]));
export const LOAD = new Map(RAW.trim().split('\n').flatMap(l => { const [z, ...ids] = l.split(' '); return ids.map(id => [id, read(z)]); }));
// Un exercice créé par la personne : on se fie au groupe choisi, sans certitude
const GROUPS = Object.fromEntries(`Pectoraux:e2u1p1 Dos:t2e1u1p1b1 Épaules:e2u1p1c1 Biceps:u2p1 Triceps:u2e1p1 Avant-bras:p2u1 Quadriceps:g2q2h1k1 Ischios:i2h1b1g1 Fessiers:h2i1b1 Mollets:m2k2 Abdos:b1h1 Détente:g2q2m2k2h1 Pliométrie:g2q2m2k2h1`.split(' ').map(x => { const [g, z] = x.split(':'); return [g, read(z)]; }));
const NONE = {};
export const loadOf = e => LOAD.get(e.id) || GROUPS[e.group] || NONE;

// Une gêne : { id, z zone, n niveau (1 légère, 2 nette), d date du signalement, ok date de la dernière réponse à « toujours gêné ? », c choix par exercice }
// c : identifiant du remplaçant, « = » pour garder l'exercice, « - » pour le passer
const day = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d), id = x => typeof x === 'string' && /^[a-z0-9-]+$/.test(x);
export const okGene = g => !!g && id(g.id) && Object.hasOwn(ZONES, g.z) && (g.n === 1 || g.n === 2) && day(g.d) && (g.ok === undefined || day(g.ok)) && (g.c === undefined || (!!g.c && typeof g.c === 'object' && Object.entries(g.c).every(([k, v]) => id(k) && (v === '=' || id(v)))));

// Légère : seul ce qui force sur la zone est à adapter. Nette : tout ce qui la sollicite.
export const hits = (e, l) => { const z = loadOf(e); return l.filter(g => (z[g.z] || 0) >= 3 - g.n); };
export const zones = l => { const n = [...new Set(l.map(g => ZONES[g.z][1]))]; return n.length < 2 ? n[0] || '' : `${n.slice(0, -1).join(', ')} et ${n.at(-1)}`; };

// Remplaçants : même travail d'abord, sans la zone gênée. Jamais présentés comme un soin.
const NEAR = { Pectoraux: ['Triceps'], Triceps: ['Pectoraux'], Épaules: ['Pectoraux', 'Dos'], Quadriceps: ['Fessiers', 'Ischios'], Fessiers: ['Ischios', 'Quadriceps'], Ischios: ['Fessiers', 'Quadriceps'], Détente: ['Quadriceps', 'Fessiers'], Pliométrie: ['Quadriceps', 'Fessiers', 'Mollets'], 'Appuis et vitesse': ['Fessiers', 'Quadriceps'], Abdos: ['Tronc'], Tronc: ['Abdos'], 'Puissance du haut': ['Pectoraux', 'Dos'], Haltérophilie: ['Fessiers', 'Quadriceps'] };
// Trop difficile, trop technique ou trop différent pour être proposé d'office
export const HARD = /^(pistol|shrimp|jete|arrache|epaule-|crow|good-morning|jefferson|depth|montees-en|(pompes|dips|tractions|extension-triceps)-aux-anneaux|abduction|adduction|flexions-du-cou|superman|muscle-up|planche$|planche-|front-lever|back-lever|drapeau|dragon|v-sit|l-sit|pompes-(a-un|archer|pseudo|en-|claq)|tractions-(archer|en-l|explo|poi)|nordic|sissy|essuie|montee-en|marche-en|equilibre-(libre|ventre|dos))/;
// Dans « Dos », ces exercices ne sont ni des tirages ni des rowings : ils se remplacent comme des ischios
const HINGE = { 'souleve-de-terre': 'Ischios', 'extension-lombaire-au-banc': 'Ischios', 'arch-hold': 'Tronc', 'shrugs-halteres': 'Trapèzes' }, grp = e => HINGE[e.id] || e.group;
const isT = t => t === 'sec' || t === 'secl';
export function options(e, l, all, { has = [], recent = [], gear = () => true, n = 4 } = {}) {
  const near = NEAR[grp(e)] || [], fort = musclesOf(e).fort, was = loadOf(e), soft = c => c === 'mob' || c === 'prev';
  const sum = x => Object.values(x).reduce((a, b) => a + b, 0);
  return all.filter(x => x.id !== e.id && !x.gone && !has.includes(x.id) && gear(x) && (LOAD.has(x.id) || GROUPS[x.group]) && !hits(x, l).length && (grp(x) === grp(e) || near.includes(grp(x))) && (!soft(x.cat) || x.cat === e.cat || (e.group === 'Abdos' && x.group === 'Tronc')))
    .map(x => { const z = loadOf(x); return [x, (grp(x) === grp(e) ? 40 : 14 - near.indexOf(grp(x)) * 4) + (x.cat === e.cat ? 8 : 0) + (isT(x.type) === isT(e.type) ? 6 : 0) + (x.type === e.type ? 3 : 0) + (x.uni === e.uni ? 1 : 0) + (x.equip.some(q => e.equip.includes(q)) ? 3 : 0) + (recent.includes(x.id) ? 7 : 0) + (TOP.includes(x.id) ? 4 : 0) - (HARD.test(x.id) ? 25 : 0) + musclesOf(x).fort.filter(m => fort.includes(m)).length * 5
      - l.reduce((a, g) => a + (z[g.z] || 0) * 6, 0) + Object.keys(z).filter(k => was[k]).length - Math.max(0, sum(z) - sum(was))]; })
    .sort((a, b) => b[1] - a[1] || (a[0].id < b[0].id ? -1 : 1)).slice(0, n).map(x => x[0]);
}

// Ce qui est à adapter dans une liste d'exercices, avec le choix déjà fait ou le meilleur remplaçant
export function plan(items, l, exo, all, o = {}) {
  const has = [...items.map(i => i.ex), ...(o.has || [])], out = [];
  items.forEach((i, n) => {
    const e = exo(i.ex), h = e.gone ? [] : hits(e, l); if (!h.length) return;
    const opts = options(e, l, all, { ...o, has }), old = h.map(g => g.c?.[i.ex]).find(Boolean), fit = old && (old === '=' || old === '-' || (!exo(old).gone && !hits(exo(old), l).length && !has.includes(old)));
    const to = fit ? old : opts[0]?.id || '-'; if (fit && to.length > 1 && !opts.some(x => x.id === to)) opts.unshift(exo(to));
    if (to.length > 1) has.push(to);
    out.push({ n, e, h, opts, to });
  });
  return out;
}
// Applique les choix sans toucher à la séance d'origine. fit : réglages du remplaçant quand la mesure change (reps ou durée)
export function apply(items, choices, exo, fit) {
  const out = items.map(i => ({ ...i })), del = new Set();
  choices.forEach(({ n, to }) => {
    if (to === '=') return; if (to === '-') return del.add(n);
    const i = out[n], a = exo(i.ex).type, b = exo(to).type; i.ex = to; i.gn = 1; delete i.ef;
    if (isT(a) !== isT(b) || (a === 'cm') !== (b === 'cm')) Object.assign(i, fit(to));
  });
  // Superset : si le dernier de la chaîne est passé, le précédent redevient le dernier
  for (let n = out.length - 1; n > 0; n--) if (del.has(n) && !out[n].ss) { out[n - 1].ss = false; }
  return out.filter((_, n) => !del.has(n));
}

// Autres sports : repères plus grossiers, seulement pour prévenir sur la page d'une séance
const SP = new Map(`g2k2m2i1h1 running trail athle
g2k2m2i1h2 foot rugby hand hockey
g2k2e2m1b1p1 volley beach basket
e2u2g2k2p1m1 tennis squash
e2u2g1k1p1m1 padel badminton pickle
u1e1p1 ping
e2p2u1g1k1c1 boxe muay karate escrime
e2g2c2b1p1u1h1k1 mma lutte judo jjb martial
g1h1 velo ht
g1h1b1p1c1 vtt
e2g1c1 natation
g2k1m1b1 rando
k1m1 marche
b2g1h1e1p1 rameur
g2b1h1 ski
e2u2p2t1 escalade
p1h1i1 yoga
g1k2h2m1 danse
e2b2g2p1u1k1h1 crossfit
g2b1e1h1m1k1 hyrox
g2k1m1e1p1 hiit
m2k2g1 corde
g1h1 elliptique
g2k2m2e1h1 triathlon
b2e1u1p1t1 golf
e2t1u1 arc
b1 petanque
e2p2b2k2g1u1 gym
b1h2 equitation`.split('\n').flatMap(l => { const [z, ...ids] = l.split(' '); return ids.map(x => [x, read(z)]); }));
export const spHits = (sp, l) => { const z = SP.get(sp) || NONE; return l.filter(g => (z[g.z] || 0) >= 3 - g.n); };
export const spKnown = sp => SP.has(sp);

// Après une semaine, on demande si ça va mieux. Au bout de deux, on conseille clairement un avis.
const gap = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
export const due = (l, today) => l.find(g => gap(g.ok || g.d, today) >= 7);
export const long = (g, today) => gap(g.d, today) >= 14;
export const PRO = 'Douleur vive, gonflement, articulation bloquée, engourdissement, ou pas de mieux après quelques jours : vois un médecin ou un kiné.';
