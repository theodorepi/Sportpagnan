import test from 'node:test';
import assert from 'node:assert/strict';
import { battu, chemin, escalier, marche, marches, monte, note, ofExo, ofSport, ofTest, phares, simple } from '../js/records.js';
import { demo } from '../js/demo.js';
import { EXOS } from '../js/exos.js';
import { SPORTS } from '../js/sports.js';
import * as BI from '../js/bilans.js';
import * as L from '../js/logic.js';

const T = '2026-12-30', t = d => +L.kdate(d) + 36e6, log = (d, ex, ...sets) => ({ id: d, t: t(d), items: [{ ex, sets: sets.map(([a, b, k]) => ({ a, b, ...(k && { k: 1 }) })) }] });
const E = (type, id = 'x') => ({ id, type, cat: 'muscu', name: 'X' }), sp = id => SPORTS.find(s => s.id === id);

test('une marche par jour où le record tombe, échauffement exclu', () => {
  const l = [log('2026-01-05', 'x', [60, 8], [62.5, 5], [200, 1, 1]), log('2026-02-01', 'x', [62.5, 6]), log('2026-03-01', 'x', [50, 12]), log('2026-12-28', 'x', [70, 5])], [r] = ofExo(l, E('kg'), T);
  assert.deepEqual(r.steps.map(s => [s.v, s.b, s.d]), [[62.5, 5, '2026-01-05'], [62.5, 6, '2026-02-01'], [70, 5, '2026-12-28']]);
  assert.equal(r.n, 4); assert.equal(r.n12, 1); assert.ok(battu(r, T)); assert.deepEqual([chemin(r).d, chemin(r).j], [7.5, 357]);
});
test('un premier essai n’est pas un record battu', () => assert.equal(battu(ofExo([log(T, 'x', [60, 5])], E('kg'), T)[0], T), false));
test('le chrono descend, le lest est à part', () => {
  const [c] = ofExo([log('2026-01-01', 'x', [2, 1]), log('2026-02-01', 'x', [2.1, 1]), log('2026-03-01', 'x', [1.9, 1])], E('cht'), T); assert.deepEqual(c.steps.map(s => s.v), [2, 1.9]); assert.equal(marche(c).v, 1.88);
  const l = ofExo([log('2026-01-01', 'x', [0, 10]), log('2026-02-01', 'x', [5, 8])], E('pc'), T); assert.deepEqual(l.map(r => [r.id, r.steps.at(-1).v]), [['x.x', 10], ['l.x', 5]]);
});
test('dans la démo, chaque record est celui que l’appli donnait déjà', () => {
  const now = t(T), s = demo(now).s || demo(now), by = Object.fromEntries(EXOS.map(e => [e.id, e])), ids = [...new Set(s.logs.flatMap(l => l.items.map(i => i.ex)))]; let n = 0;
  for (const id of ids) { const e = by[id], p = L.peak(e.type, L.historyOf(s.logs, id)), r = ofExo(s.logs, e, T)[0]; assert.equal(!!p, !!r, id); if (!p) continue; n++; const l = r.steps.at(-1), a = ['kg', 'cm', 'cht'].includes(e.type); assert.equal(l.v, a ? p.a : p.b, id); if (e.type === 'kg') { assert.equal(l.b, p.b); assert.equal(r.e1, p.e1); } if (p.lest) assert.equal(ofExo(s.logs, e, T)[1].steps.at(-1).v, p.lest.a); }
  assert.ok(n > 20);
  for (const id of ['running', 'escalade', 'hyrox', 'rando']) { const es = s.events.filter(e => e.sp === id && L.evDone(e)).sort((a, b) => a.date < b.date ? -1 : 1), l = ofSport(es, sp(id), T); for (const b of BI.bests(es, sp(id))) { const r = l.find(x => x.k === b.k); assert.equal(r.steps.at(-1).v, b.v, id + b.k); assert.equal(r.steps.at(-1).ev, b.e.id); } const m = BI.extras(es, sp(id)).mark; if (m) assert.equal(l.find(x => x.k === 'mark').steps.at(-1).txt, m.gr); }
});
test('en grand : ce qui est travaillé et récent, une discipline à la fois', () => {
  const r = (id, disc, n12, d, k = 'ex') => ({ id, ex: id, disc, k, n12, steps: [{ v: 1, d: '2026-01-01' }, { v: 2, d }] });
  const l = [r('vieux', 'muscu', 0, '2026-02-01'), r('neuf', 'muscu', 10, '2026-12-20'), r('aussi', 'muscu', 9, '2026-12-19'), r('course', 'running', 5, '2026-12-01', 't5')];
  assert.deepEqual(phares(l, T).map(x => x.id), ['neuf', 'course', 'aussi']); assert.ok(note(l[1], T) > note(l[0], T)); assert.deepEqual(phares([], T), []);
});
test('la prochaine marche est petite et tient compte de la forme', () => {
  const k = (steps, o) => marche({ u: 'kg', k: 'ex', steps: steps.map(([v, b]) => ({ v, b })), ...o });
  assert.deepEqual(k([[80, 6], [82.5, 6], [85, 6]], { e12: 102 }), { v: 87.5, b: 4 }); assert.deepEqual(k([[85, 6]], { e12: 80 }), { v: 87.5, b: 0 }); assert.deepEqual(k([[20, 8], [22, 8]], { e12: 0 }), { v: 24, b: null }); assert.equal(k([[60, 5], [100, 5]], { e12: 116 }).v, 102.5);
  const m = (u, kk, v, o) => marche({ u, k: kk, steps: [{ v }], ...o })?.v;
  assert.equal(m('s', 't10', 2988), 2970); assert.equal(m('s', 't5', 1500), 1485); assert.equal(m('km', 'km', 9.2, { route: true }), 10); assert.equal(m('km', 'km', 21.12), 22); assert.equal(m('dp', 'dp', 184), 200); assert.equal(m('reps', 'ex', 10), 11); assert.equal(m('t', 'test', 1.87, { low: true, dg: 2 }), 1.85); assert.equal(m('min', 'min', 90), undefined);
  assert.ok(Math.abs(m('allure', 'allure', 299 / 60) - 295 / 60) < 1e-9); assert.equal(m('vit', 'allure', 28.4), 29);
});
test('cotations : la suivante, avec la casse des blocs', () => { for (const [a, b] of [['6C', '6C+'], ['6C+', '7A'], ['6a', '6a+'], ['5b+', '5c'], ['9c+', ''], ['V5', '']]) assert.equal(monte(a), b); });
test('l’escalier monte toujours, même pour un temps qui baisse', () => {
  const p = escalier({ low: true, steps: [{ v: 60, d: '2026-01-01' }, { v: 55, d: '2026-06-01' }, { v: 50, d: T }] }, T); assert.equal(p[0].y, 0); assert.equal(p.at(-1).y, 1); assert.ok(p.at(-1).x < .9); assert.ok(p.every((q, i) => !i || q.x > p[i - 1].x));
  assert.deepEqual(escalier({ steps: [{ v: 5, d: T }] }, T), [{ x: 0, y: 1 }]); assert.deepEqual(marches([]), []);
});
test('tests physiques et sport sans activité', () => { assert.equal(ofTest({ k: 'detente', name: 'D', unit: 'cm', d: 0 }, [], T), null); assert.deepEqual(ofSport([], sp('running'), T), []); });
test('records : une petite carte garde les plus grandes marches, la première et la dernière', () => {
  const p = [0, .1, .12, .5, .55, .9, 1].map((y, i) => ({ x: i / 6, y })); const s = simple(p, 4); assert.equal(s.length, 4); assert.equal(s[0], p[0]); assert.equal(s.at(-1), p.at(-1)); assert.ok(s.every((q, i) => !i || q.y > s[i - 1].y)); assert.equal(p.length, 7); assert.deepEqual(simple(p.slice(0, 1), 4), p.slice(0, 1));
});
