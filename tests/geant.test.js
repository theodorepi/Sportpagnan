import test from 'node:test';
import assert from 'node:assert/strict';
import { vue, large } from '../js/geant.js';
import { PREP } from '../js/logic.js';

const EX = { dc: { name: 'Développé couché', type: 'kg' }, gn: { name: 'Gainage', type: 'sec' }, tr: { name: 'Tractions', type: 'rep', uni: true } };
const o = { exo: id => EX[id], sport: id => ({ id }) }, T = 1e6;
const it = (ex, sets, x = {}) => ({ ex, lo: 8, hi: 10, rest: 60, sets, ...x }), live = (items, x = {}) => ({ items, cur: 0, restEnd: 0, restDur: 0, hold: 0, ...x });
const voir = v => vue('live', v, T, o), a = m => m.act.map(x => x.a).join();

test('mode géant, muscu : série, repos, exercice puis séance finis', () => {
  const v = live([it('dc', [{ a: 80, b: 8, k: 'w' }, { a: 80, b: 8 }]), it('tr', [{ a: 0, b: 1 }])]);
  let m = voir(v); assert.equal(m.ph, 'Échauffement'); assert.equal(m.num, '8'); assert.equal(m.det, '80 kg'); assert.equal(a(m), 'valid'); assert.ok(m.act[0].tenir);
  v.items[0].sets[0].ok = true; v.restEnd = T + 75000; v.restDur = 90; m = voir(v); assert.equal(m.num, '1:15'); assert.equal(a(m), 'skip'); assert.match(m.suite, /Série 1 sur 1 : 8 répétitions, 80 kg/); assert.ok(m.act[0].tenir);
  v.restEnd = 0; v.items[0].sets[1].ok = true; assert.equal(a(voir(v)), 'next'); v.cur = 1; assert.equal(voir(v).unit, 'répétition par côté');
  v.items[1].sets[0].ok = true; assert.equal(a(voir(v)), 'finish'); v.fin = { circ: { m: 'tab' } }; assert.equal(a(voir(v)), 'finGo');
  assert.equal(voir(live([])), null); assert.equal(voir(null), null);
});
test('mode géant, muscu : séries au temps et enchaînement automatique', () => {
  const v = live([it('gn', [{ a: 0, b: 40 }])]); assert.equal(a(voir(v)), 'autoGo');
  const w = live([...v.items, it('dc', [{ a: 80, b: 8 }])]); assert.equal(a(voir(w)), 'hold');
  w.hold = T + 2500; assert.equal(voir(w).num, '3'); assert.equal(a(voir(w)), 'hold'); w.hold = T - 12000; assert.equal(voir(w).num, '12'); assert.equal(a(voir(w)), 'valid');
  w.auto = 1; assert.equal(voir(w).num, '28'); assert.equal(a(voir(w)), 'autoStop');
});
test('mode géant, muscu : une tenue isométrique se lance puis se valide', () => {
  const v = live([it('dc', [{ a: 80, b: 1 }], { ef: { k: 'iso', s: 5 } }), it('dc', [{ a: 80, b: 1 }])]); assert.equal(a(voir(v)), 'pace');
  v.pace = { n: 0, t: T - 4000, r: 1 }; assert.equal(voir(v).num, '4'); assert.equal(voir(v).ph, 'Tiens'); v.pace = null;
  assert.equal(a(vue('live', v, T, { ...o, isoFait: 'm0.0' })), 'valid');
});
test('mode géant, circuit : départ, effort, repos, pause, fin', () => {
  const v = live([it('tr', []), it('gn', [])], { circ: { m: 'tours', rounds: 2, on: 40, off: 20, pause: 60 }, c0: T, pausedAt: T }); assert.equal(a(voir(v)), 'circGo');
  v.go = true; v.pausedAt = 0; v.c0 = T - (PREP + 5) * 1000; let m = voir(v); assert.equal(m.ph, 'Effort'); assert.equal(m.num, '35'); assert.equal(m.suite, 'Ensuite : Gainage'); assert.equal(a(m), 'circPause');
  v.c0 = T - (PREP + 45) * 1000; m = voir(v); assert.equal(m.ph, 'Repos'); assert.equal(m.nom, 'Gainage'); assert.equal(m.num, '15');
  v.pausedAt = T; assert.equal(voir(v).act[0].t, 'Reprendre'); v.pausedAt = 0; v.c0 = 0; assert.equal(voir(v), null);
});
test('mode géant, séance guidée : durée, distance, essais comptés, fin', () => {
  const v = { sp: 'escalade', b: [{ r: 1, st: [{ n: 'Course', u: 't', v: 90, z: 1 }, { n: 'Vite', u: 'd', v: 1200, z: 3 }, { n: 'Blocs', u: 'r', v: 3, w: 'blocs', z: 3 }] }], n: 0, from: T - 40000, pausedAt: 0, done: 0, ok: 0, ko: 0 }, g = () => vue('guide', v, T, o);
  assert.equal(g().num, '50'); assert.equal(a(g()), 'runPause'); v.n = 1; assert.match(g().num, /^1\s200$/); assert.match(g().unit, /^mètres · 0:40$/); assert.equal(a(g()), 'runNext');
  v.n = 2; v.ok = 1; assert.equal(g().num, '2'); assert.equal(a(g()), 'runOk,runOk'); v.pausedAt = T; assert.equal(a(g()), 'runPause'); v.n = 3; assert.equal(g(), null);
});
test('mode géant : le chiffre prend plus de place quand il est court', () => assert.ok(large('9') === large('45') && large('45') < large('1:30') && large('1:30') < large('1:02:30')));
