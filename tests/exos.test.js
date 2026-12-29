import test from 'node:test';
import assert from 'node:assert/strict';
import { TESTS, EXOS, SKILLS, TEMPLATES, EQUIP } from '../js/exos.js';
import { EN } from '../js/en.js';
import { readFileSync } from 'node:fs';
import { DEMO } from '../js/gestes-demo.js';
import { GESTES } from '../js/gestes3d.js';
const ids = new Set(EXOS.map(e => e.id));
test('identifiants uniques et champs complets', () => {
  assert.equal(ids.size, EXOS.length);
  for (const e of EXOS) {
    assert.ok(e.name && e.group && e.cue, e.id); assert.ok(e.en, 'nom anglais : ' + e.id);
    assert.ok(['kg', 'pc', 'rep', 'sec', 'secl', 'cm', 'cht'].includes(e.type), e.id + ' ' + e.type);
    for (const q of e.equip) assert.ok(EQUIP[q], e.id + ' ' + q);
  }
});
test('séances et figures pointent vers des exercices existants', () => {
  for (const s of SKILLS) for (const [x] of s.steps) assert.ok(ids.has(x), x);
  for (const q of TESTS) if (q.ex) assert.ok(ids.has(q.ex), q.ex);
  for (const t of TEMPLATES) for (const i of t.items) assert.ok(ids.has(i.ex), i.ex);
});
test('chaque nom anglais correspond à un exercice', () => { for (const k in EN) assert.ok(ids.has(k), k); });

test('chaque démonstration 3D correspond à un exercice ou à un geste de sport et existe dans le moteur', () => {
  const m = readFileSync(new URL('../demo3d/moteur.js', import.meta.url), 'utf8');
  const sport = new Set(Object.values(DEMO));
  for (const k of GESTES) { assert.ok(ids.has(k) || sport.has(k), k); assert.ok(m.includes(`"${k}"`), 'geste absent : ' + k); }
});
