import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as GN from '../js/gene.js';
import { EXOS, TEMPLATES } from '../js/exos.js';
const exo = id => EXOS.find(e => e.id === id) || { id, group: '', equip: [], gone: true }, g = (z, n = 1, o = {}) => ({ id: 'a', z, n, d: '2026-12-01', ...o });

test('gêne : chaque exercice a sa ligne, une seule fois, sans identifiant inconnu', () => {
  const ids = new Set(EXOS.map(e => e.id)), src = readFileSync(new URL('../js/gene.js', import.meta.url), 'utf8').match(/const RAW = `([^`]+)`/)[1].trim().split('\n');
  const l = src.flatMap(x => x.split(' ').slice(1));
  assert.deepEqual([...ids].filter(x => !l.includes(x)), []); assert.deepEqual(l.filter(x => !ids.has(x)), []); assert.deepEqual(l.filter((x, n) => l.indexOf(x) !== n), []);
  src.forEach(x => { const z = x.split(' ')[0]; assert.match(z, /^([ceuptbhqigmk][12])+$/); assert.equal(new Set(z.match(/[a-z]/g)).size, z.length / 2, x); });
});
test('gêne : repères évidents', () => {
  const hit = (id, z, n = 1) => GN.hits(exo(id), [g(z, n)]).length > 0;
  for (const [id, z] of [['back-squat', 'g'], ['souleve-de-terre', 'b'], ['developpe-militaire-barre', 'e'], ['dips', 'e'], ['curl-barre', 'u'], ['pompes', 'p'], ['box-jump', 'k'], ['sprint-20-metres', 'i'], ['mollets-debout', 'm'], ['leg-extension', 'q']]) assert.ok(hit(id, z), id);
  for (const [id, z] of [['curl-halteres', 'g'], ['leg-curl-allonge', 'e'], ['developpe-couche-barre', 'k'], ['hip-thrust-barre', 'e']]) assert.ok(!hit(id, z, 2), id);
  assert.ok(!hit('rowing-machine', 'e', 1)); assert.ok(hit('rowing-machine', 'e', 2));
});
test('gêne : un remplaçant ne sollicite jamais la zone, respecte le matériel, et la séance d’origine ne bouge pas', () => {
  for (const z of Object.keys(GN.ZONES)) for (const n of [1, 2]) for (const t of TEMPLATES) {
    const l = [g(z, n)], was = JSON.stringify(t.items), gear = e => !e.equip.includes('machine'), pl = GN.plan(t.items, l, exo, EXOS, { gear });
    pl.forEach(p => p.opts.forEach(x => { assert.ok(!GN.hits(x, l).length); assert.ok(gear(x)); }));
    const out = GN.apply(t.items, pl, exo, () => ({ lo: 20, hi: 40 })); assert.ok(out.every(i => !GN.hits(exo(i.ex), l).length), `${t.id} ${z}${n}`);
    assert.equal(new Set(out.map(i => i.ex)).size, out.length, `${t.id} ${z}${n} : doublon`); assert.equal(JSON.stringify(t.items), was); if (out.length) assert.ok(!out.at(-1).ss);
  }
});
test('gêne : choix gardé, exercice passé, superset refermé', () => {
  const it = [{ ex: 'back-squat', sets: 3, lo: 5, hi: 8, rest: 90, ss: true }, { ex: 'leg-extension', sets: 3, lo: 8, hi: 12, rest: 60, ss: false }, { ex: 'curl-halteres', sets: 3, lo: 8, hi: 12, rest: 60, ss: false }], l = [g('g', 1, { c: { 'back-squat': '=', 'leg-extension': '-' } })];
  const p = GN.plan(it, l, exo, EXOS); assert.deepEqual(p.map(x => x.to), ['=', '-']);
  const out = GN.apply(it, p, exo, () => ({})); assert.deepEqual(out.map(i => [i.ex, i.ss]), [['back-squat', false], ['curl-halteres', false]]);
  const tri = [{ ex: 'a', ss: true }, { ex: 'b', ss: true }, { ex: 'c', ss: false }]; assert.deepEqual(GN.apply(tri, [{ n: 1, to: '-' }, { n: 2, to: '-' }], exo, () => ({})), [{ ex: 'a', ss: false }]);
});
test('gêne : validation et relance', () => {
  assert.ok(GN.okGene(g('e', 2, { ok: '2026-12-08', c: { dips: '=', pompes: '-', a: 'b' } }))); for (const x of [null, g('z'), g('e', 3), g('e', 1, { d: 'x' }), g('e', 1, { c: { dips: '<b>' } }), g('constructor')]) assert.ok(!GN.okGene(x));
  assert.ok(!GN.due([g('e')], '2026-12-07')); assert.ok(GN.due([g('e')], '2026-12-08')); assert.ok(!GN.due([g('e', 1, { ok: '2026-12-08' })], '2026-12-14')); assert.ok(GN.long(g('e'), '2026-12-15'));
});
test('gêne : absente de tout ce qui se partage', () => {
  for (const f of ['partage', 'images', 'montre', 'defis', 'traces', 'bilans']) assert.doesNotMatch(readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8'), /gene\b(?!s3d)|gêne/i, f);
});
