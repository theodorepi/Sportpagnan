// Liste des morceaux de phrases à enregistrer pour la voix écran verrouillé. Sortie : un morceau par ligne.
// Usage : node tools/voix/mots.mjs mots.txt (écrit aussi mots.txt.cles)
import { writeFileSync } from 'node:fs';
import * as SQ from '../../js/seances.js'; import { SPORTS } from '../../js/sports.js'; import { EXOS } from '../../js/exos.js'; import * as PRG from '../../js/programmes.js'; import * as VX from '../../js/voix.js'; import { keyOf } from '../../js/annonces.js'; import { EFFORTS } from '../../js/logic.js'; import { CLAIR } from '../../js/echauffement.js';
const out = new Map(), add = t => { t = String(t ?? '').trim(); const k = keyOf(t); if (k && !out.has(k)) out.set(k, t); }, R = (a, b, s = 1) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s);
['Séance terminée. Bravo', 'Encore 30 secondes', 'Place-toi', 'Repos', 'Ensuite', 'Pause', 'C’est reparti', 'C’est parti', 'Enchaîne avec', 'Encore une série', 'Dernière série faite. Bravo', 'Change de côté', 'Circuit terminé. Bravo', 'Premier exercice', 'Place-toi. Premier exercice', 'Test lancé', 'Voix activée', 'Tour', 'sur', 'à', 'fois', 'virgule', 'tenue', 'exercice suivant', 'plus', 'par côté', 'et', 'Pense à boire'].forEach(add);
R(1, 6).forEach(n => add(`Annonce ${n} sur 6`)); Object.values(EFFORTS).forEach(add);
R(0, 200).concat(R(205, 400, 5), [450, 500, 600, 700, 800, 900, 1000, 1200, 1500, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000]).forEach(n => add(n));
R(1, 60).concat([75, 90, 120]).forEach(n => add(VX.time(n))); R(1, 60).concat([70, 75, 80, 90, 100, 105, 120]).forEach(n => add(VX.time(n * 60))); R(1, 9).forEach(n => [15, 30, 45].forEach(s => add(VX.time(n * 60 + s)))); add('une heure'); R(2, 6).forEach(n => add(`${n} heures`));
R(1, 30).forEach(n => add(`${n} répétitions`)); ['kilos', 'mètres', 'kilomètres', 'secondes', 'minutes', 'répétitions'].forEach(add);
['3 5','4 6','5 8','6 8','6 10','8 10','8 12','10 12','10 15','12 15','12 20','15 20','15 25','20 30'].forEach(x => add(`${x.replace(' ', ' à ')} répétitions`)); ['ton exercice', 'exercice'].forEach(add);
EXOS.forEach(e => add(e.name)); Object.values(CLAIR).forEach(add);
const steps = l => l.forEach(x => { add(x.n); if (x.u === 'd') add(VX.step(x).slice(x.n.length + 2).split(', ')[0]); if (x.u === 'r') { add(`${x.v} ${x.w || 'répétitions'}`); add(x.w); } if (x.g) VX.words(x.g).split(/[,;(). ]*[,;()][ ]*/).forEach(add); });
for (const s of SPORTS) { SQ.libOf(s).forEach(g => steps(g.st)); SQ.typesOf(s).forEach(t => steps(SQ.flat({ b: SQ.build(t.b) }))); }
PRG.PROGS.filter(p => p.run).forEach(p => p.run.forEach(w => w.forEach(x => steps(SQ.flat({ b: SQ.build(x) })))));
if (process.argv[2]) writeFileSync(process.argv[2] + ".cles", [...out.keys()].join("\n") + "\n");
(process.argv[2] ? t => writeFileSync(process.argv[2], t) : t => process.stdout.write(t))([...out.values()].join("\n") + "\n");
