import test from 'node:test';
import assert from 'node:assert/strict';
import { ordre, portee } from '../js/ordre.js';
import { addDays } from '../js/logic.js';

const A = (sp, ...ds) => ds.map(date => ({ sp, date })), J = '2026-12-30'; // un mercredi
test('ordre : au départ, les sports choisis puis la muscu', () => {
  assert.deepEqual(ordre(['running', 'velo'], [], J), ['running', 'velo', 'muscu']); assert.deepEqual(ordre([], [], J), ['muscu']); assert.deepEqual(ordre(['muscu', 'yoga'], [], J), ['yoga', 'muscu']);
});
test('ordre : ce qui est pratiqué d’abord, un sport noté sans être choisi compte aussi dans Progrès', () => {
  const a = [...A('muscu', '2026-12-20', '2026-12-21', '2026-12-22'), ...A('velo', '2026-12-23')];
  assert.deepEqual(ordre(['running', 'velo'], a, J), ['muscu', 'velo', 'running']); assert.deepEqual(ordre([], [...a, ...A('ski', '2026-12-19', '2026-12-18')], J, ['ski', 'velo']), ['muscu', 'ski', 'velo']);
});
test('ordre : il ne bouge pas en cours de semaine, même au Nouvel An', () => {
  const a = A('velo', '2026-12-20', '2026-12-26'), r = ordre(['running', 'velo'], a, '2026-12-28');
  for (let i = 0; i < 7; i++) { const d = addDays('2026-12-28', i); a.push(...A('running', d)); assert.deepEqual(ordre(['running', 'velo'], a, d), r); }
  assert.deepEqual(ordre(['running', 'velo'], a, '2027-01-04'), ['running', 'velo', 'muscu']);
});
test('ordre : un ancien sport s’efface, mais une longue pause ne remet pas tout à zéro', () => {
  const vieux = Array.from({ length: 30 }, (_, i) => A('foot', addDays('2026-06-01', i))[0]); assert.equal(ordre(['running', 'foot'], [...vieux, ...A('running', '2026-12-20')], J)[0], 'running');
  assert.equal(ordre(['running', 'foot'], vieux, J)[0], 'foot');
});
test('ordre : deux sports presque égaux ne s’échangent pas chaque semaine, un vrai changement finit par passer', () => {
  const a = [], vu = []; for (let w = 0; w < 20; w++) { const d = addDays('2026-03-02', 7 * w); a.push(...A('running', d, ...(w % 2 ? [addDays(d, 1)] : [])), ...A('velo', d, ...(w % 2 ? [] : [addDays(d, 1)]))); vu.push(ordre(['running', 'velo'], a, addDays(d, 7)).join()); }
  assert.equal(new Set(vu).size, 1);
  for (let w = 20; w < 24; w++) a.push(...A('velo', addDays('2026-03-02', 7 * w))); assert.equal(ordre(['running', 'velo'], a, addDays('2026-03-02', 168))[0], 'velo');
});
test('portée du + : les dernières faites, et toujours le sport principal', () => {
  const pour = id => ({ running: ['r1', 'r2', 'r3', 'r4'], velo: ['v1', 'v2'], muscu: ['m1', 'm2', 'm3'] })[id].map(n => ({ sp: id, n })), n = l => l.map(x => x.n).join(), f = (...l) => l.map(([sp, n]) => ({ sp, n }));
  assert.equal(n(portee([], ['running', 'velo', 'muscu'], pour)), 'r1,r2,v1'); assert.equal(n(portee([], ['muscu'], pour)), 'm1,m2,m3');
  assert.equal(n(portee(f(['muscu', 'a']), ['running', 'velo', 'muscu'], pour)), 'a,r1,r2'); assert.equal(n(portee(f(['muscu', 'a'], ['muscu', 'b'], ['velo', 'c'], ['running', 'd']), ['running', 'velo', 'muscu'], pour)), 'a,b,d');
  assert.equal(n(portee(f(['running', 'a'], ['muscu', 'b'], ['muscu', 'c']), ['running', 'muscu'], pour)), 'a,b,c'); assert.equal(n(portee(f(['velo', 'a']), ['muscu', 'velo'], pour, 1, ['muscu'])), 'a'); assert.equal(portee([], ['muscu'], () => []).length, 0);
  assert.equal(n(portee(f(['muscu', 'a'], ['muscu', 'b'], ['muscu', 'c']), ['volley', 'muscu'], id => id === 'volley' ? [{ sp: id, n: 'e', eq: true }] : [])), 'a,b,c', 'un volleyeur garde ses trois séances de muscu');
});
