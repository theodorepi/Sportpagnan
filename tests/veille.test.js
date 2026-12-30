import test from 'node:test'; import assert from 'node:assert/strict';
import { conflits, mieux, rencontre, typeDur } from '../js/veille.js';

const m = (date, o = {}) => ({ id: date, kind: 'match', date, feel: 0, h: '20:00', ...o });
const ctx = (evs, o = {}) => ({ evs, today: '2027-01-04', pris: () => 0, dur: () => false, ...o });

test('veille, jour même, et rien sans rencontre', () => {
  const evs = [m('2027-01-09')];
  assert.equal(rencontre(evs, { date: '2027-01-08' }).j, 1);
  assert.equal(rencontre(evs, { date: '2027-01-09' }).j, 0);
  assert.equal(rencontre(evs, { date: '2027-01-09', h: '22:30' }), null);
  assert.equal(rencontre(evs, { date: '2027-01-07' }), null);
  assert.equal(rencontre([m('2027-01-09', { ok: true })], { date: '2027-01-08' }), null);
  assert.equal(rencontre([m('2027-01-09', { sp: 'petanque' })], { date: '2027-01-08' }), null);
  assert.equal(rencontre([m('2027-01-09', { sp: 'muay' })], { date: '2027-01-08' }).m.sp, 'muay');
  assert.equal(rencontre([m('2027-01-01')], { date: '2026-12-31' }).j, 1);
  assert.equal(rencontre([m('2027-03-29')], { date: '2027-03-28' }).j, 1); // changement d'heure
});
test('le meilleur jour est libre, proche, avant plutôt qu’après, et jamais une autre veille', () => {
  const evs = [m('2027-01-09')], x = { date: '2027-01-08' };
  assert.equal(mieux(x, ctx(evs)), '2027-01-07');
  assert.equal(mieux(x, ctx(evs, { pris: d => +(d === '2027-01-07') })), '2027-01-06');
  assert.equal(mieux(x, ctx(evs, { today: '2027-01-08' })), '2027-01-10');
  assert.equal(mieux(x, ctx([m('2027-01-09'), m('2027-01-10')], { today: '2027-01-08' })), '2027-01-11');
  assert.equal(mieux(x, ctx(evs, { dur: d => d === '2027-01-06' })), '2027-01-10'); // pas deux séances de jambes collées
  assert.equal(mieux(x, ctx(evs, { pris: () => 1 })), '2027-01-07'); // tout est pris : le plus proche
  const tous = Array.from({ length: 9 }, (_, i) => m(`2027-01-${String(4 + i).padStart(2, '0')}`)); assert.equal(mieux(x, ctx(tous)), '');
});
test('une série ne décale que ce qui gêne, et deux séances ne vont pas le même jour', () => {
  const evs = [m('2027-01-09'), m('2027-01-23')], l = ['2027-01-08', '2027-01-15', '2027-01-22'].map(date => ({ date, dur: true }));
  assert.deepEqual(conflits(l, ctx(evs)).map(c => [c.i, c.to]), [[0, '2027-01-07'], [2, '2027-01-21']]);
  assert.deepEqual(conflits([{ date: '2027-01-07', dur: false }, { date: '2027-01-08', dur: true }], ctx(evs)).map(c => c.to), ['2027-01-06']);
  assert.deepEqual(conflits([{ date: '2027-01-08', dur: false }], ctx(evs)), []);
});
test('autres sports : seulement les types connus', () => {
  assert.ok(typeDur('running', 'endu+cotes')); assert.ok(typeDur('athle', 'sprint'));
  assert.ok(!typeDur('running', 'endu')); assert.ok(!typeDur('volley', 'phys')); assert.ok(!typeDur('running', undefined));
});
test('les types cités existent bien', async () => {
  const { typesOf } = await import('../js/seances.js'), { SPORTS } = await import('../js/sports.js');
  const vus = SPORTS.flatMap(s => typesOf(s).filter(t => typeDur(s.id, t.id)).map(t => s.id + ':' + t.id));
  assert.deepEqual(vus.sort(), ['athle:depart', 'athle:gammes', 'athle:hauteur', 'athle:longueur', 'athle:sprint', 'elliptique:cote', 'running:cotes', 'trail:cotes', 'trail:desc', 'velo:cotes', 'vtt:mont'].sort());
});
