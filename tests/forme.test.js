import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../js/forme.js';
import { addDays } from '../js/logic.js';
import { S, isBackup } from '../js/store.js';
const T = '2026-12-29', act = (n, o = {}, sp = 'running') => { const e = { id: 'a', min: 50, feel: 3, ...o }; return { sp, date: addDays(T, -n), min: e.min, e }; };
const every = (from, to, step, o) => { const l = []; for (let n = from; n >= to; n -= step) l.push(act(n, o)); return l; };

test('forme : rien sans quatre semaines ni assez d’activités', () => {
  assert.equal(F.shape([], T), null); assert.equal(F.shape(every(20, 0, 2), T), null); assert.equal(F.shape([act(100), act(3)], T), null);
  assert.deepEqual(F.missing(every(20, 0, 2), T), { n: 11, days: 21 });
});
test('forme : un rythme régulier donne un équilibre, égal à la charge de la semaine', () => {
  const s = F.shape(every(120, 0, 1), T); // 50 min × 6, tous les jours : 2100 par semaine
  assert.ok(Math.abs(s.form - 2100) < 1 && Math.abs(s.fat - 2100) < 1); assert.equal(s.st, 'stable'); assert.ok(Math.abs(s.up) < .01); assert.equal(s.pts.length, 90);
});
test('forme : surcharge, repos, et une séance par semaine ne passe pas pour une surcharge', () => {
  assert.equal(F.shape([...every(90, 7, 2), ...every(6, 0, 1, { min: 90, feel: 5 })], T).st, 'charge');
  assert.equal(F.shape(every(90, 8, 2), T).st, 'repos');
  assert.notEqual(F.shape(every(91, 0, 7), T).st, 'charge');
});
test('forme : la journée en cours ne compte que si une activité est notée, le futur jamais', () => {
  const l = every(60, 1, 1); assert.equal(F.shape(l, T).pts.at(-1).d, addDays(T, -1)); assert.equal(F.shape([...l, act(0)], T).pts.at(-1).d, T);
  assert.deepEqual(F.shape([...l, act(-3)], T), F.shape(l, T));
});
test('équilibre : ressenti, cardio, séances sans information', () => {
  assert.equal(F.balance([act(1), act(2), act(3)], T, 190), null);
  const l = [act(1, { feel: 1 }), act(2, { feel: 2 }), act(3), act(4, { feel: 5 }), act(5, { feel: 0 }), act(40, { feel: 5 })], b = F.balance(l, T, 190);
  assert.deepEqual([b.min, b.n, b.skip, b.pct], [[100, 50, 50], 4, 1, [50, 25, 25]]);
  const h = F.balance([...l.slice(0, 3), act(4, { feel: 5, hr: { a: 120, x: 130, b: [120, 600, 600] } })], T, 200); assert.deepEqual([h.min, h.hr], [[150, 50, 0], 1]); // le cardio passe avant le ressenti
  assert.equal(F.balance(every(20, 1, 3), T, 190).pct.reduce((a, c) => a + c), 100);
});
test('temps en course : Riegel, limites et marathon', () => {
  assert.equal(F.races([], T), null); assert.equal(F.races([act(2, { km: 10 }, 'velo')], T), null); assert.equal(F.races([act(100, { km: 10 })], T), null);
  assert.equal(F.races([act(2, { km: 20, min: 40 })], T), null); // allure impossible : erreur de saisie
  const r = F.races([act(2, { km: 10, min: 50 }), act(4, { km: 5, min: 30 })], T), [a, b, c, d] = r.list;
  assert.equal(b.t, 50); assert.ok(Math.abs(a.t - 50 * .5 ** 1.07) < .1); assert.equal(c.t, Math.round(50 * 2.10975 ** 1.07)); assert.equal(d.t, Math.round(50 * 4.2195 ** 1.07 + 10)); assert.equal(r.hard, false);
  const s = F.races([act(2, { km: 5, min: 25, feel: 5 })], T); assert.ok(s.list[2].from); assert.equal(s.list[3].from, null); assert.equal(s.list[3].need, 10); assert.equal(s.hard, true);
});
test('conseil du jour', () => {
  const m = (s, c, f) => [{ d: T, s, c, f }], k = (...a) => F.ready(...a)?.k;
  assert.equal(F.ready([], T), null); assert.equal(F.ready([{ d: T, s: 3 }], T), null);
  assert.equal(k(m(3, 3, 3), T), 'fort'); assert.equal(k(m(3, 3, 3), T, 'charge'), 'normal'); assert.equal(k(m(2, 2, 2), T), 'normal'); assert.equal(k(m(2, 2, 2), T, 'stable', { k: 'jours' }), 'doux'); assert.equal(k(m(1, 3, 1), T), 'doux');
  assert.equal(F.ready([0, 1, 2].map(i => ({ d: addDays(T, -i), s: 2, c: 2, f: 1 })), T).long, true);
  const l = []; F.answer(l, T, 's', 2); F.answer(l, T, 's', 3); assert.deepEqual(l, [{ d: T, s: 3 }]);
});
test('sauvegarde : les anciennes restent valides, les réponses abîmées sont refusées', () => {
  const o = structuredClone(S); assert.ok(isBackup({ ...o, mat: undefined })); assert.ok(isBackup({ ...o, mat: [{ d: T, s: 3 }] })); assert.ok(!isBackup({ ...o, mat: [{ d: T, s: 9 }] })); assert.ok(!isBackup({ ...o, mat: 'x' }));
});

test('réponse en un mot : elle suffit, et une réponse détaillée passe devant', () => {
  const k = (m, ...a) => F.ready([{ d: T, ...m }], T, ...a)?.k;
  assert.deepEqual([1, 2, 3].map(g => k({ g })), ['doux', 'normal', 'fort']); assert.equal(k({ g: 3 }, 'charge'), 'normal'); assert.equal(k({ g: 2 }, 'charge'), 'doux');
  assert.equal(k({ g: 3, s: 1, c: 1 }), 'doux'); assert.ok(F.okMat({ d: T, g: 2 })); assert.ok(!F.okMat({ d: T, g: 4 }));
  assert.equal(F.ready([0, 1, 2].map(i => ({ d: addDays(T, -i), g: 1 })), T).long, true);
});
