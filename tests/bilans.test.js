import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as B from '../js/bilans.js';
import * as P from '../js/partage.js';
import { addDays } from '../js/logic.js';
import { EXOS, TEMPLATES } from '../js/exos.js';
import { SPORTS } from '../js/sports.js';
import { build, typesOf } from '../js/seances.js';
import { isBackup, S } from '../js/store.js';
const run = SPORTS.find(s => s.id === 'running'), T = '2026-12-29', act = (date, o = {}, sp = 'running') => { const e = { id: 'a', date, min: 50, feel: 3, ...o }; return { sp, date, min: e.min, o: +new Date(date), e }; };

test('bornes des semaines, mois et années', () => {
  assert.deepEqual(B.bounds('month', '2026-12'), { key: '2026-12', from: '2026-12-01', to: '2027-01-01', prev: '2026-11', next: '2027-01' });
  assert.equal(B.bounds('month', '2027-01').prev, '2026-12'); assert.equal(B.bounds('week', '2026-12-29').from, '2026-12-28'); assert.equal(B.bounds('year', '2026').to, '2027-01-01'); assert.equal(B.keyOf('month', T), '2026-12');
});
test('bilan et comparaison à la même date', () => {
  const as = [act('2026-12-02', { km: 10 }), act('2026-12-29'), act('2026-12-29', {}, 'volley'), act('2026-11-10'), act('2026-11-30')], r = B.recap(as, '2026-12-01', '2027-01-01');
  assert.deepEqual([r.n, r.min, r.days, r.by[0].sp, r.by[0].km], [3, 150, 2, 'running', 10]);
  const b = B.before(as, 'month', '2026-12', T); assert.equal(b.n, 1); assert.equal(b.part, true); // le 30 novembre tombe après la même date
  assert.equal(B.before(as, 'month', '2026-12', '2027-01-05').n, 2);
});
test('semaines d’affilée', () => {
  assert.deepEqual(B.weekRuns(['2026-12-21', '2026-12-15', '2026-12-08', '2026-11-02', T], T), { cur: 4, best: 4 });
  assert.deepEqual(B.weekRuns(['2026-12-21', '2026-12-15'], T), { cur: 2, best: 2 }); assert.deepEqual(B.weekRuns(['2026-12-01', '2026-11-24'], T), { cur: 0, best: 2 }); assert.deepEqual(B.weekRuns([], T), { cur: 0, best: 0 });
});
test('objectifs réguliers', () => {
  const as = ['2026-12-28', '2026-12-21', '2026-12-22', '2026-12-14', '2026-12-15'].map(d => act(d, { km: 10 })), o = { sp: 'running', m: 'km', per: 'week', v: 20 };
  let p = B.progress(as, o, T); assert.deepEqual([p.cur, p.ok, p.run, p.pct, p.left], [10, false, 2, .5, 6]);
  p = B.progress([...as, act(T, { km: 10 })], o, T); assert.deepEqual([p.ok, p.run], [true, 3]);
  assert.equal(B.progress(as, { ...o, sp: 'velo' }, T).cur, 0); assert.equal(B.progress(as, { sp: '', m: 'n', per: 'month', v: 4 }, T).cur, 5);
});
test('records d’un sport', () => {
  const es = [[5, 30], [8, 50], [5.1, 29], [10, 55], [10.2, 54]].map(([km, min], i) => ({ id: 'e' + i, date: addDays('2026-12-01', i), km, min }));
  const b = Object.fromEntries(B.bests(es, run).map(x => [x.k, x])); assert.equal(b.km.v, 10.2); assert.equal(b.t5.e.id, 'e2'); assert.equal(Math.round(b.t10.v), 3176); assert.equal(b['t21.0975'], undefined);
  assert.deepEqual(B.beaten(es, es[4], run).map(x => x.k), ['km', 't10']); assert.deepEqual(B.beaten(es, es[1], run), []);
  const esc = SPORTS.find(s => s.id === 'escalade'); assert.equal(B.bests([{ gr: '6A', min: 60 }, { gr: '6C+', min: 50 }, { gr: '5c', min: 9 }], esc).find(x => x.k === 'bloc').e.gr, '6C+');
});
test('signal de fatigue', () => {
  const base = []; for (let i = 7; i < 35; i += 2) base.push(act(addDays(T, -i), { feel: 2 }));
  assert.equal(B.fatigue([], T), null); const wk = (n, o) => Array.from({ length: n }, (_, i) => act(addDays(T, -i * 2), o));
  assert.equal(B.fatigue([...base, ...wk(4, { feel: 2 })], T), null); assert.equal(B.fatigue([...base, ...wk(3, { feel: 4, min: 25 })], T).k, 'dur'); assert.equal(B.fatigue([...base, ...wk(4, { feel: 2, min: 120 })], T).k, 'charge');
  assert.deepEqual(B.fatigue(Array.from({ length: 9 }, (_, i) => act(addDays(T, -i), { feel: 0 })), T), { k: 'jours', n: 9 });
});
test('liens : chaque type de séance et chaque modèle fait l’aller-retour', () => {
  for (const s of SPORTS) for (const t of typesOf(s)) { const q = { id: 'x', sp: s.id, name: t.name, ty: t.id, b: build(t.b) }, r = P.unpack(P.packSeq(q, s)); assert.deepEqual(r?.q.b, q.b, s.id + t.id); assert.equal(r.q.name, t.name); }
  const ex = i => EXOS.find(e => e.id === i); for (const t of TEMPLATES) { const r = P.unpack(P.packTpl(t, ex)); assert.equal(r?.t.items.length, t.items.length, t.id); assert.deepEqual(r.t.circ, t.circ && { ...r.t.circ }); }
});
test('liens abîmés ou hostiles refusés', () => {
  const mk = o => Buffer.from(JSON.stringify(o)).toString('base64url'), st = { n: 'a', u: 't', v: 60, z: 1 };
  for (const c of ['', 'abc', 'abcdefghijklmnop', mk({ v: 2, k: 's' }), mk({ v: 1, k: 's', sp: '<img>', n: 'a', b: [{ r: 1, st: [st] }] }), mk({ v: 1, k: 's', sp: 'velo', n: 'a', b: [{ r: 1e9, st: [st] }] }), mk({ v: 1, k: 'g', n: 'a', i: [{ ex: 'inconnu', sets: 3, lo: 8, hi: 8, rest: 60 }] }), mk({ v: 1, k: 'g', n: 'a', i: [{ ex: '__proto__', sets: 3, lo: 8, hi: 8, rest: 60 }] }), mk({ v: 1, k: 's', sp: 'velo', n: 'a', b: [{ r: 1, st: [{ ...st, z: '0" onx' }] }] })]) assert.equal(P.unpack(c), null, c);
  assert.equal(P.codeIn('Regarde https://a.b/#ajout-abc_-1 super'), 'abc_-1'); assert.equal(P.codeIn('La séance : https://a.b/#ajout-abc_-1 Le défi : https://a.b/#defi-xyz_2'), 'xyz_2');
});
test('sauvegarde : photos et objectifs vérifiés', () => {
  const o = JSON.parse(JSON.stringify(S)); assert.ok(isBackup(o)); assert.ok(isBackup({ ...o, obj: [{ id: 'a', sp: '', m: 'km', per: 'year', v: 5 }] })); assert.ok(!isBackup({ ...o, obj: [{ id: 'a', sp: '"', m: 'km', per: 'year', v: 5 }] }));
  const e = { id: 'e', date: T, kind: 'entr', min: 5, feel: 1 }; assert.ok(isBackup({ ...o, events: [{ ...e, ph: ['abc1'] }] })); assert.ok(!isBackup({ ...o, events: [{ ...e, ph: ['"><img'] }] }));
});

test('même date l’an passé : pas de décalage avec une année bissextile', () => {
  const n = (dates, y, k) => B.before(dates.map(d => act(d)), 'year', y, k).n;
  assert.equal(n(['2027-03-01', '2027-03-02'], '2028', '2028-03-01'), 1); assert.equal(n(['2027-02-28', '2027-03-01'], '2028', '2028-02-29'), 1);
  assert.equal(n(['2028-02-29', '2028-03-01', '2028-03-02'], '2029', '2029-03-01'), 2); assert.equal(n(['2026-12-31'], '2027', '2027-12-31'), 1);
});
test('un semi noté 21,1 km garde son temps à la seconde, sans être ramené à 21,0975 km', () => {
  const run = SPORTS.find(s => s.id === 'running'), t = km => B.bests([{ km, min: 107.53 }], run).find(x => x.k === 't21.0975').v;
  assert.equal(Math.round(t(21.1)), 6452); assert.ok(t(21.5) < 6340);
});
