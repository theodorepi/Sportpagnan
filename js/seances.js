// Séances de tous les sports hors muscu. Une séance est une liste de blocs répétés, chaque bloc une liste d'étapes.
// Étape : n nom, u unité (t : secondes, d : mètres, r : nombre), v valeur, w ce que l'on compte, z intensité de 0 à 4, g détail (cotation, nage).
import { nf, clock } from './logic.js';
import { detail, groups } from './ateliers.js';
export { quick } from './ateliers.js';

export const ZN = ['Récup', 'Facile', 'Soutenu', 'Vite', 'À fond'];

// Écriture courte des modèles : « quantité|nom|intensité|détail »
const U = { min: ['t', 60], s: ['t', 1], km: ['d', 1000], m: ['d', 1], x: ['r', 1] };
export function step(txt) {
  const [q, n, z = '1', g = ''] = txt.split('|'), [, v, u, w] = q.match(/^([\d.]+) ?(min|km|s|m|x) ?(.*)$/);
  return { n, u: U[u][0], v: v * U[u][1], z: +z, ...(w && { w }), ...(g && { g }) };
}
// Les étapes simples qui se suivent forment un seul bloc ; un tableau [6, …] est un bloc répété 6 fois
export function build(l) {
  const out = []; let one = null;
  for (const x of l) if (Array.isArray(x)) { one = null; out.push({ r: x[0], st: x.slice(1).map(step) }); } else { if (!one) out.push(one = { r: 1, st: [] }); one.st.push(step(x)); }
  return out;
}

const T = (id, name, sub, ...b) => ({ id, name, sub, b });
const equipe = (tech, jeu) => [
  T('tech', 'Technique', 'Des ateliers courts, puis du jeu', '15min|Échauffement avec ballon', [3, `10min|${tech}|2`, '2min|Pause|0'], `20min|${jeu}|3`, '5min|Étirements|0'),
  T('tact', 'Tactique', 'Mise en place, puis application en jeu', '15min|Échauffement', '20min|Mise en place|1', [3, '8min|Situation de jeu|3', '2min|Retour et consignes|0'], '15min|Jeu libre|3', '5min|Étirements|0'),
  T('phys', 'Physique', 'Vitesse et répétition de sprints', '12min|Échauffement', [2, '6x sprints|20 m départ arrêté|4', '3min|Récupération|0'], [6, '30s|Course navette|4', '30s|Marche|0'], '15min|Jeu réduit|3', '8min|Retour au calme|0'),
  T('jeu', 'Opposition', 'Surtout du jeu', '15min|Échauffement', [4, `12min|${jeu}|3`, '3min|Pause|0'], '5min|Étirements|0'),
];
const raquette = (gammes, autre) => [
  T('gammes', 'Gammes', 'Régularité, coup par coup', '10min|Échauffement', ...gammes.map(n => `10min|${n}|2`), '15min|Points joués|3', '5min|Étirements|0'),
  T('service', 'Service', 'Service, retour et premier coup', '10min|Échauffement', [4, '15x services|Même zone|2', '1min|Ramassage|0'], '15min|Service, retour, premier coup|3', '15min|Jeu avec service|3'),
  T('matchs', 'Matchs', 'Du jeu en conditions de match', '10min|Échauffement', [2, '30min|Set ou match|3', '5min|Pause|0'], '5min|Étirements|0'),
  ...(autre || []),
  T('depl', 'Déplacements', 'Appuis et explosivité', '10min|Échauffement', [8, '20s|Déplacements rapides|4', '40s|Récupération|0'], '20min|Panier ou volants enchaînés|3', '15min|Points joués|3'),
];

const TYPES = {
  running: [
    T('endu', 'Endurance', 'Tu peux parler en courant', '45min|Footing facile'),
    T('frac', 'Fractionné court', 'Travail de la vitesse maximale aérobie', '15min|Échauffement', [2, '10x|30 s vite, 30 s lent|4', '3min|Trot|0'], '10min|Retour au calme'),
    T('vma', 'Fractionné long', 'Des 400 m réguliers', '15min|Échauffement', [8, '400m|Vite|3', '90s|Trot|0'], '10min|Retour au calme'),
    T('seuil', 'Seuil', 'Allure tenable une heure', '15min|Échauffement', [3, '10min|Allure seuil|2', '2min|Trot|0'], '10min|Retour au calme'),
    T('cotes', 'Côtes', 'Puissance et foulée', '15min|Échauffement', [8, '30s|Montée|4', '90s|Descente en trot|0'], '10min|Retour au calme'),
    T('long', 'Sortie longue', 'Du volume, avec une fin plus rapide', '70min|Allure facile', '15min|Allure course|2', '5min|Retour au calme|0'),
  ],
  velo: [
    T('endu', 'Endurance', 'Pédalage souple', '90min|Allure facile'),
    T('seuil', 'Seuil', 'Longs efforts réguliers', '20min|Échauffement', [3, '12min|Allure seuil|2', '4min|Récupération|0'], '15min|Retour au calme'),
    T('pma', 'Intervalles', 'Efforts courts très intenses', '20min|Échauffement', [2, '8x|30 s à fond, 30 s souple|4', '5min|Récupération|0'], '15min|Retour au calme'),
    T('cotes', 'Côtes', 'Force en montée', '20min|Échauffement', [5, '5min|Montée assise|3', '4min|Descente|0'], '15min|Retour au calme'),
    T('long', 'Sortie longue', 'Du volume', '60km|Allure facile'),
    T('ht', 'Home trainer', 'Une heure, efficace', '10min|Échauffement', [5, '4min|Soutenu|3', '3min|Souple|0'], '10min|Retour au calme'),
  ],
  natation: [
    T('endu', 'Endurance', 'De longues séries régulières', '300m|Échauffement|1|Crawl', [3, '400m|Régulier|2|Crawl', '45s|Repos|0'], '100m|Retour au calme|1|Dos'),
    T('tech', 'Technique', 'Éducatifs, puis nage complète', '200m|Échauffement|1|Crawl', [4, '50m|Éducatif rattrapé|1|Crawl', '20s|Repos|0'], [4, '50m|Battements avec planche|2', '20s|Repos|0'], [4, '100m|Nage complète|2|Crawl', '20s|Repos|0'], '100m|Retour au calme|1|Dos'),
    T('vit', 'Vitesse', 'Des 50 m rapides', '300m|Échauffement|1|Crawl', [8, '50m|Vite|3|Crawl', '30s|Repos|0'], [4, '25m|À fond|4|Crawl', '45s|Repos|0'], '200m|Retour au calme|1|Dos'),
    T('quatre', '4 nages', 'Varier les nages', '200m|Échauffement|1|Crawl', [4, '50m|Papillon ou ondulations|3|Papillon', '50m|Dos|2|Dos', '50m|Brasse|2|Brasse', '50m|Crawl|2|Crawl', '45s|Repos|0'], '100m|Retour au calme|1|Dos'),
  ],
  rando: [
    T('balade', 'Balade', 'Terrain facile', '10km|Allure tranquille'),
    T('deniv', 'Dénivelé', 'Montée continue, puis descente', '20min|Mise en jambes', '90min|Montée|2', '15min|Pause au sommet|0', '60min|Descente|1'),
    T('jour', 'Journée', 'Avec les pauses', [3, '90min|Marche|1', '20min|Pause|0'], '60min|Retour|1'),
  ],
  marche: [
    T('active', 'Marche active', 'Un rythme soutenu', '5min|Mise en route', '35min|Pas rapide|2', '5min|Retour au calme|0'),
    T('inter', 'Allures alternées', 'Trois minutes vite, trois minutes lentes', '5min|Mise en route', [5, '3min|Pas rapide|3', '3min|Pas lent|1'], '5min|Retour au calme|0'),
    T('nordique', 'Marche nordique', 'Avec bâtons', '10min|Échauffement', '45min|Marche avec bâtons|2', '5min|Étirements|0'),
  ],
  rameur: [
    T('endu', 'Endurance', 'Cadence basse', '30min|Régulier|1'),
    T('inter', 'Intervalles', 'Des 500 m', '10min|Échauffement', [6, '500m|Vite|3', '2min|Récupération|0'], '5min|Retour au calme'),
    T('pyra', 'Pyramide', 'On monte puis on redescend', '8min|Échauffement', '250m|Vite|4', '1min|Récupération|0', '500m|Soutenu|3', '90s|Récupération|0', '1000m|Régulier|2', '2min|Récupération|0', '500m|Soutenu|3', '90s|Récupération|0', '250m|Vite|4', '5min|Retour au calme'),
    T('test', 'Test 2 000 m', 'Ton temps de référence', '10min|Échauffement', '2000m|À fond|4', '8min|Retour au calme|0'),
  ],
  ski: [
    T('piste', 'Piste', 'Des descentes enchaînées', '30min|Pistes faciles|1', '8x descentes|Rythme soutenu|2', '15min|Pause|0', '6x descentes|Rythme soutenu|3'),
    T('rando', 'Ski de rando', 'Montée en peaux', '20min|Mise en jambes', '90min|Montée|2', '15min|Transition|0', '40min|Descente|3'),
    T('fond', 'Ski de fond', 'Classique ou skating', '15min|Échauffement', [4, '6min|Soutenu|3', '3min|Glisse facile|0'], '15min|Retour au calme'),
    T('hors', 'Hors-piste', 'Avec le matériel de sécurité', '15min|Contrôle du matériel|0', '4x descentes|Itinéraires|3'),
  ],
  escalade: [
    T('bloc', 'Bloc', 'Des problèmes courts, avec leur cotation', '15min|Échauffement mobile', '6x blocs|Blocs faciles|1|4', '6x blocs|À ton niveau|2|6A', '4x blocs|Projets|4|6B', '10min|Retour au calme|0'),
    T('voie', 'Voie', 'En tête ou en moulinette', '10min|Échauffement mobile', '2x voies|Voies faciles|1|5b', '3x voies|À ton niveau|2|6a', '2x voies|Voies dures|4|6b', '1x voies|Voie de récupération|0|5a'),
    T('conti', 'Continuité', 'Grimper longtemps sans se cramer', '10min|Échauffement', [4, '5min|Traversée ou voies faciles enchaînées|2', '5min|Repos|0'], '5min|Étirements|0'),
    T('resi', 'Résistance', 'Des blocs enchaînés', '15min|Échauffement', [4, '4x blocs|Enchaînés sans repos|3|5+', '4min|Repos|0'], '10min|Retour au calme|0'),
    T('poutre', 'Poutre et force', 'Doigts et tirage, bien échauffé', '15min|Échauffement progressif des doigts', [6, '7s|Suspension, prise de 20 mm|3', '2min|Repos|0'], [4, '4x tractions|Lourdes ou explosives|3', '2min|Repos|0'], [3, '30s|Gainage|2', '1min|Repos|0']),
    T('tech', 'Technique', 'Pose de pieds et placement', '10min|Échauffement', '6x blocs|Pieds silencieux|1|4', '6x blocs|Bras tendus|1|5', '6x blocs|Dalles et équilibres|2|5+'),
  ],
  yoga: [
    T('vinyasa', 'Vinyasa', 'Enchaînements avec la respiration', '5min|Respiration|0', '10min|Salutations au soleil|2', '25min|Enchaînement debout|2', '10min|Postures au sol', '8min|Relaxation|0'),
    T('hatha', 'Hatha', 'Postures tenues', '5min|Respiration|0', '10min|Échauffement', '30min|Postures tenues|2', '10min|Relaxation|0'),
    T('yin', 'Yin', 'Étirements longs et passifs', '5min|Respiration|0', [8, '4min|Posture passive|1', '1min|Transition|0'], '8min|Relaxation|0'),
    T('pilates', 'Pilates', 'Centre du corps et contrôle', '5min|Respiration et placement|0', '15min|Abdominaux profonds|3', '15min|Jambes et bassin|2', '10min|Dos et épaules|2', '5min|Étirements|0'),
  ],
  danse: [
    T('cours', 'Cours', 'Du travail technique à l’enchaînement', '15min|Échauffement', '20min|Technique|2', '20min|Enchaînement|3', '5min|Étirements|0'),
    T('choré', 'Chorégraphie', 'Apprendre, répéter, filer', '10min|Échauffement', [3, '10min|Apprentissage d’une partie|2', '2min|Pause|0'], '3x filages|En entier, en musique|3', '5min|Étirements|0'),
    T('impro', 'Improvisation', 'Danse libre', '10min|Échauffement', [6, '4min|Improvisation|3', '1min|Pause|0'], '5min|Étirements|0'),
  ],
  volley: [
    T('serv', 'Service et réception', 'Beaucoup de ballons', '12min|Échauffement et manchettes', [4, '10x services|Zone choisie|2', '1min|Pause|0'], [3, '12x réceptions|Réception vers le passeur|2', '1min|Pause|0'], '20min|Jeu à partir du service|3', '5min|Étirements|0'),
    T('att', 'Attaque et bloc', 'Sauts limités, bonne qualité', '15min|Échauffement, épaules et sauts', [4, '8x attaques|Poste choisi|3', '2min|Pause|0'], [3, '6x blocs|Déplacement puis bloc|3', '90s|Pause|0'], '20min|Jeu 6 contre 6|3', '5min|Étirements|0'),
    T('def', 'Défense', 'Lecture et relance', '12min|Échauffement', [4, '10x défenses|Ballons frappés|2', '1min|Pause|0'], '15min|Défense puis contre-attaque|3', '20min|Jeu 6 contre 6|3', '5min|Étirements|0'),
    T('tact', 'Système de jeu', 'Rotations et placements', '12min|Échauffement', '20min|Rotations sans opposition|1', [6, '5min|Une rotation, ballon en jeu|3', '1min|Consignes|0'], '5min|Étirements|0'),
    T('jeu', 'Matchs', 'Des sets', '15min|Échauffement', [3, '20min|Set|3', '3min|Pause|0'], '5min|Étirements|0'),
  ],
  foot: equipe('Passes, contrôles ou frappes', 'Jeu à effectif réduit'), basket: equipe('Tirs, dribbles ou passes', 'Jeu 5 contre 5'), hand: equipe('Tirs et passes', 'Jeu avec opposition'), rugby: equipe('Passes, plaquages ou rucks', 'Jeu au large'), hockey: equipe('Conduite, passes ou tirs', 'Jeu avec opposition'),
  tennis: raquette(['Coup droit croisé', 'Revers croisé', 'Volées et smashs']),
  padel: raquette(['Fond de piste', 'Volées', 'Sorties de vitre'], [T('filet', 'Montée au filet', 'Prendre et garder le filet', '10min|Échauffement', [4, '10x lobs|Lob puis montée|2', '1min|Pause|0'], '15min|Bandeja et víbora|3', '20min|Points joués|3')]),
  badminton: raquette(['Dégagés', 'Amortis et contre-amortis', 'Smashs et défense']),
  ping: raquette(['Coup droit', 'Revers', 'Pivots et déplacements']),
  boxe: [
    T('sac', 'Sac', 'Des rounds comme en combat', '10min|Corde et échauffement|2', [6, '3min|Round au sac|3', '1min|Repos|0'], '10min|Gainage et étirements|1'),
    T('pattes', 'Pattes d’ours', 'Combinaisons avec partenaire', '10min|Corde et échauffement|2', [5, '3min|Pattes d’ours|3', '1min|Repos|0'], '10min|Shadow|1'),
    T('spar', 'Sparring', 'Opposition contrôlée', '12min|Échauffement|2', '6min|Shadow|2', [4, '3min|Sparring|4', '90s|Repos|0'], '8min|Retour au calme|0'),
    T('tech', 'Technique', 'Déplacements et enchaînements', '10min|Corde|2', [4, '3min|Shadow|2', '1min|Repos|0'], [4, '3min|Travail à deux|2', '1min|Repos|0'], '5min|Étirements|0'),
  ],
  martial: [
    T('tech', 'Technique', 'Répéter les gestes à deux', '15min|Échauffement', [4, '8min|Technique à deux|2', '1min|Changement|0'], '5min|Étirements|0'),
    T('combat', 'Combat', 'Des rounds avec opposition', '15min|Échauffement', '15min|Technique du jour|2', [5, '4min|Combat ou randori|4', '1min|Repos|0'], '5min|Étirements|0'),
    T('kata', 'Kata et formes', 'Précision et mémoire', '10min|Échauffement', [5, '2x passages|Lent, puis rythme réel|2', '1min|Repos|0'], '15min|Application à deux|2', '5min|Étirements|0'),
    T('cardio', 'Cardio', 'Frappes et déplacements', '10min|Échauffement', [8, '1min|Frappes ou projections|4', '45s|Repos|0'], '8min|Retour au calme|0'),
  ],
};
TYPES.beach = [TYPES.volley[0], TYPES.volley[1], TYPES.volley[2], T('jeu', 'Matchs', 'Jeu 2 contre 2', '15min|Échauffement dans le sable', [3, '20min|Jeu 2 contre 2|3', '3min|Pause|0'], '5min|Étirements|0')].map(t => ({ ...t, b: t.b.map(x => typeof x === 'string' ? x.replace('6 contre 6', '2 contre 2') : x) }));
// Types moins courants, à la suite des principaux
const plus = (sp, ...l) => { TYPES[sp] = [...TYPES[sp], ...l]; };
plus('running',
  T('recup', 'Footing de récupération', 'Court et très lent', '30min|Très facile|0'),
  T('fart', 'Fartlek', 'Des accélérations au ressenti', '15min|Échauffement', [6, '2min|Accélération libre|3', '2min|Facile|1'], '10min|Retour au calme'),
  T('prog', 'Progressif', 'De plus en plus vite', '15min|Facile|1', '15min|Modéré|2', '10min|Rapide|3', '5min|Retour au calme|0'),
  T('pyra', 'Pyramide', '200, 400, 800, 400, 200', '15min|Échauffement', '200m|Vite|4', '1min|Trot|0', '400m|Vite|3', '90s|Trot|0', '800m|Soutenu|3', '2min|Trot|0', '400m|Vite|3', '90s|Trot|0', '200m|Vite|4', '10min|Retour au calme'),
  T('spe', 'Allure course', 'Au rythme de ton objectif', '15min|Échauffement', [3, '2km|Allure objectif|2', '2min|Trot|0'], '10min|Retour au calme'),
  T('trail', 'Trail', 'Relief et terrain varié', '15min|Mise en route', [4, '8min|Montée|3', '6min|Descente|2'], '15min|Retour facile'),
  T('test', 'Test sur 6 minutes', 'Pour estimer ta vitesse maximale', '20min|Échauffement avec accélérations', '6min|Le plus loin possible|4', '10min|Retour au calme|0'));
plus('velo',
  T('sweet', 'Sweet spot', 'Juste sous le seuil', '15min|Échauffement', [2, '20min|Soutenu|2', '5min|Souple|0'], '10min|Retour au calme'),
  T('vtt', 'VTT', 'Relief et technique', '15min|Mise en route', [4, '10min|Montée|3', '5min|Descente technique|2'], '15min|Retour'),
  T('velocite', 'Vélocité', 'Pédaler vite sans forcer', '20min|Échauffement', [8, '1min|Cadence très élevée|2', '2min|Souple|0'], '15min|Retour au calme'),
  T('recup', 'Récupération', 'Très souple', '45min|Très facile|0'));
plus('natation',
  T('seuil', 'Séries de 100 m', 'Allure tenue, repos courts', '300m|Échauffement|1|Crawl', [10, '100m|Soutenu|2|Crawl', '20s|Repos|0'], '200m|Retour au calme|1|Dos'),
  T('pull', 'Pull et plaquettes', 'Force du haut du corps', '300m|Échauffement|1|Crawl', [6, '100m|Avec pull et plaquettes|2|Crawl', '30s|Repos|0'], '200m|Retour au calme|1|Dos'),
  T('jambes', 'Jambes et palmes', 'Battements', '200m|Échauffement|1|Crawl', [8, '50m|Battements avec palmes|3', '30s|Repos|0'], '200m|Nage complète|1|Crawl'),
  T('libre', 'Eau libre', 'Lac ou mer, sans mur', '10min|Mise à l’eau|1|Crawl', '1500m|Régulier, prise de repères|2|Crawl', '5min|Retour au calme|0'),
  T('test', 'Test 400 m', 'Ton temps de référence', '400m|Échauffement|1|Crawl', '400m|À fond|4|Crawl', '200m|Retour au calme|1|Dos'));
plus('rando', T('trek', 'Trek avec sac', 'Portage sur plusieurs heures', [4, '75min|Marche avec sac|2', '15min|Pause|0']), T('raq', 'Raquettes', 'Dans la neige', '15min|Mise en route', '90min|Marche en raquettes|2', '15min|Pause|0', '45min|Retour|1'));
plus('marche', T('balade', 'Balade', 'Pour bouger', '45min|Marche tranquille|1'), T('cote', 'Côtes ou escaliers', 'Cuisses et souffle', '10min|Mise en route', [8, '1min|Montée|3', '90s|Descente|0'], '5min|Retour au calme|0'));
plus('rameur', T('seuil', 'Seuil', 'Longs efforts réguliers', '10min|Échauffement', [3, '8min|Soutenu|2', '3min|Récupération|0'], '5min|Retour au calme'), T('sprint', 'Sprints', 'Puissance', '10min|Échauffement', [10, '20s|À fond|4', '100s|Récupération|0'], '5min|Retour au calme'), T('eau', 'Sur l’eau', 'Technique et sortie', '10min|Éducatifs', '6km|Rythme régulier|2', '10min|Retour|1'));
plus('ski', T('tech', 'Technique', 'Exercices puis descentes', '20min|Pistes faciles|1', '6x descentes|Exercice choisi|2', '6x descentes|Descente libre|3'), T('slalom', 'Slalom', 'Piquets et chrono', '20min|Échauffement|1', '8x descentes|Tracé|4', '15min|Descente libre|1'), T('surf', 'Snowboard', 'Pistes ou snowpark', '20min|Pistes faciles|1', '10x descentes|Rythme libre|2'));
plus('escalade',
  T('falaise', 'Falaise', 'Dehors, en couenne', '15min|Marche d’approche et échauffement', '2x voies|Voies faciles|1|5b', '3x voies|À ton niveau|2|6a', '1x voies|Projet|4|6b', '10min|Descente et rangement|0'),
  T('grande', 'Grande voie', 'Plusieurs longueurs', '30min|Marche d’approche|1', '6x longueurs|À deux, en réversible|2|5c', '30min|Descente ou rappel|0'),
  T('projet', 'Projet', 'Un seul bloc ou une seule voie', '20min|Échauffement progressif', [6, '1x essais|Dans ton projet|4|6B', '4min|Repos complet|0'], '10min|Retour au calme|0'),
  T('pan', 'Pan ou board', 'Mur incliné, blocs explosifs', '20min|Échauffement complet', [8, '1x essais|Bloc sur board|4|6B', '3min|Repos|0'], '10min|Retour au calme|0'),
  T('campus', 'Campus', 'Pour grimpeurs entraînés', '20min|Échauffement des doigts', [5, '3x montées|Sans les pieds|4', '3min|Repos|0'], '10min|Gainage|2'),
  T('vitesse', 'Vitesse', 'Voie chronométrée', '15min|Échauffement', [6, '1x essais|Montée chronométrée|4', '3min|Repos|0'], '10min|Retour au calme|0'),
  T('simu', 'Simulation de compétition', '4 minutes par bloc', '20min|Échauffement', [4, '4min|Bloc à vue|4', '4min|Repos|0'], '10min|Retour au calme|0'));
plus('yoga', T('ashtanga', 'Ashtanga', 'Série dynamique', '10min|Salutations au soleil|2', '15min|Postures debout|3', '25min|Postures assises|3', '10min|Postures finales et relaxation|0'), T('mobi', 'Souplesse', 'Hanches, dos et épaules', '5min|Mise en route', [6, '2min|Posture tenue|1', '30s|Repos|0'], '5min|Respiration|0'), T('resp', 'Respiration et relaxation', 'Au calme', '10min|Respiration guidée|0', '10min|Relaxation|0'), T('mach', 'Pilates sur machine', 'Reformer', '5min|Placement|0', '20min|Jambes|2', '15min|Centre du corps|3', '10min|Bras et dos|2'));
plus('danse', T('barre', 'Barre et milieu', 'Classique', '30min|Barre|2', '20min|Milieu|2', '15min|Sauts et diagonales|3', '5min|Étirements|0'), T('battle', 'Battle', 'Passages courts', '15min|Échauffement', [6, '1min|Passage|4', '3min|Repos|0'], '10min|Étirements|0'), T('cardio', 'Danse cardio', 'Sans pause ou presque', '8min|Échauffement', [5, '6min|Enchaînement|3', '1min|Pause|0'], '6min|Étirements|0'), T('couple', 'Danse à deux', 'Guidage et figures', '10min|Pas de base|1', '25min|Figure du jour|2', '20min|Danse libre|2'));
plus('volley',
  T('passe', 'Passe et construction', 'Qualité de la première passe', '12min|Échauffement', [4, '12x passes|Hauteur et précision|2', '1min|Pause|0'], '20min|Construction d’attaque|3', '15min|Jeu 6 contre 6|3'),
  T('phys', 'Physique', 'Sauts et déplacements', '15min|Échauffement', [5, '6x sauts|Contre-mouvement ou bloc|4', '2min|Repos|0'], [6, '20s|Déplacements courts|4', '40s|Repos|0'], '15min|Jeu réduit|3', '8min|Étirements|0'));
plus('beach', T('sable', 'Déplacements dans le sable', 'Appuis et endurance', '12min|Échauffement', [8, '20s|Déplacements rapides|4', '40s|Repos|0'], '20min|Jeu 2 contre 2|3'));
for (const [sp, n, sub, x] of [['foot', 'Gardien', 'Prises de balle et plongeons', 'frappes|Arrêts'], ['hand', 'Gardien', 'Réflexes et placements', 'tirs|Arrêts'], ['hockey', 'Gardien', 'Réflexes et placements', 'tirs|Arrêts'], ['basket', 'Tirs', 'Beaucoup de répétitions', 'tirs|Spot choisi'], ['rugby', 'Jeu au pied', 'Pénalités et dégagements', 'coups de pied|Distance choisie']]) plus(sp, T('poste', n, sub, '12min|Échauffement', [6, `10x ${x}|3`, '1min|Pause|0'], '15min|En situation de jeu|3', '5min|Étirements|0'));
plus('foot', T('cpa', 'Coups de pied arrêtés', 'Coups francs, corners, penaltys', '12min|Échauffement', [4, '8x frappes|Coup franc ou penalty|2', '1min|Pause|0'], '15min|Corners avec opposition|3', '15min|Jeu|3'));
for (const sp of ['tennis', 'padel', 'badminton', 'ping']) plus(sp, T('tact', 'Schémas de jeu', 'Construire le point', '10min|Échauffement', [4, '8min|Schéma imposé|2', '2min|Pause|0'], '20min|Points libres|3', '5min|Étirements|0'));
plus('boxe', T('cardio', 'Cardio boxe', 'Intervalles sans adversaire', '8min|Corde|2', [10, '1min|Frappes au sac|4', '30s|Repos|0'], '8min|Gainage|2', '5min|Étirements|0'), T('pieds', 'Pieds-poings', 'Kick, muay-thaï ou savate', '12min|Échauffement', [5, '3min|Coups de pied et poings|3', '1min|Repos|0'], [3, '2min|Genoux ou corps à corps|3', '1min|Repos|0'], '5min|Étirements|0'));
plus('martial', T('sol', 'Travail au sol', 'Contrôles et soumissions', '12min|Échauffement', '20min|Technique au sol|2', [5, '5min|Combat au sol|3', '1min|Repos|0'], '5min|Étirements|0'), T('armes', 'Armes et self-défense', 'Sécurité et précision', '12min|Échauffement', [5, '6min|Travail à deux|2', '1min|Changement|0'], '5min|Étirements|0'));
// Sports ajoutés ensuite
const ech = '15min|Échauffement', eti = '5min|Étirements|0', rac = '10min|Retour au calme';
const sol = (rand, frap) => [T('tech', 'Technique', 'Répéter les gestes à deux', ech, [4, `8min|${frap}|2`, '1min|Changement|0'], eti), T('combat', rand, 'Des rounds avec opposition', ech, '15min|Technique du jour|2', [6, `5min|${rand}|4`, '1min|Repos|0'], eti), T('cardio', 'Physique', 'Souffle et force', '10min|Échauffement', [8, '1min|Effort au choix|4', '45s|Repos|0'], '10min|Gainage et force|2', eti), T('compet', 'Préparation compétition', 'Durée et intensité d’un combat', ech, [4, '4min|Combat à fond|4', '4min|Récupération|0'], '10min|Retour au calme|0')];
Object.assign(TYPES, {
  crossfit: [
    T('fortime', 'For time', 'Finir le plus vite possible', '12min|Échauffement', '10min|Mise en place des charges|1', [3, '21x répétitions|Mouvement 1|3', '15x répétitions|Mouvement 2|3', '9x répétitions|Mouvement 3|3'], '8min|Retour au calme|0'),
    T('amrap', 'AMRAP', 'Le plus de tours en un temps donné', '12min|Échauffement', '10min|Technique|1', '15min|AMRAP, compte tes tours|4', '8min|Retour au calme|0'),
    T('emom', 'EMOM', 'Un départ chaque minute', '12min|Échauffement', [5, '1min|Mouvement 1|3', '1min|Mouvement 2|3', '1min|Mouvement 3|3'], '8min|Retour au calme|0'),
    T('force', 'Force puis WOD', 'Une partie lourde, une partie courte', '12min|Échauffement', [5, '5x répétitions|Mouvement lourd|3', '2min|Repos|0'], '10min|WOD court|4', '8min|Retour au calme|0'),
    T('gymn', 'Gymnastique', 'Barre, anneaux, équilibre', '12min|Échauffement', [5, '5x répétitions|Tirage ou muscle-up|3', '90s|Repos|0'], [5, '30s|Équilibre ou gainage|2', '45s|Repos|0'], '5min|Étirements|0'),
    T('halte', 'Haltérophilie', 'Arraché, épaulé-jeté', ech, [6, '2x répétitions|Arraché|3', '2min|Repos|0'], [6, '2x répétitions|Épaulé-jeté|3', '2min|Repos|0'], eti),
    T('endu', 'Endurance', 'Long et régulier', '10min|Échauffement', [4, '6min|Rameur, course ou vélo|2', '90s|Repos|0'], '8min|Retour au calme|0'),
    T('duo', 'WOD à deux', 'Un travaille, l’autre récupère', '12min|Échauffement', '20min|À partager à deux|3', '8min|Retour au calme|0')],
  hyrox: [
    T('simu', 'Simulation complète', 'Les 8 stations dans l’ordre', '12min|Échauffement', ...['1000m|SkiErg', '50m|Poussée du traîneau', '50m|Traction du traîneau', '80m|Burpees sautés', '1000m|Rameur', '200m|Marche du fermier', '100m|Fentes avec sac', '100x wall balls|Wall balls'].flatMap(x => ['1000m|Course|2', x + '|3'])),
    T('demi', 'Demi-simulation', '4 courses et 4 stations', '12min|Échauffement', [4, '1000m|Course|3', '4min|Station au choix|3'], '8min|Retour au calme|0'),
    T('compro', 'Course fatiguée', 'Courir juste après une station', '12min|Échauffement', [5, '20x wall balls|Ou fentes|3', '800m|Course|3', '2min|Repos|0'], '8min|Retour au calme|0'),
    T('stations', 'Stations', 'Technique et force', '12min|Échauffement', [4, '3min|Traîneau, rameur ou SkiErg|3', '2min|Repos|0'], [4, '20x wall balls|Rythme régulier|3', '90s|Repos|0'], '8min|Retour au calme|0'),
    T('course', 'Course', 'Des kilomètres à ton allure', ech, [6, '1000m|Allure course|3', '90s|Trot|0'], rac)],
  hiit: [
    T('tabata', 'Tabata', '20 secondes d’effort, 10 de repos', '8min|Échauffement', ...[1, 2, 3].flatMap(i => [[8, `20s|Exercice ${i}|4`, '10s|Repos|0'], '1min|Pause|0']), eti),
    T('court', '40/20', 'Six exercices enchaînés', '8min|Échauffement', [4, ...['Squats sautés', 'Pompes', 'Montées de genoux', 'Gainage', 'Fentes', 'Burpees'].flatMap(n => [`40s|${n}|3`, '20s|Repos|0'])], eti),
    T('long', 'Intervalles longs', 'Quatre minutes soutenues', '8min|Échauffement', [4, '4min|Effort soutenu|3', '3min|Récupération active|1'], eti),
    T('doux', 'Sans saut', 'Doux pour les articulations', '8min|Échauffement', [4, ...['Squats', 'Pompes sur genoux', 'Pont de hanches', 'Gainage'].flatMap(n => [`45s|${n}|2`, '15s|Repos|0'])], eti)],
  corde: [
    T('inter', 'Intervalles', 'Une minute, trente secondes', '5min|Échauffement', [10, '1min|Corde|3', '30s|Repos|0'], '3min|Étirements des mollets|0'), T('endu', 'Endurance', 'De longues séries', '5min|Échauffement', [4, '4min|Rythme régulier|2', '1min|Repos|0'], '3min|Étirements des mollets|0'),
    T('double', 'Double-unders', 'Technique et poignets', '5min|Échauffement', [8, '20x sauts|Double-unders|3', '45s|Repos|0'], '5min|Sauts simples|1'), T('figures', 'Figures', 'Croisés, pieds alternés', '5min|Échauffement', [6, '2min|Une figure|2', '30s|Repos|0'], '3min|Étirements|0')],
  elliptique: [T('endu', 'Endurance', 'Régulier', '40min|Allure régulière|1'), T('inter', 'Intervalles', 'Résistance variable', '8min|Échauffement', [8, '1min|Forte résistance|3', '2min|Facile|1'], '6min|Retour au calme|0'), T('cote', 'Côtes', 'Pente et cuisses', '8min|Échauffement', [5, '3min|Pente élevée|3', '2min|Facile|1'], '6min|Retour au calme|0'), T('bras', 'Bras et jambes', 'Pousser puis tirer', '6min|Échauffement', [6, '2min|Pousser avec les bras|2', '2min|Tirer avec les bras|2'], '5min|Retour au calme|0')],
  trail: [
    T('endu', 'Endurance vallonnée', 'Facile, on marche si ça monte fort', '60min|Allure facile'), T('cotes', 'Côtes', 'Montée soutenue', '20min|Échauffement', [8, '2min|Montée|3', '2min|Descente souple|0'], rac), T('long', 'Sortie longue', 'Dénivelé et ravitaillement', '45min|Allure facile', '60min|Montées et descentes|2', '30min|Retour facile'),
    T('desc', 'Descente', 'Appuis et relâchement', '20min|Échauffement', [6, '3min|Descente technique|3', '4min|Remontée facile|1'], rac), T('seuil', 'Seuil en montée', 'Longs efforts', '20min|Échauffement', [3, '10min|Montée au seuil|3', '6min|Descente|0'], rac),
    T('rc', 'Rando-course', 'Alterner marche et course', '10min|Mise en route', [6, '10min|Montée en marchant|2', '5min|Course|2'], rac), T('batons', 'Marche avec bâtons', 'Poussée dans la pente', '15min|Mise en route', [5, '6min|Montée avec bâtons|3', '4min|Descente|1'], rac), T('nuit', 'Trail de nuit', 'À la frontale', '50min|Allure facile'), T('recup', 'Récupération', 'Court et plat', '35min|Très facile|0')],
  triathlon: [
    T('brique', 'Vélo puis course', 'S’habituer à l’enchaînement', '10min|Vélo, échauffement', '25km|Vélo, soutenu|2', '3min|Transition|0', '5km|Course, allure objectif|2', '5min|Retour au calme|0'), T('nv', 'Natation puis vélo', 'Sortie de l’eau', '1000m|Natation|2', '5min|Transition|0', '30km|Vélo|2'), T('trans', 'Transitions', 'Répéter les gestes', ech, [5, '5min|Vélo soutenu|3', '1min|Transition|3', '4min|Course|3', '3min|Repos|0'], rac),
    T('xs', 'Format XS', '400 m, 10 km, 2,5 km', '400m|Natation|3', '10km|Vélo|3', '2500m|Course|3'), T('s', 'Format S', '750 m, 20 km, 5 km', '750m|Natation|3', '20km|Vélo|3', '5km|Course|3'), T('m', 'Format M', '1,5 km, 40 km, 10 km', '1500m|Natation|2', '40km|Vélo|2', '10km|Course|2')],
  vtt: [
    T('endu', 'Endurance', 'Chemins roulants', '90min|Allure facile'), T('mont', 'Montées', 'Force et souffle', '20min|Échauffement', [5, '6min|Montée soutenue|3', '5min|Descente|0'], rac), T('tech', 'Technique', 'Virages, marches, équilibre', ech, [6, '5min|Un passage technique|2', '2min|Retour|0'], '20min|Boucle libre|2'),
    T('xc', 'Cross-country', 'Un circuit, plusieurs tours', '20min|Échauffement', [4, '10min|Tour rapide|3', '4min|Récupération|0'], rac), T('enduro', 'Enduro', 'Spéciales chronométrées', '15min|Mise en route', [4, '20min|Liaison en montée|1', '5min|Spéciale en descente|4']), T('dh', 'Descente', 'Remontées et bike park', ech, '8x descentes|Rythme soutenu|3'), T('long', 'Sortie longue', 'Journée en selle', [3, '60min|Allure facile|1', '10min|Pause|0'])],
  ht: [
    T('endu', 'Endurance', 'Régulier', '60min|Allure facile'), T('sweet', 'Sweet spot', 'Juste sous le seuil', '10min|Échauffement', [3, '12min|Soutenu|2', '4min|Souple|0'], rac), T('pma', 'Intervalles courts', '30 secondes à fond', '15min|Échauffement', [12, '30s|À fond|4', '30s|Souple|0'], rac), T('seuil', 'Seuil', 'Deux longs efforts', '15min|Échauffement', [2, '20min|Allure seuil|3', '6min|Souple|0'], rac),
    T('oru', 'Over-under', 'Autour du seuil', '15min|Échauffement', [6, '2min|Sous le seuil|2', '1min|Au-dessus du seuil|4'], '5min|Souple|0', rac), T('ftp', 'Test FTP', '20 minutes au maximum', '20min|Échauffement', '5min|Rapide|3', '8min|Souple|0', '20min|Le plus fort possible|4', rac), T('velocite', 'Vélocité', 'Jambes rapides', '10min|Échauffement', [8, '1min|Cadence très élevée|2', '2min|Souple|0'], rac), T('recup', 'Récupération', 'Très souple', '35min|Très facile|0')],
  judo: [T('uchi', 'Uchi-komi', 'Entrées répétées', ech, [6, '10x entrées|Même technique|3', '30s|Changement|0'], [4, '5x projections|Chute complète|3', '1min|Repos|0'], '15min|Randori|3', eti), T('newaza', 'Ne-waza', 'Travail au sol', ech, '15min|Immobilisations et clés|2', [5, '4min|Randori au sol|3', '1min|Repos|0'], eti), T('kata', 'Kata', 'Formes à deux', '10min|Échauffement', [4, '2x passages|Avec partenaire|1', '2min|Corrections|0'], eti), ...sol('Randori', 'Technique debout')],
  jjb: [T('drill', 'Drills', 'Répéter une position', ech, [6, '3min|Passage ou balayage|2', '30s|Changement|0'], '15min|Mises en situation|3', eti), T('pos', 'Sparring de position', 'Partir d’une garde ou du dos', ech, [6, '4min|Position imposée|3', '1min|Repos|0'], eti), T('nogi', 'No-gi', 'Sans kimono', ech, '20min|Technique|2', [5, '5min|Sparring|3', '1min|Repos|0'], eti), ...sol('Sparring', 'Technique au sol')],
  mma: [T('pieds', 'Pieds-poings', 'Frappes et distance', ech, [5, '3min|Pattes d’ours ou sac|3', '1min|Repos|0'], eti), T('sol', 'Lutte et sol', 'Amener au sol, contrôler', ech, '15min|Amenées au sol|3', [5, '4min|Sparring au sol|3', '1min|Repos|0'], eti), T('cage', 'Travail de cage', 'Contre la grille', ech, [6, '3min|Situation contre la cage|3', '1min|Repos|0'], eti), ...sol('Sparring', 'Enchaînement frappes et lutte')],
  muay: [T('sac', 'Sac', 'Pieds, poings, genoux, coudes', '10min|Corde|2', [6, '3min|Round au sac|3', '1min|Repos|0'], eti), T('paos', 'Paos', 'Puissance avec partenaire', '10min|Corde|2', [5, '3min|Round aux paos|4', '90s|Repos|0'], eti), T('clinch', 'Clinch', 'Corps à corps et genoux', '12min|Échauffement', [6, '3min|Clinch|3', '1min|Repos|0'], eti), ...sol('Sparring', 'Technique à deux')],
  karate: [T('kihon', 'Kihon', 'Techniques de base', '12min|Échauffement', [6, '10x répétitions|Chaque côté|2', '30s|Repos|0'], eti), T('kata', 'Kata', 'Formes', '10min|Échauffement', [6, '2x passages|Lent, puis rythme réel|3', '1min|Repos|0'], '10min|Bunkai à deux|2', eti), ...sol('Kumité', 'Attaque et contre')],
  lutte: [T('debout', 'Amenées au sol', 'Entrées aux jambes', ech, [6, '8x entrées|Même prise|3', '1min|Repos|0'], '15min|Lutte debout|3', eti), T('sol', 'Au sol', 'Retournements et contrôle', ech, [5, '3min|Départ au sol|3', '1min|Repos|0'], eti), ...sol('Combat', 'Technique')],
  squash: [T('murs', 'Longueurs', 'Au ras du mur', '10min|Échauffement', [4, '5min|Longues parallèles|2', '1min|Pause|0'], '15min|Jeu en longueur|3', eti), T('ghost', 'Ghosting', 'Déplacements sans balle', '10min|Échauffement', [8, '45s|Six coins|4', '45s|Repos|0'], '15min|Points joués|3', eti), T('solo', 'Seul', 'Régularité', '8min|Échauffement', '10min|Coup droit|2', '10min|Revers|2', '10min|Volées et amorties|2'), ...raquette(['Croisés', 'Boast et amorties', 'Volées'])],
  pickle: [T('dink', 'Dinks', 'Petit jeu au filet', '10min|Échauffement', [4, '6min|Dinks croisés|2', '1min|Pause|0'], '15min|Points à la cuisine|3', eti), T('trois', 'Troisième coup', 'Monter au filet', '10min|Échauffement', [5, '10x balles|Drop ou drive|2', '1min|Pause|0'], '20min|Points joués|3', eti), ...raquette(['Coup droit', 'Revers', 'Volées'])],
  golf: [
    T('p18', 'Parcours 18 trous', 'Ton score et tes putts', '15min|Échauffement au practice', '18x trous|Parcours|2'), T('p9', 'Parcours 9 trous', 'Une demi-partie', '10min|Échauffement', '9x trous|Parcours|2'), T('pract', 'Practice', 'Du wedge au driver', '5min|Échauffement', '20x balles|Wedges|1', '25x balles|Fers|2', '15x balles|Bois et hybrides|2', '15x balles|Driver|3'),
    T('petit', 'Petit jeu', 'Autour du green', '5min|Échauffement', '20x balles|Approches roulées|2', '20x balles|Approches levées|2', '15x balles|Sorties de bunker|2'), T('putt', 'Putting', 'Distances et routine', '20x putts|À 1 mètre|2', '20x putts|À 3 mètres|2', '15x putts|Longs, pour doser|1', '10x putts|Un seul essai, avec routine|3')],
  arc: [
    T('volees', 'Volées', 'Volume à ta distance', '10min|Échauffement avec élastique', [2, '6x flèches|Volée d’essai|1'], [10, '6x flèches|Volée comptée|2', '3min|Marquage et retour|0']), T('compt', 'Tir compté', 'Comme en concours', '10min|Échauffement', [20, '3x flèches|Volée comptée|3', '2min|Marquage et retour|0']), T('tech', 'Technique', 'Paille à courte distance', '10min|Échauffement', [8, '6x flèches|À 5 mètres, sans viser|1', '2min|Repos|0']),
    T('force', 'Endurance de l’arc', 'Tenir l’allonge', '10min|Échauffement', [8, '30s|Allonge tenue|3', '1min|Repos|0'], '10min|Dos et épaules|2'), T('camp', 'Parcours nature', 'Distances inconnues', '10min|Échauffement', '24x cibles|Parcours|2')],
  petanque: [T('point', 'Pointer', 'Demi-portée, plombée, roulette', '5min|Échauffement', [6, '12x boules|Même distance|2', '2min|Ramassage|0'], '30min|Partie|2'), T('tir', 'Tirer', 'Au fer, à distance variable', '5min|Échauffement', [6, '12x boules|De 6 à 9 mètres|3', '2min|Ramassage|0']), T('jeu', 'Parties', 'En 13 points', [3, '35min|Partie en 13 points|2', '5min|Pause|0']), T('mixte', 'Pointer et tirer', 'Dix de chaque', '5min|Échauffement', [4, '10x boules|Pointer|2', '10x boules|Tirer|3', '2min|Ramassage|0'])],
  escrime: [T('fond', 'Fondamentaux', 'Déplacements et fentes', '12min|Échauffement', [6, '1min|Marches, retraites, fentes|3', '45s|Repos|0'], '15min|Touches au mannequin|2', eti), T('lecon', 'Leçon', 'Avec le maître d’armes', '12min|Échauffement', '20min|Leçon individuelle|3', '30min|Assauts|3', eti), T('assauts', 'Assauts', 'En 5 puis en 15 touches', '15min|Échauffement', [5, '3min|Assaut en 5 touches|3', '3min|Repos|0'], '9min|Assaut en 15 touches|4', eti), T('tact', 'Situations', 'Attaque, parade, riposte', '12min|Échauffement', [6, '4min|Thème imposé|3', '1min|Consignes|0'], eti)],
  gym: [
    T('sol', 'Sol', 'Acrobaties et souplesse', '20min|Échauffement complet', [5, '4x passages|Une diagonale|3', '1min|Repos|0'], '15min|Enchaînement|3', '10min|Souplesse|1'), T('agres', 'Agrès', 'Deux ou trois ateliers', '20min|Échauffement complet', [3, '20min|Un agrès|3', '3min|Changement|0'], '10min|Souplesse|1'), T('force', 'Force', 'Gainage, appuis, tirage', '15min|Échauffement', [4, '30s|Gainage creux|3', '30s|Appui tendu|3', '8x tractions|Strictes|3', '2min|Repos|0'], '10min|Souplesse|1'),
    T('equi', 'Équilibre sur les mains', 'Poignets, alignement', '10min|Poignets et épaules', [8, '30s|Contre le mur ou libre|3', '1min|Repos|0'], '10min|Sorties et passages|2'), T('soup', 'Souplesse', 'Grands écarts et pont', '10min|Échauffement', [6, '2min|Posture tenue|2', '30s|Repos|0']), T('ench', 'Enchaînement complet', 'Comme en compétition', '20min|Échauffement complet', [4, '1x passages|En entier|4', '5min|Repos et corrections|0'], '10min|Souplesse|1'), T('tramp', 'Trampoline', 'Sauts et repérage', '15min|Échauffement', [8, '1min|Série de sauts|3', '2min|Repos|0'], '10min|Étirements|0')],
  athle: [
    T('sprint', 'Sprint', 'Vitesse maximale, repos complets', '25min|Échauffement et gammes', [5, '60m|À fond|4', '4min|Repos complet|0'], '10min|Retour au calme|0'), T('depart', 'Départs', 'Starting-blocks', '25min|Échauffement et gammes', [8, '30m|Départ en blocs|4', '3min|Repos|0'], '10min|Retour au calme|0'), T('lact', 'Résistance', '200 et 400 m', '20min|Échauffement et gammes', [4, '300m|Vite|4', '6min|Repos|0'], '10min|Retour au calme|0'), T('demi', 'Demi-fond', 'Séries sur piste', '20min|Échauffement et gammes', [6, '800m|Allure 5 km|3', '2min|Trot|0'], '10min|Retour au calme|0'),
    T('haies', 'Haies', 'Rythme et franchissement', '25min|Échauffement et gammes', [8, '5x haies|Rythme entre les haies|3', '3min|Repos|0'], '10min|Retour au calme|0'), T('longueur', 'Longueur et triple', 'Course d’élan et impulsion', '25min|Échauffement et gammes', [4, '2x sauts|Élan réduit|3', '2min|Repos|0'], [6, '1x sauts|Élan complet|4', '4min|Repos|0'], '10min|Retour au calme|0'), T('hauteur', 'Hauteur et perche', 'Montées de barre', '25min|Échauffement et gammes', [10, '1x sauts|Barre progressive|4', '3min|Repos|0'], '10min|Retour au calme|0'),
    T('lancers', 'Lancers', 'Poids, disque, javelot, marteau', '20min|Échauffement', [6, '4x lancers|Élan réduit puis complet|3', '2min|Repos|0'], '10min|Retour au calme|0'), T('gammes', 'Gammes et pliométrie', 'Qualité de pied', '15min|Échauffement', [6, '30m|Montées de genoux ou griffés|2', '1min|Retour marché|0'], [5, '6x bonds|Foulées bondissantes|4', '2min|Repos|0'], '10min|Retour au calme|0'), T('relais', 'Relais', 'Passages de témoin', '20min|Échauffement', [8, '1x passages|À pleine vitesse|4', '3min|Repos|0'], '10min|Retour au calme|0')],
  equitation: [T('plat', 'Travail sur le plat', 'Transitions et incurvations', '10min|Détente au pas', '10min|Trot et galop|2', '25min|Transitions, cercles, cessions|2', '8min|Retour au pas|0'), T('obst', 'Obstacle', 'Barres et enchaînements', '10min|Détente au pas', '12min|Trot et galop|2', '10x sauts|Croisillons et verticaux|2', '6x sauts|Enchaînement|3', '8min|Retour au pas|0'), T('dress', 'Dressage', 'Reprise', '10min|Détente au pas', '20min|Exercices de la reprise|2', '2x passages|Reprise complète|3', '8min|Retour au pas|0'), T('ext', 'Extérieur', 'Balade', '15min|Pas|1', '30min|Trot et galop selon le terrain|2', '15min|Pas|0'), T('cross', 'Cross', 'Obstacles naturels', '15min|Détente', '10x sauts|Obstacles isolés|3', '6min|Parcours|4', '10min|Retour au pas|0'), T('longe', 'Longe et travail à pied', 'Sans monter', '10min|Pas', '20min|Aux trois allures|2', '10min|Travail à pied|1')],
});
// Fractionnés notés en trente-trente : de vraies étapes chronométrées
const tr = (sp, id, ...b) => { TYPES[sp].find(t => t.id === id).b = b; };
tr('running', 'frac', '15min|Échauffement', [10, '30s|Vite|4', '30s|Trot|0'], '3min|Marche ou trot|0', [10, '30s|Vite|4', '30s|Trot|0'], '10min|Retour au calme');
tr('velo', 'pma', '20min|Échauffement', [8, '30s|À fond|4', '30s|Souple|0'], '5min|Récupération|0', [8, '30s|À fond|4', '30s|Souple|0'], '15min|Retour au calme');

const PAR = {
  club: equipe('Atelier technique', 'Jeu avec opposition'),
  dist: [T('endu', 'Endurance', 'Allure facile', '45min|Allure facile'), T('inter', 'Intervalles', 'Efforts et récupérations', '15min|Échauffement', [6, '3min|Soutenu|3', '2min|Récupération|0'], '10min|Retour au calme'), T('long', 'Sortie longue', 'Du volume', '90min|Allure facile')],
  temps: [T('seance', 'Séance complète', 'Échauffement, travail, retour au calme', '10min|Échauffement', '35min|Travail principal|2', '10min|Retour au calme|0'), T('inter', 'Intervalles', 'Efforts et repos', '10min|Échauffement', [8, '1min|Effort|3', '1min|Repos|0'], '8min|Retour au calme|0')],
};
export const typesOf = s => TYPES[s.id] || PAR[s.k] || PAR.temps;
// Une séance peut mêler plusieurs types : leurs identifiants se suivent, séparés par +
export const tyList = (s, ty) => String(ty || '').split('+').map(id => typesOf(s).find(t => t.id === id)).filter(Boolean);
const low = n => n[0].toLowerCase() + n.slice(1), nameAnd = l => l.map((t, i) => (i ? i === l.length - 1 ? ' et ' : ', ' : '') + (i && !/^[0-9A-Z]{2}/.test(t.name) ? low(t.name) : t.name)).join('');
const isIn = x => typeof x === 'string' && /échauffement|mise en route|mise en jambes|détente|^\d+min\|(corde|respiration)/i.test(x), isOut = x => typeof x === 'string' && /retour|étirements|relaxation|descente et rangement/i.test(x);
// Le travail d'un type, sans son échauffement ni son retour au calme
export const core = t => { let l = [...t.b]; if (l.length > 1 && isIn(l[0])) l = l.slice(1); if (l.length > 1 && isOut(l.at(-1))) l = l.slice(0, -1); return l; };
export function typeOf(s, ty) {
  const l = tyList(s, ty); if (l.length < 2) return l[0]; const a = l.map(t => t.b[0]).find(isIn), z = l.map(t => t.b.at(-1)).findLast(isOut);
  return { id: l.map(t => t.id).join('+'), name: nameAnd(l), sub: '', b: [...(a ? [a] : []), ...l.flatMap(core), ...(z ? [z] : [])] };
}
export const toggleTy = (s, ty, id) => { const l = tyList(s, ty).map(t => t.id); return (id ? l.includes(id) ? l.filter(x => x !== id) : [...l, id] : []).join('+'); };
// Ateliers du sport, prêts à ajouter
const libs = new Map();
export const libOf = (s, ty = '') => groups(s, ty).map(g => { if (!libs.has(g.st)) libs.set(g.st, g.st.map(step)); return { ...g, st: libs.get(g.st) }; });
export const preset = (s, n) => libOf(s).flatMap(g => g.st).find(x => x.n === n);

// Ce que l'on peut compter dans une étape, en plus du temps
const W = {
  escalade: ['blocs', 'voies', 'essais', 'longueurs', 'suspensions', 'tractions', 'montées'], volley: ['services', 'réceptions', 'attaques', 'blocs', 'défenses', 'passes', 'sauts'], beach: ['services', 'réceptions', 'attaques', 'blocs', 'défenses'],
  foot: ['frappes', 'passes', 'sprints'], basket: ['tirs', 'lancers francs', 'sprints'], hand: ['tirs', 'passes', 'sprints'], rugby: ['passes', 'plaquages', 'coups de pied', 'sprints'], hockey: ['tirs', 'passes', 'sprints'],
  tennis: ['services', 'balles', 'points'], padel: ['services', 'balles', 'lobs', 'points'], badminton: ['services', 'volants', 'points'], ping: ['services', 'balles', 'points'],
  boxe: ['frappes', 'répétitions'], martial: ['passages', 'projections', 'répétitions'], ski: ['descentes'], danse: ['filages', 'répétitions'], yoga: ['respirations', 'répétitions'],
  crossfit: ['répétitions', 'tours'], hyrox: ['wall balls', 'répétitions'], hiit: ['répétitions'], corde: ['sauts'], judo: ['entrées', 'projections', 'passages'], jjb: ['passages', 'répétitions'], mma: ['frappes', 'répétitions'], muay: ['frappes', 'répétitions'], karate: ['répétitions', 'passages'], lutte: ['entrées', 'répétitions'],
  squash: ['services', 'balles', 'points'], pickle: ['services', 'balles', 'points'], golf: ['balles', 'putts', 'trous'], arc: ['flèches', 'cibles'], petanque: ['boules'], escrime: ['touches', 'répétitions'], gym: ['passages', 'répétitions', 'tractions'], athle: ['sauts', 'lancers', 'haies', 'bonds', 'passages'], equitation: ['sauts', 'passages'], vtt: ['descentes'],
};
export const wordsOf = s => [...new Set([...(W[s.id] || (s.k === 'dist' ? [] : ['répétitions'])), ...libOf(s).flatMap(g => g.st).map(x => x.w).filter(Boolean)])];
// Détail propre au sport : cotation en escalade, nage en natation
const BLOC = ['4', '5', '5+', '6A', '6A+', '6B', '6B+', '6C', '6C+', '7A', '7A+', '7B', '7C', '8A'], VOIE = ['4c', '5a', '5b', '5c', '6a', '6a+', '6b', '6b+', '6c', '6c+', '7a', '7a+', '7b', '7c', '8a'];
const some = (ty, l) => String(ty).split('+').some(t => l.includes(t));
export const detOf = (s, w = '', ty = '') => {
  if (s.id === 'natation') return w ? null : { name: 'Nage', hint: '', opts: ['Crawl', 'Dos', 'Brasse', 'Papillon', '4 nages'] };
  if (s.id !== 'escalade') return null;
  const no = ['poutre', 'conti', 'campus', 'vitesse'], vo = ['voie', 'falaise', 'grande']; if (w ? !['blocs', 'essais', 'voies', 'longueurs'].includes(w) : ty && String(ty).split('+').every(t => no.includes(t))) return null;
  const v = w ? ['voies', 'longueurs'].includes(w) : some(ty, vo), bl = w ? !v : !v || String(ty).split('+').some(t => ![...vo, ...no].includes(t)); return { name: 'Cotation', hint: '6A, 6b ou une couleur', opts: [...(bl ? BLOC : []), ...(v ? VOIE : [])] };
};
// Détail d'une étape : cotation, nage, enchaînement, charge ou simple consigne. Rien pour un repos.
export const stepDet = (s, x, ty) => detOf(s, x.u === 'r' ? x.w || 'répétitions' : '', ty) || (x.z === 0 && !x.g ? null : detail(s, x.n));
// Réussis ou ratés, comptés un par un pendant la séance
export const counts = (s, x) => x.u === 'r' && s.id === 'escalade' && ['blocs', 'voies', 'essais', 'longueurs'].includes(x.w);
export const gradeRank = g => { const m = String(g || '').trim().match(/^([3-9])([abc])?(\+)?$/i); return m ? m[1] * 10 + (m[2] ? 'abc'.indexOf(m[2].toLowerCase()) * 3 + 1 : 0) + (m[3] ? 1.5 : 0) : -1; };
export const best = l => l.filter(g => gradeRank(g) >= 0).sort((a, b) => gradeRank(b) - gradeRank(a))[0] || '';

export const namesOf = (s, ty) => [...new Set(libOf(s, ty).flatMap(g => g.st.map(x => x.n)))];

// ---------- Calculs
export const flat = q => q.b.flatMap((b, i) => Array.from({ length: b.r }, (_, k) => b.st.map(s => ({ ...s, i, k: k + 1, of: b.r }))).flat());
const VIT = { running: 6, velo: 2.4, natation: 23, rando: 16, marche: 11, rameur: 5, ski: 6, trail: 7.5, triathlon: 4, vtt: 3.8, ht: 2 }, MUL = [1.3, 1.08, .95, .85, .76]; // min/km d'un pratiquant moyen, corrigées par l'intensité
const UN = { blocs: 90, essais: 120, voies: 480, longueurs: 1500, descentes: 480, filages: 240, passages: 90, tractions: 4, suspensions: 10, services: 15, attaques: 12, calories: 5, plongeons: 40, virages: 15, arrêts: 12, relances: 12, plaquages: 20, poussées: 25, touches: 12, 'lancers francs': 12, 'coups de pied': 25, points: 25, trous: 780, flèches: 25, cibles: 240, boules: 20, balles: 9, putts: 20, volants: 8, projections: 12, entrées: 5, lancers: 40, haies: 3, 'wall balls': 3, sauts: 6, sprints: 25 }; // secondes par unité comptée
// Distances qui ne se courent pas, en minutes par kilomètre
const LENT = [[/traîneau/i, 40], [/burpees/i, 55], [/fentes|sur les mains/i, 45], [/skierg|rameur/i, 4.6], [/fermier|farmer/i, 11], [/^vélo$/i, 2.2]], lent = x => LENT.find(([re]) => re.test(x.n))?.[1];
export const secs = (x, s, pace) => x.u === 't' ? x.v : x.u === 'd' ? x.v / 1000 * (s.k !== 'dist' && lent(x) ? lent(x) : s.id === 'triathlon' ? /natation/i.test(x.n) ? 23 : /vélo/i.test(x.n) ? 2.2 : 6 : pace || VIT[s.id] || 6) * MUL[x.z] * 60 : x.v * (+UN[x.w] || 8);
// Une étape « repos » d'un sport à distance ne compte que si l'on avance vraiment : pas en natation
const moves = (x, s) => s.k === 'dist' && s.id !== 'ski' && s.id !== 'triathlon' && x.u === 't' && !(x.z === 0 && (s.m || /repos|pause|transition|contrôle/i.test(x.n)));
// Allure d'une étape : marcher pendant une séance de course ne se compte pas à l'allure de course
const vit = (x, s, pace) => ['running', 'trail'].includes(s.id) && /^marche/i.test(x.n) ? 11 : (pace || VIT[s.id] || 8) * MUL[x.z];
export function total(q, s, pace) {
  let sec = 0, m = 0, est = false;
  for (const x of flat(q)) { sec += secs(x, s, pace); if (x.u === 'd') m += x.v; else if (moves(x, s)) { m += x.v / 60 / vit(x, s, pace) * 1000; est = true; } }
  return { min: Math.max(1, Math.round(sec / 60)), km: s.k === 'dist' ? Math.round(m / (est ? 100 : 1)) / (est ? 10 : 1000) : 0, est };
}
export const qty = x => x.u === 't' ? x.v < 60 ? `${x.v} s` : x.v % 60 ? clock(x.v) : `${x.v / 60} min` : x.u === 'd' ? x.v >= 1000 && x.v % 1000 !== 0 && x.v < 10000 ? `${nf(x.v, 0)} m` : x.v >= 3000 ? `${nf(x.v / 1000, 1)} km` : `${nf(x.v, 0)} m` : `${x.v} ${x.v < 2 ? (x.w || 'répétitions').replace(/s( |$)/g, '$1') : x.w || 'répétitions'}`;
export const okSeq = q => !!q && [q.id, q.sp].every(x => typeof x === 'string' && /^[a-z0-9-]+$/.test(x)) && typeof q.name === 'string' && (q.ty === undefined || typeof q.ty === 'string') && okB(q.b);
const okB = b => Array.isArray(b) && b.every(x => !!x && Number.isInteger(x.r) && x.r > 0 && x.r < 100 && Array.isArray(x.st) && x.st.every(s => !!s && typeof s.n === 'string' && ['t', 'd', 'r'].includes(s.u) && typeof s.v === 'number' && s.v > 0 && [0, 1, 2, 3, 4].includes(s.z) && [s.w, s.g].every(t => t === undefined || typeof t === 'string')));

// ---------- Séance guidée. run : n étape en cours, from début de l'étape, start, lost temps passé en pause, pausedAt, laps relevés
export const begin = (q, now, o = {}) => ({ wo: q.id, sp: q.sp, ty: q.ty || '', name: q.name, b: structuredClone(q.b), n: 0, from: now, start: now, lost: 0, pausedAt: 0, done: 0, ok: 0, ko: 0, laps: [], ...o });
const lap = (run, x, s) => { if (s < 1 && !run.ok && !run.ko) return; const last = run.laps.at(-1); if (last?.n === run.n) run.laps.pop(); run.laps.push({ n: run.n, s: Math.round(s), ...(run.ok + run.ko > 0 && { ok: run.ok, ko: run.ko }) }); };
const move = (run, n, from) => { run.n = n; run.from = from; run.ok = run.ko = 0; };
// Passe toutes les étapes chronométrées déjà finies, même si le téléphone dormait
export function sync(run, now) {
  if (run.pausedAt || run.done) return false;
  const st = flat(run), n0 = run.n;
  while (run.n < st.length && st[run.n].u === 't' && now >= run.from + st[run.n].v * 1000) { const x = st[run.n], end = run.from + x.v * 1000; lap(run, x, x.v); move(run, run.n + 1, end); }
  if (run.n >= st.length) run.done = run.from;
  return run.n !== n0;
}
export function next(run, now) { const st = flat(run), t = run.pausedAt || now, x = st[run.n]; if (run.pausedAt) { run.lost += now - run.pausedAt; run.pausedAt = 0; } lap(run, x, (t - run.from) / 1000); move(run, run.n + 1, now); if (run.n >= st.length) run.done = now; }
export function prev(run, now) { if (run.pausedAt) { run.lost += now - run.pausedAt; run.pausedAt = 0; } move(run, now - run.from > 3000 ? run.n : Math.max(0, run.n - 1), now); run.laps = run.laps.filter(l => l.n < run.n); }
export function pause(run, now) { if (run.pausedAt) { run.from += now - run.pausedAt; run.lost += now - run.pausedAt; run.pausedAt = 0; } else run.pausedAt = now; }
// Arrêt avant la fin : l'étape en cours garde ce qui a été compté
export function endAt(run, now) { const s = (now - run.from) / 1000; if (run.ok + run.ko || s >= 1) run.laps.push({ n: run.n, s: Math.round(s), part: true, ...(run.ok + run.ko > 0 && { ok: run.ok, ko: run.ko }) }); run.done = now; run.n = flat(run).length; }
// « Terminer » : une étape en répétitions ouverte depuis plus de 2 h a été oubliée, la durée s'arrête à son début
export const stop = (run, now) => endAt(run, flat(run)[run.n]?.u === 'r' && now - run.from > 72e5 ? run.from : now);
// Ce qui a vraiment été fait, pour préremplir le résultat
export function result(run, s, pace, now) {
  const st = flat(run), end = run.done || run.pausedAt || now, min = Math.max(1 / 60, (end - run.start - run.lost) / 6e4); let m = 0, est = false;
  const laps = [...run.laps, ...(run.done || run.n >= st.length ? [] : [{ n: run.n, s: (end - run.from) / 1000, part: true, ok: run.ok, ko: run.ko }])], out = [], gs = []; let nb = 0;
  for (const l of laps) {
    const x = st[l.n]; if (x.u === 'd' && !l.part) m += x.v; else if (moves(x, s)) { m += l.s / 60 / vit(x, s, pace) * 1000; est = true; }
    if (l.ok) { nb += l.ok; if (x.g) gs.push(x.g); }
    if (l.ok + l.ko > 0) out.push({ t: `${x.n}${x.g ? `, ${x.g}` : ''}`, ok: l.ok, ko: l.ko }); else if (x.u === 'd' && !l.part) out.push({ t: `${qty(x)}, ${x.n[0].toLowerCase()}${x.n.slice(1)}`, s: l.s });
  }
  return { min: Math.round(min * 100) / 100, km: s.k === 'dist' ? Math.round(m / 10) / 100 : 0, est, laps: out, nb, gr: best(gs) || gs.at(-1) || '' };
}
