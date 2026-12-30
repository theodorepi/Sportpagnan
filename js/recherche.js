// Recherche d'un exercice avec les mots de la salle : français, anglais, abréviations, fautes de frappe. Aucun accès à l'écran.
// L'ordre : le nom exact, puis tous les mots trouvés, puis les fautes de frappe. À égalité : déjà fait, courant, alphabet.
// tests/recherches.txt garde des recherches réelles et ce qu'elles doivent donner : y ajouter toute recherche ratée.
import { TOP, slug } from './exos.js';
import { typos } from './logic.js';

// Autres noms : identifiant | ce qu'on dit aussi. Le matériel est ajouté tout seul (MAT), inutile de l'écrire ici.
const DIT = new Map(`
back-squat|squat barre / squat nuque / squat arrière / squat classique
front-squat|squat avant / squat devant / squat clavicule
goblet-squat|squat gobelet / squat haltère / squat kettlebell
hack-squat|squat machine / squat guidé
squat-bulgare-halteres|fente bulgare / fentes bulgares / split squat
pistol-squat|squat une jambe / squat sur une jambe
squat-au-poids-du-corps|squat sans charge / squat à vide
presse-a-cuisses|presse / presse jambes / presse inclinée / presse horizontale
leg-extension|extension jambes / extension quadriceps / extension genoux
leg-curl-allonge|leg curl couché / curl ischios / flexion jambes
leg-curl-assis|curl ischios assis
fentes-marchees|fente haltères
fente-avant-halteres|fente haltères
montee-sur-box-halteres|montée sur banc / montée sur caisse
mollets-debout|extension mollets / machine mollets
mollets-assis|soléaire
hip-thrust-barre|relevé de bassin / poussée de hanche
pont-fessier|relevé de bassin
adduction-machine|adducteurs / intérieur des cuisses
planche-copenhague|adducteurs
abduction-machine|abducteurs / extérieur des cuisses / moyen fessier
clamshell|abducteurs / moyen fessier
marche-laterale-a-l-elastique|abducteurs / moyen fessier
souleve-de-terre|soulevé de terre classique / soulevé de terre conventionnel
souleve-de-terre-roumain|soulevé de terre jambes tendues
extension-lombaire-au-banc|lombaires / banc à lombaires / chaise romaine
superman|lombaires
developpe-couche-prise-serree|couché serré
developpe-machine-convergente|chest press / presse pectoraux / développé assis
developpe-au-sol-halteres|floor press
ecarte-couche-halteres|pec fly / chest fly
ecarte-poulie-vis-a-vis|croisé poulie / pec fly poulie
pec-deck|peck deck / butterfly / papillon machine / pec fly / écarté machine
pull-over-a-la-poulie|pull over poulie haute / tirage bras tendus
developpe-militaire-barre|développé épaules barre / développé debout
developpe-epaules-halteres|développé militaire haltères / développé assis haltères
developpe-epaules-machine|développé militaire machine / presse épaules
oiseau-halteres|arrière d'épaule / épaule arrière / deltoïde postérieur
oiseau-machine|arrière d'épaule / épaule arrière / butterfly inversé
face-pull|tirage visage / arrière d'épaule
elevations-frontales|avant d'épaule
tirage-menton-prise-large|rowing menton / rowing debout / trapèzes
shrugs-halteres|trapèzes / haussement d'épaules
rowing-barre|rowing buste penché
rowing-haltere-a-un-bras|rowing unilatéral / rowing bûcheron
rowing-buste-appuye|rowing banc incliné / seal row
rowing-t-bar|tbar / rowing T / landmine row
rowing-assis-a-la-poulie|tirage horizontal / tirage poulie basse / tirage bas / rowing poulie basse / rowing horizontal / tirage assis
rowing-machine|tirage horizontal machine
tirage-vertical-prise-large|tirage poulie haute / tirage haut / tirage poitrine / tirage dos / tirage nuque / lat machine
tirage-vertical-prise-neutre|tirage prise serrée / tirage poulie haute triangle
tractions-pronation|traction classique / traction prise large
tractions-supination|traction biceps / traction prise serrée
tractions-prise-neutre|traction prise marteau
tractions-australiennes|traction inversée / rowing inversé
curl-pupitre|larry scott / banc scott
curl-barre-ez|barre EZ
curl-marteau|brachial
extension-triceps-a-la-poulie|triceps corde / extension triceps corde / barre triceps / poulie haute triceps
extension-triceps-au-dessus-de-la-tete|extension nuque / triceps nuque / extension verticale triceps
barre-au-front|extension triceps couché / triceps barre
dips|répulsion
marche-du-fermier|farmer walk / farmer carry / trapèzes
crunch-au-sol|abdominaux
releve-de-jambes-suspendu|abdominaux / relevé de jambes barre / chaise romaine
releve-de-genoux-suspendu|relevé de genoux barre / chaise romaine
roue-abdominale|roulette / roulette abdos / rouleau abdos / abdominaux
sit-up-decline|sit up / relevé de buste
pieds-a-la-barre|toes to bar
gainage-planche|planche / planche abdos / gainage coudes / gainage ventral / gainage avant
gainage-lateral|obliques / planche latérale / gainage côté
russian-twist|obliques / rotation russe
essuie-glaces|obliques
bucheron-a-la-poulie|obliques
rotation-a-la-poulie|obliques
chaise-au-mur|chaise
equilibre-libre|handstand / poirier
equilibre-ventre-au-mur|poirier au mur
equilibre-dos-au-mur|poirier au mur
pompes-en-equilibre-au-mur|pompes en poirier
box-jump|saut sur box / saut sur caisse / saut sur banc
countermovement-jump|saut vertical / détente sèche
epaule-debout|épaulé jeté / clean and jerk
jete-debout|épaulé jeté / split jerk / clean and jerk
arrache-debout|snatch
souleve-de-terre-sumo|sumo
rotation-externe-a-l-elastique|coiffe des rotateurs / coiffe
rotation-interne-a-l-elastique|coiffe des rotateurs / coiffe
rotation-externe-haltere-allonge|coiffe des rotateurs / coiffe
`.trim().split('\n').map(l => l.split('|')));

// Mots pour le matériel et pour les zones, en plus de leur nom
const MAT = { barre: 'barre barbell', halteres: 'haltere dumbbell', kettlebell: 'kettlebell', machine: 'machine guide', poulie: 'poulie cable', elastique: 'elastique bande band', banc: 'banc bench', anneaux: 'anneau ring', medball: 'medball ballon', mur: 'mur', box: 'box caisse' };
const ZONE = { pectoraux: 'pecs poitrine chest', dos: 'dorsaux back', quadriceps: 'quadri quads cuisse jambe', ischios: 'ischio jambiers cuisse hamstrings jambe', fessiers: 'fesse glutes', mollets: 'calves jambe', epaules: 'deltoides delts shoulders', abdos: 'abdominaux abs', tronc: 'abdominaux abs', biceps: 'bras arms', triceps: 'bras arms', 'avant-bras': 'forearms poignet' };
// Abréviations, reconnues partout dans la recherche
const ABR = { dvp: 'developpe', dev: 'developpe', dc: 'developpe couche', di: 'developpe incline', dd: 'developpe decline', sdt: 'souleve de terre', sdtr: 'souleve de terre roumain', dl: 'souleve de terre', sldl: 'souleve de terre jambes tendues', dm: 'developpe militaire', ohp: 'developpe militaire', bp: 'developpe couche', cgbp: 'developpe couche prise serree', bss: 'squat bulgare', bs: 'back squat', fs: 'front squat', mu: 'muscle up', fl: 'front lever', bl: 'back lever', hspu: 'pompes en equilibre', t2b: 'pieds a la barre', ttb: 'pieds a la barre', ht: 'hip thrust', bw: 'poids du corps', pdc: 'poids du corps', kb: 'kettlebell', db: 'haltere', bb: 'barre', cmj: 'countermovement jump', abs: 'abdos', ext: 'extension', uni: 'unilateral' };
const VIDE = new Set('a la le les de des du au aux en et sur avec pour the with on of un une 1 mes ma mon exercice exo'.split(' '));
// Mouvements demandés que la bibliothèque n'a pas : ce qui s'en rapproche le plus
const ABSENT = [
  ['smith', 'back-squat developpe-couche-barre developpe-militaire-barre'], ['barre guidee', 'back-squat developpe-couche-barre developpe-militaire-barre'], ['cadre guide', 'back-squat developpe-couche-barre developpe-militaire-barre'],
  ['mountain climber', 'gainage-planche marche-de-l-ours'], ['thruster', 'front-squat push-press'], ['wall ball', 'goblet-squat lancer-de-medecine-ball-au-dessus-de-la-tete'], ['rack pull', 'souleve-de-terre shrugs-halteres'],
  ['box squat', 'back-squat goblet-squat'], ['trap bar', 'souleve-de-terre squat-saute-barre-hexagonale'], ['barre hexagonale', 'souleve-de-terre squat-saute-barre-hexagonale'], ['presse mollet', 'mollets-debout mollets-assis'], ['pompe genou', 'pompes-inclinees pompes'],
  ['jumping jack', 'corde-a-sauter pogo-jumps'], ['donkey kick', 'pont-fessier hip-thrust-sur-une-jambe'], ['kickback fessier', 'pont-fessier hip-thrust-sur-une-jambe pull-through-a-la-poulie'],
];
// Ordre des mouvements courants après TOP
const SUITE = 'developpe-incline-barre pec-deck developpe-epaules-halteres rowing-assis-a-la-poulie leg-curl-assis mollets-assis fente-avant-halteres fente-arriere-halteres curl-marteau curl-pupitre curl-barre-ez crunch-au-sol roue-abdominale gainage-planche gainage-lateral crunch-a-la-poulie extension-triceps-au-dessus-de-la-tete barre-au-front hack-squat goblet-squat tirage-vertical-prise-neutre tractions-prise-neutre elevations-laterales-poulie oiseau-halteres shrugs-halteres pompes-inclinees pompes-declinees pompes-diamant ecarte-couche-halteres ecarte-poulie-vis-a-vis developpe-machine-convergente rowing-machine adduction-machine abduction-machine extension-lombaire-au-banc souleve-de-terre-roumain-halteres souleve-de-terre-sumo pull-over-haltere pull-over-a-la-poulie curl-poignets marche-du-fermier pont-fessier swing-kettlebell pistol-squat box-jump corde-a-sauter releve-de-genoux-suspendu releve-de-jambes-au-sol russian-twist dips-machine push-press epaule-debout'.split(' ');
const RANG = new Map([...TOP, ...SUITE].map((id, i) => [id, i]));

// « l » et « d » ne sont vides que devant une voyelle : « à l’élastique », mais « L-sit » et « tractions en L »
const plein = (w, i, l) => w && !VIDE.has(w) && !(/^[ld]$/.test(w) && /^[aeiouyh]/.test(l[i + 1] || ''));
const mots = s => s.split('-').filter(plein);
const lit = s => mots(slug(s));
// Sans la marque du pluriel ou du féminin : « lestées » trouve « lesté », « haltères » trouve « haltère »
const court = w => w.length > 3 ? w.replace(/(ees?|es|[esx])$/, '') : w;
const tient = (w, t) => t.startsWith(w) || court(w).length > 2 && t.startsWith(court(w)) && t.length - court(w).length < 4 && /^(e|s|x|es|ee|ees)?$/.test(t.slice(court(w).length));
const pareil = (a, b) => a.length === b.length && a.every((w, i) => court(w) === court(b[i]));
// Écrit comme ça se prononce, pour les fautes
const son = w => w.replace(/ph/g, 'f').replace(/qu|q|c(?![eiyh])|ck/g, 'k').replace(/h/g, '').replace(/y/g, 'i').replace(/(.)\1/g, '$1');
const ecart = (w, t) => { if (w.length < 4) return t.startsWith(w) ? 0 : 9; const a = son(w), b = son(t), m = w.length > 6 ? 2 : 1; if (a[0] !== b[0] && (a[0] !== b[1] || a[1] !== b[0])) return 9;
  const n = Math.min(typos(a, b, m), b.length > a.length ? typos(a, b.slice(0, a.length), m) + .5 : 9); return n < m + 1 ? n : 9; };

// La demande, abréviations développées. Vide quand il n'y a rien à chercher
// « épaulé » n'est pas « épaule » : l'accent les sépare, avant que slug() ne l'enlève
export const demande = q => { const l = slug(q.normalize('NFC').replace(/[eé]paulé(?![a-zé])/gi, 'clean')).split('-').flatMap(w => Object.hasOwn(ABR, w) ? ABR[w].split(' ') : [w]).filter(Boolean), u = l.filter(plein); return u.length ? u : l; };

const cache = new WeakMap();
const fiche = e => {
  const k = `${e.name}|${e.en}|${e.group}`, was = cache.get(e); if (was?.k === k) return was; // un exercice perso peut changer de nom
  const noms = [e.name, ...(e.alt || e.en || '').split(' / '), ...(DIT.get(e.id) || '').split(' / ')].filter(Boolean).map(lit).filter(l => l.length);
  const g = slug(e.group || ''), plus = [...mots(g), ...(ZONE[g] || '').split(' ').filter(Boolean), ...(['pc', 'secl'].includes(e.type) ? ['leste', 'weighted'] : []), ...(e.uni ? ['unilateral'] : [])];
  const f = { k, noms, sens: [...new Set([...noms.flat(), ...plus])], mat: (e.equip || []).flatMap(q => (MAT[q] || '').split(' ')).filter(Boolean), colle: noms.flatMap(n => n.map((_, i) => n.slice(i).join(''))) };
  cache.set(e, f); return f;
};
// 0 nom exact, 1 tous les mots, 2 seulement le matériel, 3 et un peu plus selon les fautes de frappe, -1 rien
// connu : les mots de la demande qui existent dans la bibliothèque, donc sans faute à chercher
export function rang(e, w, connu = []) {
  const f = fiche(e); if (f.noms.some(n => pareil(n, w))) return 0;
  const dit = (x, i) => f.sens.some(t => x.length < 2 && i < w.length - 1 ? t === x : tient(x, t)), mat = x => f.mat.some(t => tient(x, t)), un = w.join('');
  if (w.every((x, i) => dit(x, i) || mat(x))) return w.some(dit) ? 1 : 2;
  if (un.length > 3 && f.colle.some(n => n.startsWith(court(un)))) return 1;
  const tout = [...f.sens, ...f.mat].filter(t => t.length > 2);
  if (un.length < 4) return -1; const n = w.reduce((s, x, i) => s + (connu[i] ? dit(x, i) || mat(x) ? 0 : 9 : Math.min(...tout.map(t => ecart(x, t)), 9)), 0);
  return n < 9 ? 3 + n / 9 : -1;
}

// Déjà fait, puis courant, puis alphabet
export const tri = (fait = {}) => (a, b) => (fait[b.id] || 0) - (fait[a.id] || 0) || (RANG.get(a.id) ?? 999) - (RANG.get(b.id) ?? 999) || a.name.localeCompare(b.name, 'fr');

// q : ce qui est tapé. exos : tous les exercices. fait : identifiant -> nombre de fois. ok : exercice faisable avec le matériel choisi.
// { l, flou, far, hors } : flou quand c'est une faute de frappe, far quand rien ne correspond, hors quand il faut un autre matériel
export function trouve(q, exos, { fait = {}, ok = () => true } = {}) {
  const w = demande(q); if (!w.length) return { l: [] };
  const parGout = tri(fait);
  const connu = w.map(x => exos.some(e => { const f = fiche(e); return [...f.sens, ...f.mat].some(t => tient(x, t)); }));
  const notes = new Map(exos.map(e => [e, rang(e, w, connu)])), prend = (l, a, b) => l.filter(e => notes.get(e) >= a && notes.get(e) <= b).sort((x, y) => notes.get(x) - notes.get(y) || parGout(x, y));
  const ici = exos.filter(ok), l = prend(ici, 0, 2); if (l.length) return { l };
  const hors = prend(exos, 0, 1); if (hors.length) return { l: hors.slice(0, 6), hors: true };
  // Rien : les plus proches, d'abord ce qu'on sait remplacer, sinon les exercices qui partagent le plus de mots
  const s = w.map(court), abs = ABSENT.find(([n]) => n.split(' ').every(x => s.includes(court(x)))), reste = abs ? w.filter(x => !abs[0].split(' ').map(court).includes(court(x))) : w;
  if (abs && !reste.length) return { l: abs[1].split(' ').map(id => ici.find(e => e.id === id)).filter(Boolean), far: true };
  if (abs) { const r = trouve(reste.join(' '), exos, { fait, ok }); return { l: r.hors ? [] : r.l.slice(0, 6), far: true }; }
  const faute = prend(ici, 3, 4); if (faute.length) return { l: faute.slice(0, 12), flou: true };
  const poids = w.map((x, i) => { const n = exos.filter(e => fiche(e).sens.some(t => tient(x, t))).length; return n && x.length > 2 ? (i ? 1 : 1.5) / n ** .5 : 0; }); // le premier mot dit souvent le mouvement
  const part = ici.map(e => { const f = fiche(e); return [e, w.reduce((s, x, i) => s + (f.sens.some(t => tient(x, t)) ? poids[i] + .1 : f.mat.some(t => tient(x, t)) ? .05 : 0), 0)]; }).filter(x => x[1] > .1);
  const haut = Math.max(...part.map(x => x[1])); return { l: part.filter(x => x[1] > haut * .6).sort((a, b) => b[1] - a[1] || parGout(a[0], b[0])).slice(0, 6).map(x => x[0]), far: true };
}
