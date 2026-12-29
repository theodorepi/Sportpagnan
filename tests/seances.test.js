import test from 'node:test';
import assert from 'node:assert/strict';
import { SPORTS, FAMS, sportOf, like } from '../js/sports.js';
import { SPIC } from '../js/icons.js';
import * as Q from '../js/seances.js';

const run = SPORTS.find(s => s.id === 'running'), esc = SPORTS.find(s => s.id === 'escalade'), nat = SPORTS.find(s => s.id === 'natation');
const mk = (s, id) => ({ id: 'q1', sp: s.id, name: 'x', ty: id, b: Q.build(Q.typeOf(s, id).b) });

test('chaque sport a une icône, une famille et des types valables', () => {
  for (const s of SPORTS) {
    assert.ok(SPIC[s.id], s.id); assert.ok(FAMS[s.f], s.id);
    const ts = Q.typesOf(s); assert.ok(ts.length >= 3, s.id); assert.equal(new Set(ts.map(t => t.id)).size, ts.length, s.id);
    for (const t of ts) { const q = { id: 'a', sp: s.id, name: t.name, b: Q.build(t.b) }, r = Q.total(q, s); assert.ok(Q.okSeq(q), s.id + t.id); assert.ok(r.min >= 10 && r.min <= 420, `${s.id} ${t.id} ${r.min}`); Q.flat(q).forEach(x => assert.ok(!/NaN|undefined/.test(Q.qty(x)))); }
  }
});
test('un sport ajouté à la main a aussi des types', () => { for (const k of ['club', 'dist', 'temps']) assert.ok(Q.typesOf({ id: 'xyz', k }).length); });
test('durée et distance d’une séance', () => {
  const q = { sp: 'running', b: [{ r: 3, st: [{ n: 'a', u: 'd', v: 1000, z: 2 }, { n: 'r', u: 't', v: 60, z: 0 }] }] }; const t = Q.total(q, run, 6);
  assert.ok(t.est && t.km > 3 && t.km < 3.6); assert.ok(t.min >= 19 && t.min <= 21);
  assert.deepEqual(Q.total({ sp: 'natation', b: [{ r: 4, st: [{ n: 'a', u: 'd', v: 50, z: 2 }, { n: 'Repos', u: 't', v: 20, z: 0 }] }] }, nat).km, .2);
});
test('les quantités se lisent bien', () => { assert.equal(Q.qty({ u: 't', v: 90 }), '1:30'); assert.equal(Q.qty({ u: 'd', v: 400 }), '400 m'); assert.equal(Q.qty({ u: 'r', v: 1, w: 'blocs' }), '1 bloc'); assert.equal(Q.qty({ u: 'r', v: 3, w: 'blocs' }), '3 blocs'); });
test('séance guidée : le temps qui passe, la pause et le téléphone endormi', () => {
  const q = { id: 'q', sp: 'running', name: 'x', b: [{ r: 2, st: [{ n: 'Vite', u: 't', v: 30, z: 4 }, { n: 'Trot', u: 't', v: 30, z: 0 }] }, { r: 1, st: [{ n: '400', u: 'd', v: 400, z: 3 }] }] }, v = Q.begin(q, 0);
  assert.equal(Q.sync(v, 29000), false); assert.equal(Q.sync(v, 31000), true); assert.equal(v.n, 1); assert.equal(v.from, 30000);
  Q.pause(v, 40000); assert.equal(Q.sync(v, 900000), false); Q.pause(v, 50000); assert.equal(Q.sync(v, 69000), false); assert.equal(Q.sync(v, 71000), true); assert.equal(v.n, 2);
  Q.sync(v, 500000); assert.equal(v.n, 4); assert.equal(v.from, 130000); assert.equal(v.done, 0); // s'arrête sur l'étape au chrono libre
  Q.next(v, 220000); assert.equal(v.done, 220000);
  const r = Q.result(v, run, 6, 1e9); assert.equal(r.min, 3.5); assert.deepEqual(r.laps, [{ t: '400 m, 400', s: 90 }]); assert.ok(r.est && r.km > .7 && r.km < .85);
});
test('escalade : réussis, ratés et meilleure cotation', () => {
  const v = Q.begin(mk(esc, 'bloc'), 0); Q.sync(v, 15 * 60000); assert.ok(Q.counts(esc, Q.flat(v)[v.n])); v.ok = 5; v.ko = 1; Q.next(v, 16 * 60000); v.ok = 2; v.ko = 3; Q.endAt(v, 18 * 60000);
  const r = Q.result(v, esc, 0, 1e9); assert.equal(r.nb, 7); assert.equal(r.gr, '6A'); assert.equal(r.min, 18); assert.equal(r.laps.length, 2); assert.equal(r.km, 0);
  assert.equal(Q.best(['5+', '6A+', '6A']), '6A+'); assert.equal(Q.best(['6b', '7a', '6c+']), '7a'); assert.equal(Q.gradeRank('Rouge'), -1);
});
test('revenir à l’étape précédente efface son relevé', () => { const v = Q.begin(mk(run, 'vma'), 0); Q.next(v, 5000); Q.next(v, 90000); assert.equal(v.laps.length, 2); Q.prev(v, 91000); assert.equal(v.n, 1); assert.equal(v.laps.length, 1); });
test('trail, VTT et home-trainer ne sont reconnus que si on suit ces sports', () => { assert.equal(sportOf('Trail Run'), 'running'); like(['trail', 'ht']); assert.equal(sportOf('Trail Run'), 'trail'); assert.equal(sportOf('Virtual Ride'), 'ht'); assert.equal(sportOf('Mountain Bike Ride'), 'velo'); like([]); });

test('ateliers : chaque sport a les siens, lisibles et sans doublon', async () => {
  const { SPORTS } = await import('../js/sports.js'), Q = await import('../js/seances.js'), A = await import('../js/ateliers.js');
  for (const s of SPORTS) {
    assert.ok(A.LIB[s.id], s.id); const l = Q.libOf(s).flatMap(g => g.st), names = l.map(x => x.n + x.v + x.u);
    assert.ok(l.length > 9, s.id); assert.equal(new Set(names).size, names.length, s.id + ' ' + names.filter((n, i) => names.indexOf(n) !== i)); assert.ok(Q.okSeq({ id: 'a', sp: s.id, name: 'a', b: [{ r: 1, st: l }] }), s.id);
    l.forEach(x => { const q = A.quick(s, x); assert.ok(q.length === 5 && q.every(v => v > 0), s.id + x.n); });
    const ty = Q.typesOf(s).map(t => t.id); Object.keys(A.LIB[s.id]).flatMap(k => (k.split('#')[1] || '').split(',')).filter(Boolean).forEach(t => assert.ok(ty.includes(t) || /^(cardio|compet|phys|depl|sable)$/.test(t), s.id + ' ' + t));
    const two = Q.typeOf(s, ty.slice(0, 2).join('+')); assert.ok(Q.okSeq({ id: 'a', sp: s.id, name: two.name, ty: two.id, b: Q.build(two.b) }), s.id);
  }
});
test('plusieurs types dans une séance', async () => {
  const { SPORTS } = await import('../js/sports.js'), Q = await import('../js/seances.js'), e = SPORTS.find(s => s.id === 'escalade');
  assert.equal(Q.toggleTy(e, 'bloc', 'voie'), 'bloc+voie'); assert.equal(Q.toggleTy(e, 'bloc+voie', 'bloc'), 'voie'); assert.equal(Q.typeOf(e, 'bloc+voie').name, 'Bloc et voie'); assert.equal(Q.typeOf(e, 'bloc'), Q.typesOf(e)[0]);
  const b = Q.typeOf(e, 'bloc+voie').b; assert.match(b[0], /Échauffement/); assert.match(b.at(-1), /Retour/); assert.equal(b.filter(x => /Échauffement/.test(x)).length, 1);
  assert.ok(Q.detOf(e, '', 'bloc+voie').opts.includes('6A') && Q.detOf(e, '', 'bloc+voie').opts.includes('6a')); assert.equal(Q.detOf(e, '', 'poutre'), null);
});
