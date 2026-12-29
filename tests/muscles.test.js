import test from 'node:test';
import assert from 'node:assert/strict';
import { EXOS } from '../js/exos.js';
import { SPORTS } from '../js/sports.js';
import { IDS, bilan, charge, exosPour, musclesOf, niveau, sportMuscles } from '../js/muscles.js';
import { TABLE } from '../js/muscles-liste.js';
import { table } from '../tools/muscles.mjs';
import { addDays } from '../js/logic.js';

const exo = id => EXOS.find(e => e.id === id), J = '2026-12-29';
const gym = (date, ...items) => ({ sp: 'muscu', date, min: 60, l: { items: items.map(([ex, n, k = 0]) => ({ ex, sets: [...Array(k).fill({ a: 20, b: 5, k: 1 }), ...Array(n).fill({ a: 60, b: 8 })] })) } });

test('chaque exercice et chaque sport a ses muscles', () => {
  for (const e of EXOS) { const m = musclesOf(e); assert.ok(!m.zone && m.fort.length + m.aide.length, e.id); assert.ok(!m.fort.some(x => m.aide.includes(x)), e.id); }
  for (const s of SPORTS) { const m = sportMuscles(s.id); assert.ok(m, s.id); for (const [k, v] of Object.entries(m)) assert.ok(IDS.includes(k) && v > 0, `${s.id} ${k}`); }
});
test('la table suit les démonstrations 3D (sinon : node tools/muscles.mjs)', async () => assert.equal(TABLE, await table()));
test('un exercice créé prend les muscles de sa zone', () => { for (const g of new Set(EXOS.filter(e => e.cat !== 'mob').map(e => e.group))) assert.ok(musclesOf({ id: 'perso', group: g }).fort.length, g); assert.deepEqual(musclesOf({ id: 'x', group: 'Autre' }).fort, []); });
test('séries : 1 pour le muscle principal, 0,5 pour ceux qui aident, sans échauffement ni étirement', () => {
  const { par } = charge([gym(J, ['developpe-couche-barre', 4, 2], ['pigeon', 3])], addDays(J, -6), addDays(J, 1), exo);
  assert.equal(par.pectoraux.s, 4); assert.equal(par.triceps.s, 2); assert.equal(par.fessiers, undefined);
});
test('sports : estimés à part, plafonnés à deux heures, sport inconnu signalé', () => {
  const { par, inconnus } = charge([{ sp: 'rando', date: J, min: 300 }, { sp: 'perso', date: J, min: 60 }], J, addDays(J, 1), exo);
  assert.deepEqual(par.quadriceps, { s: 0, e: 4 }); assert.deepEqual(inconnus, ['perso']);
});
test('négligés : seulement avec deux semaines d’historique, et jamais un muscle bien travaillé cette semaine', () => {
  assert.deepEqual(bilan([gym(J, ['developpe-couche-barre', 4])], J, exo).neg, []);
  const push = [0, 7, 14, 21].map(d => gym(addDays(J, -d), ['developpe-couche-barre', 12]));
  const b = bilan(push, J, exo); assert.equal(b.neg.length, 3); assert.ok(!b.neg.some(m => ['pectoraux', 'triceps'].includes(m.id)));
  assert.ok(!bilan([...push, gym(J, ['back-squat', 6])], J, exo).neg.some(m => m.id === 'quadriceps'));
  assert.deepEqual(bilan([], J, exo).neg, []);
  assert.deepEqual(bilan([gym(addDays(J, -60), ['back-squat', 6])], J, exo).neg, []);
});
test('niveaux et idées d’exercices', () => {
  assert.deepEqual([0, 4.5, 5, 10].map(niveau), [0, 1, 2, 3]);
  const l = exosPour('ischios', EXOS, ['lombaires']); assert.equal(l[0].id, 'leg-curl-allonge'); assert.ok(l.every(e => !musclesOf(e).aide.includes('lombaires')));
});
