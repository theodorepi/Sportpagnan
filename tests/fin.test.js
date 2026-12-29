import test from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../js/fin.js';
test('l’animation ne joue qu’une fois, et reprend où elle en était', () => {
  F.debut('l-a', null, 1000); assert.equal(F.age('l-a', 1500), 500); assert.equal(F.age('l-b', 1500), -1); assert.equal(F.age('l-a', 6000), -1);
  assert.match(F.cadre('l-a', 'x', 1500), /anim.*--t:500/); assert.doesNotMatch(F.cadre('l-a', 'x', 9000), /anim|--t/);
});
test('un record part de l’ancienne valeur et finit exactement sur la nouvelle', () => {
  const r = { de: 60, a: 61.25 }; assert.equal(F.valeur(r, 0, 0), 60); assert.equal(F.valeur(r, 0, 4000), 61.25); assert.equal(F.valeur(r, 3, 4000), 61.25); const v = F.valeur(r, 0, 1100); assert.ok(v > 60 && v < 61.25);
});
test('dessin : une barre par série, en bleu les records, en creux ce qui n’est pas fait', () => {
  const n = (h, re) => (h.match(re) || []).length, h = F.dessin({ sets: [['', [[1, '5'], [1, '5']]], ['', [[.5, '8']]]] }, new Set([1]));
  assert.equal(n(h, /<i /g), 3); assert.equal(n(h, /class="b"/g), 1);
  const b = { bars: [[60, 1], [30, 4], [60, 1]] }; assert.equal(n(F.dessin(b, undefined, [0, 1]), /class="v"/g), 1); assert.equal(n(F.dessin(b), /class="v"/g), 0);
  assert.equal(n(F.dessin({ balls: [['6a', 2, 1]] }), /class="v"/g), 1); assert.equal(F.dessin({}), '');
});
test('records : quatre au plus, le reste est annoncé', () => {
  const l = Array.from({ length: 6 }, (_, i) => ({ n: 'E' + i, m: 'Max', de: 1, a: 2, f: v => v + ' kg' })), h = F.records(l); assert.match(h, /6 records battus/); assert.match(h, /Et 2 de plus/); assert.match(h, /avant 1 kg/); assert.equal(F.records([]), '');
});
