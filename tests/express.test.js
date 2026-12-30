import test from 'node:test'; import assert from 'node:assert/strict';
import { couper, motDe, oublis, rapide, tropTot } from '../js/express.js';
import { SPORTS } from '../js/sports.js';
const sp = id => SPORTS.find(s => s.id === id), e = (date, o = {}) => ({ id: date + (o.sp || ''), kind: 'entr', date, min: 90, feel: 0, h: '20:00', ...o });

test('un appui seulement quand la durée prévue suffit', () => {
  assert.ok(rapide(e('2027-01-04'), sp('muay'))); assert.ok(rapide(e('2027-01-04'), sp('yoga')));
  assert.ok(!rapide(e('2027-01-04', { kind: 'match' }), sp('volley'))); assert.ok(!rapide(e('2027-01-04'), sp('running'))); assert.ok(!rapide(e('2027-01-04', { min: 0 }), sp('muay')));
});
test('avant l’heure, l’appui ne note rien tout seul', () => {
  const at = (h, m = 0) => +new Date(2027, 0, 4, h, m);
  assert.ok(tropTot(e('2027-01-04'), at(8))); assert.ok(!tropTot(e('2027-01-04'), at(20))); assert.ok(!tropTot(e('2027-01-04', { h: '' }), at(8))); assert.ok(!tropTot(e('2027-01-03'), at(8)));
  assert.ok(tropTot(e('2027-01-04', { h: '09:30' }), at(9, 5)));
});
test('oubliés : quinze jours en arrière, du plus récent au plus ancien, jamais aujourd’hui', () => {
  const now = +new Date(2027, 0, 4, 12), l = ['2027-01-04', '2027-01-03', '2026-12-30', '2026-12-21', '2026-12-20'].map(d => e(d));
  assert.deepEqual(oublis(l, now).map(x => x.date), ['2027-01-03', '2026-12-30', '2026-12-21']);
  assert.deepEqual(oublis([e('2027-01-03', { ok: true }), e('2027-01-03', { feel: 2 })], now), []);
  assert.deepEqual(oublis([e('2027-03-28')], +new Date(2027, 2, 29, 0, 10)).length, 1); // changement d'heure
});
test('le mot du groupe', () => {
  const m = (...l) => motDe(l.map(([id, o]) => e('2027-01-03', { sp: id, ...o })), sp);
  assert.equal(m(['muay'], ['boxe']), 'cours'); assert.equal(m(['volley'], ['muay']), 'entraînements'); assert.equal(m(['escalade'], ['muay']), 'séances');
  assert.equal(m(['volley', { kind: 'match' }], ['muay']), 'activités'); assert.equal(m(['volley', { kind: 'match' }]), 'match');
});
test('saison coupée : rien ne se perd', () => {
  const m = (date, o) => e(date, { kind: 'match', ...o }), l = [m('2027-01-20'), m('2026-10-01'), m('2027-01-09'), m('2027-01-02'), m('2027-01-01', { res: '3-1' }), m('2026-12-01', { ok: true }), m('2027-01-04', { ok: true })], c = couper(l, '2027-01-04');
  assert.deepEqual(c.av.map(x => x.date), ['2027-01-09', '2027-01-20']); assert.deepEqual(c.no.map(x => x.date), ['2027-01-02']);
  assert.deepEqual(c.pa.map(x => x.date), ['2027-01-04', '2027-01-01', '2026-12-01', '2026-10-01']);
});
