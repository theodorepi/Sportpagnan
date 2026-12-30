import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../js/eau.js';
import { isBackup, mend } from '../js/store.js';
const J = '2026-12-30', m = 6e4, etat = () => ({ eau: [], set: { eau: { b: 2000, v: 250, g: 750 } } });
const it = (n, fait, o = {}) => ({ ex: 'x', rest: 90, sets: Array.from({ length: n }, (_, i) => ({ a: 0, b: 8, ok: i < fait })), ...o });
test('verres et gourdes s’additionnent, un appui de trop se retire', () => {
  const s = etat(); E.boire(s, J, 250); E.boire(s, J, 750); assert.equal(E.somme(E.du(s, J)), 1000); assert.equal(s.eau.length, 1);
  E.retire(s, J, 0); assert.deepEqual(E.du(s, J).l, [750]); E.retire(s, J, 0); assert.equal(s.eau.length, 0);
});
test('changer l’objectif ne récrit pas les jours passés', () => {
  const s = etat(); E.boire(s, '2026-12-29', 2000); E.boire(s, J, 2000); E.regle(s, { b: 3000, v: 200, g: 500 }, J);
  const w = E.semaine(s, J); assert.equal(w.length, 7); assert.equal(w[5].ok, true); assert.equal(w[6].ok, false); assert.equal(w[6].b, 3000); assert.equal(w[0].v, 0);
});
test('volumes lisibles', () => { assert.equal(E.vol(250), '25 cl'); assert.equal(E.vol(1000), '1 L'); assert.equal(E.vol(1250), '1,25 L'); assert.equal(E.vol(0), '0 L'); });
test('muscu : le rappel attend la fin d’un exercice, pas la fin d’une série', () => {
  const v = { start: 0, items: [it(4, 2), it(3, 0)] }; assert.equal(E.serie(v, v.items[0], 20 * m), false); // deux séries restent : on attend
  v.items[0] = it(4, 4); assert.equal(E.serie(v, v.items[0], 10 * m), false); // trop tôt
  assert.equal(E.serie(v, v.items[0], 22 * m), true); assert.ok(E.montre(v, 23 * m)); assert.ok(!E.montre(v, 28 * m));
  v.items[1] = it(3, 1); assert.equal(E.serie(v, v.items[1], 25 * m), false); assert.ok(!E.montre(v, 25 * m)); // l'effort a repris
});
test('muscu : au bout de 30 minutes, un repos suffit, mais jamais au milieu d’un superset', () => {
  const v = { start: 0, items: [it(6, 5), it(3, 0)] }; assert.equal(E.serie(v, v.items[0], 29 * m), false); assert.equal(E.serie(v, v.items[0], 31 * m), true);
  const w = { start: 0, items: [it(3, 1, { ss: true }), it(3, 0)] }; assert.equal(E.serie(w, w.items[0], 31 * m), false); w.items[1] = it(3, 1); assert.equal(E.serie(w, w.items[1], 32 * m), true);
  const g = { start: 0, items: [it(3, 3, { ss: true }), it(3, 2), it(3, 0)] }; assert.equal(E.serie(g, g.items[0], 20 * m), false); // l'autre moitié du superset n'est pas finie
});
test('muscu : pas de rappel sur la dernière série, sauf si un circuit suit. À deux, on attend les deux', () => {
  assert.equal(E.serie({ start: 0, items: [it(3, 3)] }, null, 40 * m), false);
  const f = { start: 0, items: [it(3, 3)], fin: {} }; assert.equal(E.serie(f, f.items[0], 40 * m), true);
  const d = { start: 0, duo: {}, items: [it(3, 3, { p: it(3, 2).sets }), it(3, 0)] }; assert.equal(E.serie(d, d.items[0], 20 * m), false); d.items[0].p = it(3, 3).sets; assert.equal(E.serie(d, d.items[0], 21 * m), true);
});
test('séance guidée : à la récupération ou au changement de bloc, et pendant un long effort', () => {
  const v = () => ({ start: 0, from: 0 }), x = (z, i, o) => ({ z, i, u: 't', v: 60, ...o });
  assert.equal(E.etape(v(), x(2, 1), x(2, 1), 20 * m), false); assert.equal(E.etape(v(), x(0, 1), x(2, 1), 20 * m), true); assert.equal(E.etape(v(), x(2, 2), x(2, 1), 20 * m), true); assert.equal(E.etape(v(), undefined, x(2, 1), 40 * m), false);
  assert.equal(E.etape({ ...v(), ech: 1 }, x(0, 1), x(2, 1), 40 * m), false);
  assert.equal(E.enRoute(v(), x(2, 0, { v: 3600 }), 19 * m), false); assert.equal(E.enRoute(v(), x(2, 0, { v: 3600 }), 20 * m), true); // une heure d'affilée
  assert.equal(E.enRoute(v(), x(2, 0, { v: 1500 }), 21 * m), false); assert.equal(E.enRoute(v(), { u: 'd', v: 10000 }, 21 * m), false); assert.equal(E.enRoute(v(), { u: 'd', v: 10000 }, 30 * m), true);
  assert.equal(E.enRoute({ ...v(), pausedAt: 1 }, x(2, 0), 60 * m), false);
});
test('circuit : à la pause entre deux tours, sinon à un repos après 30 minutes', () => {
  assert.equal(E.circuit({ start: 0 }, { k: 'pause' }, 18 * m), true); assert.equal(E.circuit({ start: 0 }, { k: 'rest' }, 18 * m), false); assert.equal(E.circuit({ start: 0 }, { k: 'rest' }, 31 * m), true); assert.equal(E.circuit({ start: 0 }, { k: 'work' }, 50 * m), false);
});
test('sauvegarde : une eau abîmée est écartée ou refusée, l’ancien état se lit toujours', () => {
  const b = { v: 1, tpls: [], logs: [], plan: [], custom: [] }, ok = { id: 'eau1', d: J, l: [250], b: 2000 };
  assert.ok(isBackup(b)); assert.ok(isBackup({ ...b, eau: [ok] })); assert.ok(!isBackup({ ...b, eau: [{ ...ok, l: ['<b>'] }] }));
  const s = { ...b, eau: [ok, { d: J, l: 3 }], set: { eau: { b: '2', v: 1, g: 1 } } }; mend(s); assert.deepEqual(s.eau, [ok]); assert.equal(s.set.eau, undefined); assert.equal(s.set.eauR, true);
});
