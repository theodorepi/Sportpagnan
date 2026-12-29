import test from 'node:test';
import assert from 'node:assert/strict';
import { build, season, span } from '../js/retro.js';
import { EXOS } from '../js/exos.js';
import { SPORTS } from '../js/sports.js';
import { addDays } from '../js/logic.js';
const T = '2026-12-29', spOf = id => SPORTS.find(s => s.id === id), logs = [];
const ev = (date, sp = 'running', o = {}) => ({ sp, date, o: +new Date(date), min: 60, e: { id: 'a', date, sp, min: 60, feel: 5, km: 10, name: 'Course à Lyon', opp: 'Paris', place: 'Nantes', hr: { a: 98765, x: 98766 }, kind: 'entr', ...o } });
const x = all => ({ exo: id => EXOS.find(e => e.id === id), spOf, name: id => id === 'muscu' ? 'Muscu' : spOf(id).name, sol: id => id, tint: () => '#fff', logs, evs: id => all.filter(a => a.sp === id).map(a => a.e), recV: b => String(b.v) });
const go = (all, y = '2026', t = T, o) => build(all, y, t, x(all), o), ks = l => l.map(p => p.k);

test('rétrospective : rien sans donnée, peu d’images avec peu de données', () => {
  assert.equal(go([]), null); assert.equal(go([ev('2025-05-01')]), null);
  assert.deepEqual(ks(go([ev(T)])), ['une', 'temps', 'dist', 'fin']);
  const l = go([ev('2026-12-26'), ev(T, 'volley', { km: 0 })]); assert.deepEqual(ks(l), ['une', 'temps', 'jours', 'sports', 'dist', 'fin']); assert.equal(l[0].kick, 'Mon sport en'); assert.equal(l[0].sub, 'Du 26 au 29 décembre');
});
test('rétrospective : année remplie, limitée à l’année et à aujourd’hui', () => {
  const all = Array.from({ length: 150 }, (_, i) => ev(addDays('2025-12-20', i * 2 + (i % 5 === 0)))), l = go([...all, ev('2026-12-31'), ev('2027-01-02')]);
  assert.ok(ks(l).includes('mois')); assert.equal(l[0].kick, 'Mon année de sport'); assert.equal(l[0].sub, 'Du 1er janvier au 29 décembre');
  assert.equal(l.at(-1).rows[1][0], String(all.filter(a => a.date.startsWith('2026') && a.date <= T).length));
  assert.equal(span([ev('2026-03-04')], '2026', '2027-01-03').txt, 'Du 4 mars au 31 décembre');
});
test('rétrospective : ni santé, ni lieu, ni nom, et parcours ou photos seulement ajoutés', () => {
  const all = Array.from({ length: 60 }, (_, i) => ev(addDays('2026-02-01', i * 4), i % 3 ? 'running' : 'volley', i % 3 ? { tr: 'abcdefgh', ph: ['p1'] } : { kind: 'match', res: i % 2 ? '3-1' : '1-3', km: 0 })), txt = JSON.stringify(go(all));
  for (const m of ['Lyon', 'Paris', 'Nantes', '98765', '98766', 'abcdefgh', 'p1']) assert.ok(!txt.includes(m), m);
  assert.ok(ks(go(all)).includes('match')); assert.ok(!ks(go(all)).some(k => k === 'traces' || k === 'photos'));
  assert.ok(ks(go(all, '2026', T, { ph: ['p1'], tr: [{ c: '#fff', parts: [] }] })).includes('photos'));
});
test('rétrospective : les exemples s’effacent dès qu’il y a du vrai', () => {
  const d = ev('2026-12-01', 'running', { demo: true }); assert.equal(go([d])[0].sub, 'Données d’exemple'); assert.equal(go([d, ev(T)]).at(-1).rows[1][0], '1');
});
test('rétrospective : sur l’accueil du 20 décembre au 31 janvier', () => {
  const l = [ev('2026-12-01'), ev('2026-12-02'), ev('2026-12-03')];
  assert.equal(season(l, '2026-12-19'), null); assert.equal(season(l, '2026-12-20').y, '2026'); assert.equal(season(l, T, '2026a'), null);
  assert.equal(season(l, '2027-01-31', '2026a').y, '2026'); assert.equal(season(l, '2027-01-05', '2026b'), null); assert.equal(season(l, '2027-02-01'), null); assert.equal(season(l.slice(1), T), null);
});
