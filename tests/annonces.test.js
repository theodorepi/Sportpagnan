import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { parts, keyOf } from '../js/annonces.js'; import { EXOS } from '../js/exos.js'; import * as VX from '../js/voix.js'; import * as SQ from '../js/seances.js'; import { SPORTS } from '../js/sports.js'; import { CLAIR } from '../js/echauffement.js';
const J = JSON.parse(readFileSync(new URL('../voix/annonces.json', import.meta.url))), K = new Set(J.map(x => x[0])), has = k => K.has(k), say = t => parts(t, has).map(p => p.k);
test('annonces : chaque morceau commence par un en-tête mp3, à la place donnée par la liste', () => {
  const b = readFileSync(new URL('../voix/annonces.bin', import.meta.url)); let o = 0; assert.equal(K.size, J.length);
  for (const [k, n] of J) { assert.ok(b.toString('latin1', o, o + 3) === 'ID3' || (b[o] === 255 && b[o + 1] >= 224), k); o += n; } assert.equal(o, b.length);
});
test('annonces : tous les exercices sont enregistrés', () => assert.deepEqual(EXOS.filter(e => !has(keyOf(e.name))).map(e => e.name), []));
test('annonces : les gestes de l’échauffement sont enregistrés sous le nom affiché', () => assert.deepEqual(Object.values(CLAIR).filter(n => !has(keyOf(n))), []));
test('annonces : toutes les étapes des séances types se lisent en entier', () => {
  const bad = new Set(); for (const s of SPORTS) for (const t of SQ.typesOf(s)) for (const x of SQ.flat({ b: SQ.build(t.b) })) { const l = say(`${VX.step(x)}.`); if (l.includes('ton exercice') || l.join(' ') !== keyOf(VX.step(x))) bad.add(VX.step(x)); } assert.deepEqual([...bad], []);
});
test('annonces : nombres, exercice créé par l’utilisateur', () => {
  assert.deepEqual(say('Développé couché barre, 6 à 8 répétitions, 82,5 kilos.'), ['développé couché barre', '6 à 8 répétitions', '82', 'virgule', '5', 'kilos']);
  assert.deepEqual(say('C’est reparti. Mon truc à moi, 8 répétitions, 437 kilos.'), ['c est reparti', 'ton exercice', '8 répétitions', '400', '37', 'kilos']);
  assert.deepEqual(say('Enchaîne avec Zigouigoui sur ballon, 1 minute.'), ['enchaîne avec', 'ton exercice', 'une minute']);
});
