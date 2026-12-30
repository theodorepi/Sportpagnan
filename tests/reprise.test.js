import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as L from '../js/logic.js';
import { reprise, appliquer, mots, duree } from '../js/reprise.js';
import { exo } from '../js/store.js';
const IT = { lo: 6, hi: 8 }, O = { exo, step: 2.5, bar: 20, corps: 75, gene: false }, at = (d, h = 18) => +L.kdate(d) + h * 36e5;
const S = (a, b = 8, r) => ({ a, b, ...(r !== undefined && { r }) }), log = (d, ex, ...sets) => ({ id: d + ex, t: at(d), items: [{ ex, sets }] });
const rep = (logs, ex, d, o = {}, it = IT) => reprise(logs, exo(ex), it, at(d), { ...O, ...o }), court = r => r && [r.k, r.f, r.was, r.v];
const SQ = [log('2026-11-10', 'back-squat', S(60), S(60), S(60))];

test('reprise : des vacances ne changent rien, à 3 semaines on ne monte plus, à 4 on repart plus bas', () => {
  for (const d of ['2026-11-20', '2026-11-24', '2026-11-30']) assert.equal(rep(SQ, 'back-squat', d), null, d); // 10, 14 et 20 jours
  assert.deepEqual([rep(SQ, 'back-squat', '2026-12-01'), rep(SQ, 'back-squat', '2026-12-07')], [{ k: 'pause' }, { k: 'pause' }]);
  const r = rep(SQ, 'back-squat', '2026-12-08'); assert.deepEqual(court(r), ['bas', 'a', 60, 55]); assert.deepEqual(mots(r, exo('back-squat'), L.nf), { sans: 'Pas fait depuis 4 semaines', v: '55 kg', was: '60 kg', a: 'à ', ici: 'à 55 kg' });
  const v = d => rep([log('2025-01-01', 'back-squat', S(100))], 'back-squat', d).v;
  assert.deepEqual(['2025-01-29', '2025-02-26', '2025-04-23', '2026-01-01'].map(v), [90, 85, 80, 70]);
  assert.equal(rep([], 'back-squat', '2026-12-08'), null);
});
test('reprise : le Nouvel An, le changement d’heure et l’heure du jour ne changent pas le compte', () => {
  const j = (a, b, ha = 18, hb = 18) => reprise([{ id: 'a', t: at(a, ha), items: [{ ex: 'back-squat', sets: [S(60)] }] }], exo('back-squat'), IT, at(b, hb), O)?.j;
  assert.equal(j('2026-12-05', '2027-01-04'), 30); assert.equal(j('2026-03-20', '2026-04-17'), 28); assert.equal(j('2026-10-15', '2026-11-12'), 28); assert.equal(j('2026-11-10', '2026-12-08', 22, 7), 28);
  assert.deepEqual([28, 60, 112, 200, 365, 900].map(duree), ['4 semaines', '8 semaines', '3 mois', '6 mois', 'plus d’un an', 'plus d’un an']);
});
test('reprise : retour à la charge d’avant dès la séance suivante, par étapes après une longue coupure', () => {
  const l = [...SQ, log('2026-12-10', 'back-squat', S(55), S(55), S(55))];
  assert.deepEqual(court(rep(l, 'back-squat', '2026-12-13')), ['retour', 'a', 55, 60]);
  assert.equal(rep([...l, log('2026-12-13', 'back-squat', S(60), S(60))], 'back-squat', '2026-12-16'), null);
  assert.equal(rep([...SQ, log('2026-12-10', 'back-squat', S(60))], 'back-squat', '2026-12-13'), null, 'charge gardée : le conseil habituel reprend');
  assert.equal(rep([...SQ, log('2026-12-10', 'back-squat', S(55, 4, 0), S(55, 4, 0))], 'back-squat', '2026-12-13'), null, 'reprise trop dure');
  const an = [log('2025-01-01', 'back-squat', S(100)), log('2026-11-01', 'back-squat', S(70))]; assert.deepEqual(court(rep(an, 'back-squat', '2026-11-04')), ['retour', 'a', 70, 80]);
  assert.equal(rep(l, 'back-squat', '2026-12-13', { gene: true }), null, 'avec une gêne, pas de remontée proposée');
});
test('reprise : un muscle qui a travaillé autrement n’est pas une coupure', () => {
  const l = [log('2026-11-10', 'developpe-couche-halteres', S(20), S(20)), log('2026-12-08', 'developpe-couche-barre', S(60), S(60))];
  assert.equal(rep(l, 'developpe-couche-halteres', '2026-12-15'), null); // 5 semaines, alternance
  l.push(log('2027-01-10', 'developpe-couche-barre', S(60))); assert.equal(rep(l, 'developpe-couche-halteres', '2027-01-12').v, 17.5); // 9 semaines : petite baisse seulement
  const c = [...SQ, { id: 'c', t: at('2026-11-20'), circ: { m: 'tours' }, items: [{ ex: 'back-squat', sets: [S(20)] }] }]; assert.equal(rep(c, 'back-squat', '2026-12-10'), null, 'fait en circuit entre-temps');
});
test('reprise : lest, poids du corps, durée, isométrique, mobilité', () => {
  const D = '2026-12-10';
  assert.deepEqual(court(rep([log('2026-11-10', 'dips', S(20))], 'dips', D)), ['bas', 'a', 20, 10]);
  const z = rep([log('2026-11-10', 'dips', S(5))], 'dips', D); assert.equal(z.v, 0); assert.equal(mots(z, exo('dips'), L.nf).v, 'sans lest'); assert.equal(mots(z, exo('dips'), L.nf).ici, 'sans lest'); assert.equal(mots({ f: 'b', was: 10, v: 8 }, exo('pompes'), L.nf).ici, 'à 8 reps');
  assert.deepEqual(court(rep([log('2026-11-10', 'tractions-pronation', S(0, 10), S(0, 8))], 'tractions-pronation', D)), ['bas', 'b', 10, 8]);
  assert.equal(rep([log('2026-11-10', 'tractions-pronation', S(0, 3))], 'tractions-pronation', D).k, 'pause');
  const g = [log('2026-11-10', 'gainage-planche', S(0, 90))]; assert.deepEqual(court(rep(g, 'gainage-planche', D, {}, { lo: 30, hi: 60 })), ['bas', 'b', 60, 50]);
  assert.equal(rep([log('2026-11-10', 'pigeon', S(0, 60))], 'pigeon', '2026-12-26', {}, { lo: 30, hi: 60 }), null);
  assert.equal(rep([log('2026-11-10', 'box-jump', S(60, 3))], 'box-jump', '2026-12-26'), null);
  assert.equal(rep(SQ, 'back-squat', D, {}, { ...IT, ef: { k: 'iso', s: 5 } }), null);
});
test('reprise : jamais sous la barre, un palier de plus avec une gêne, rien si la charge est trop petite', () => {
  const D = '2026-12-10';
  assert.equal(rep([log('2026-11-10', 'back-squat', S(20))], 'back-squat', D).k, 'pause'); assert.equal(rep([log('2025-01-10', 'back-squat', S(25))], 'back-squat', D).v, 20);
  assert.equal(rep(SQ, 'back-squat', D, { gene: true }).v, 50); assert.equal(rep([log('2026-11-10', 'elevations-laterales-halteres', S(5))], 'elevations-laterales-halteres', D).k, 'pause');
});
test('reprise : appliquer garde les écarts, l’échauffement et les séries faites', () => {
  const it = { sets: [{ a: 40, b: 8, k: 'w' }, { a: 60, b: 8, ok: true }, { a: 60, b: 8 }, { a: 50, b: 8 }] }; appliquer(exo('back-squat'), it, { f: 'a', was: 60, v: 55 }, O);
  assert.deepEqual(it.sets.map(s => s.a), [40, 60, 55, 45]); assert.equal(it.sets[2].a0, 55);
  const p = { sets: [{ a: 0, b: 10 }, { a: 0, b: 6 }] }; appliquer(exo('pompes'), p, { f: 'b', was: 10, v: 8 }, O); assert.deepEqual(p.sets.map(s => s.b), [8, 5]);
});
test('reprise : les sources sont citées dans le README', () => { const t = readFileSync(new URL('../README.md', import.meta.url), 'utf8'); for (const d of ['10.1007/s40279-013-0031-3', '10.1111/sms.12047', '8371654', '10.1111/sms.14739']) assert.ok(t.includes(d)); });
