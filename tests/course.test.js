import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as C from '../js/course.js';
import * as V from '../js/voix.js';
import { parts } from '../js/annonces.js';
import { races } from '../js/forme.js';
import { SPORTS } from '../js/sports.js';

const S = id => SPORTS.find(s => s.id === id), run = S('running'), nat = S('natation'), J = '2026-12-30';
const course = (o = {}) => ({ id: 'c1', sp: 'running', kind: 'match', date: '2027-02-21', min: 45, km: 10, feel: 0, ...o });
const sortie = (date, km, min, o = {}) => ({ sp: 'running', date, min, e: { km, min, kind: 'entr', feel: 3, ...o } });

test('temps visé : toutes les façons de l’écrire', () => {
  for (const [t, km, v] of [['45', 10, 45], ['45 min', 10, 45], ['44:30', 10, 44.5], ['44’30', 10, 44.5], ['1:45:00', 21.1, 105], ['1h45', 21.1, 105], ['1 h 45', 21.1, 105], ['1 h 45 min', 21.1, 105], ['3h', 42.195, 180], ['3 h 05 min 30', 42.195, 185.5], ['', 10, 0], ['finir', 10, 0], ['0', 10, 0], ['45x', 10, 0], ['45', 10, 45], ['45:00', 10, 45], ['0:45', 10, 45], ['1:45', 10, 105], ['44.30', 10, 44.5], ['1.45', 21.1, 105], ['1,45', 21.1, 105], ['1.45.30', 21.1, 105.5], ['45,5', 10, 0], ['45’00”', 10, 45], ["45'00''", 10, 45], ['1:75', 21.1, 0], ['1h75', 21.1, 0], ['0h45', 10, 45], ['00:45:00', 10, 45], ['1:45', 42.195, 0], ['45', 21.1, 0]]) assert.equal(C.lire(t, km, run), v, t);
});
test('temps visé : la distance tranche entre minutes et heures', () => {
  assert.equal(C.lire('1:45', 21.1, run), 105); assert.equal(C.lire('3:30', 42.195, run), 210); assert.equal(C.lire('4', 42.195, run), 240);
  assert.equal(C.lire('1:45', 0, run), 1.75); assert.equal(C.lire('28:30', 1.5, nat), 28.5); assert.equal(C.lire('1:10', .1, nat), 70 / 60); assert.equal(C.lire('3:10', 100, S('velo')), 190); assert.equal(C.lire('5:30', 51.5, S('triathlon')), 330);
  assert.ok(Math.abs(C.lire('35', .05, nat) * 60 - 35) < 1e-9); assert.equal(C.lire('1 h 02', 40, S('velo')), 62);
  assert.equal(C.lire('2:45', 1, run), 2.75); assert.equal(C.lire('4:30', 10, run), 0); assert.equal(C.lire('9999', 10, run), 0);
});
test('ancien objectif écrit en texte', () => {
  for (const [t, v] of [['45 min', 45], ['sub 45', 45], ['Moins de 45 min', 45], ['< 44:30', 44.5], ['45', 0], ['top 45', 0], ['Finir sans marcher', 0], ['4:30/km', 0], ['4:30', 0], ['', 0], [undefined, 0]]) assert.equal(C.ancien(t, 10, run), v, String(t));
  assert.equal(C.ancien('45 min', 0, run), 0); assert.deepEqual(C.but(course({ aim: 'sub 45' }), run), { t: 45, km: 10, txt: 1 });
  assert.deepEqual(C.but(course({ aim: 'sub 45', but: { t: 44, km: 10 } }), run), { t: 44, km: 10 }); assert.equal(C.but(course({ aim: 'finir' }), run), null);
});
test('format : ce qui vient d’une sauvegarde est contrôlé', () => {
  for (const b of [{ t: 45 }, { t: 45, km: 10 }]) assert.ok(C.okBut(b));
  for (const b of [null, 45, {}, { t: 0 }, { t: -1 }, { t: '45' }, { t: NaN }, { t: 45, km: '<b>' }, { t: 1e9 }, { t: 45, km: 0 }]) assert.ok(!C.okBut(b));
});
test('temps visé à enregistrer : jamais rien que la sauvegarde refuserait', () => {
  assert.deepEqual(C.poser(45, 10), { t: 45, km: 10 }); assert.deepEqual(C.poser(45, 0), { t: 45 });
  for (const [t, km] of [[0, 10], [NaN, 10], [5000, 9000], [45, NaN]]) { const b = C.poser(t, km); assert.ok(b === null || C.okBut(b)); }
});
test('ce qu’on relit est ce qu’on a écrit', () => { for (const [t, km] of [[45, 10], [44.5, 10], [105, 21.1], [105.5, 21.1], [240, 42.195], [60, 10], [18 + 20 / 60, 5]]) assert.ok(Math.abs(C.lire(C.temps(t), km, run) - t) < 1e-9, C.temps(t)); });
test('allure : en la suivant, on tient vraiment l’objectif', () => {
  assert.equal(C.allure(run, 10, 45), '4:30 /km'); assert.equal(C.allure(run, 42.195, 210), '4:58 /km'); assert.equal(C.allure(nat, 1.5, 28), '1:52 /100 m'); assert.equal(C.allure(S('velo'), 100, 200), '30 km/h'); assert.equal(C.allure(S('velo'), 90, 171), '31,6 km/h');
  for (const id of ['trail', 'vtt', 'triathlon', 'ski', 'rando']) assert.equal(C.allure(S(id), 20, 120), '', id);
  assert.equal(C.allure({ id: 'perso', k: 'dist' }, 20, 120), ''); assert.equal(C.allure(run, 0, 45), '');
});
test('compte à rebours, Nouvel An et changement d’heure compris', () => {
  const t = (a, b) => C.reste(a, b).txt;
  assert.equal(t(J, J), 'Aujourd’hui'); assert.equal(t('2026-12-31', '2027-01-01'), 'Demain'); assert.equal(t(J, '2027-01-12'), 'Dans 13 jours'); assert.equal(t(J, '2027-01-13'), 'Dans 2 semaines');
  assert.equal(C.reste('2027-03-27', '2027-03-29').j, 2); assert.equal(C.reste('2026-10-24', '2026-10-26').j, 2); assert.equal(t(J, '2027-02-17'), 'Dans 7 semaines'); assert.equal(t(J, '2026-12-29'), '');
});
test('prochaine épreuve', () => {
  const l = [course({ id: 'b', date: '2027-03-01' }), course({ id: 'a', h: '10:00' }), course({ id: 'z', h: '08:00' }), course({ id: 'p', date: '2026-12-01' }), course({ id: 'f', date: J, ok: true }), course({ id: 'e', date: J, kind: 'entr' })];
  assert.equal(C.prochaine(l, J).id, 'z'); assert.equal(C.prochaine(l, J, e => e.id === 'b').id, 'b'); assert.equal(C.prochaine(l, J, undefined, 20), null);
});
test('estimation : running seulement, et la même que la page Forme', () => {
  const as = [sortie('2026-12-10', 8, 40)], v = C.vaut(as, J, run, 10);
  assert.equal(v.k, 'est'); assert.equal(v.t, races(as, J).list[1].t); assert.equal(v.dur, false);
  assert.equal(C.vaut([sortie('2026-12-10', 12, 60)], J, run, 42.195).t - 10 > 0, true); assert.equal(C.vaut([], J, run, 10), null); assert.equal(C.vaut(as, J, run, 1.5), null); assert.equal(C.vaut(as, J, run, 100), null);
  assert.equal(C.vaut(as, J, S('trail'), 10), null); assert.equal(C.manque(run, 10), 3); assert.equal(C.manque(run, 42.195), 10); assert.equal(C.manque(S('trail'), 20), 0);
});
test('estimation : une fourchette, plus large quand la sortie en dit moins', () => {
  const v = (km, min, to, o) => C.vaut([sortie('2026-12-10', km, min, o)], J, run, to), l = x => (x.a - x.de) / x.t, dur = { feel: 5 };
  const a = v(10, 48, 10, dur), b = v(5, 24, 21.1, dur), c = v(10, 48, 10), m = v(21.1, 110, 42.195, dur);
  assert.ok(l(a) < l(b) && C.face(c, 40).k === 'flou' && C.face(c, 60).k === 'marge'); assert.ok(m.a - m.t > m.t - m.de); for (const x of [a, b, c, m]) assert.ok(x.de < x.t && x.t < x.a);
  assert.deepEqual([C.face(a, a.t).k, C.face(a, a.de).k, C.face(a, 40).k, C.face(a, 60).k], ['portee', 'portee', 'loin', 'marge']); assert.equal(C.face({ t: 109, de: 107, a: 111, k: 'est', dur: true }, 105).d, 240); assert.equal(C.face({ t: 48.5, de: 47, a: 50, k: 'est', dur: true }, 46 + 23 / 60).d % 30, 0);
  assert.deepEqual(C.face({ t: 29, k: 'rec' }, 28), { k: 'loin', d: 60 });
});
test('marathon tapé « 42 » : la correction du marathon s’applique', () => {
  const as = [sortie('2026-12-10', 12, 60)]; assert.ok(Math.abs(races(as, J, [[42, '']]).list[0].t - races(as, J).list[3].t) <= 2);
});
test('natation : le meilleur temps sur la même distance, rien d’inventé', () => {
  const n = (date, km, min) => ({ ...sortie(date, km, min), sp: 'natation' }), as = [n('2026-11-01', 1.5, 30), n('2026-12-01', 1.5, 31), n('2026-12-05', 2, 38), n('2024-10-01', 1.5, 29)];
  assert.deepEqual([C.vaut(as, J, nat, 1.5).t, C.vaut(as, J, nat, 1.5).k], [29, 'rec']); assert.equal(C.vaut(as, J, nat, 3), null);
});
test('passages : dix au plus, réguliers, l’arrivée au temps visé', () => {
  const p = (s, km, t) => C.passages(s, km, t);
  assert.equal(p(run, 10, 45).length, 10); assert.deepEqual(p(run, 10, 45)[4], { km: 5, t: 1350, n: '5 km' }); assert.deepEqual(p(run, 21.1, 105).map(x => x.n), ['5 km', '10 km', '15 km', '20 km', 'Arrivée']);
  assert.deepEqual(p(run, 42.195, 210).map(x => x.n), ['5 km', '10 km', '15 km', '20 km', 'Semi', '25 km', '30 km', '35 km', '40 km', 'Arrivée']);
  assert.deepEqual(p(run, 10.05, 45).at(-1), { km: 10.05, t: 2700, n: 'Arrivée' }); assert.equal(p(run, 10.05, 45).length, 10); assert.equal(p(nat, 1.5, 28).length, 6); assert.equal(p(run, 100, 600).length, 10);
  for (const [s, km] of [[S('trail'), 20], [S('velo'), 100], [S('triathlon'), 51], [run, 1], [run, 0]]) assert.deepEqual(p(s, km, 90), []);
  for (const s of [run, nat]) for (let km = .1; km < 100; km += .7) assert.ok(p(s, km, 60).length <= 10, `${s.id} ${km}`);
});
test('après la course', () => {
  const f = (min, o) => C.bilan(course({ min, ok: true, but: { t: 45, km: 10 }, ...o }), run)?.txt.replace(/\u00a0/g, ' ');
  assert.equal(f(44.2), 'Objectif battu de 48 s'); assert.equal(f(45), 'Objectif atteint, à la seconde'); assert.equal(f(46.2), '1 min 12 de plus que visé'); assert.equal(f(44.2, { km: 10.3 }), 'Objectif battu de 48 s');
  assert.equal(f(25, { km: 5 }), undefined); assert.equal(f(44, { ok: false }), undefined); assert.equal(f(44, { kind: 'entr' }), undefined); assert.equal(f(0), undefined);
  assert.equal(C.bilan(course({ min: 44.2, ok: true, aim: '45 min' }), run).d, 48); assert.equal(C.ecart(3725).replace(/\u00a0/g, ' '), '1 h 02'); assert.equal(C.ecart(120).replace(/\u00a0/g, ' '), '2 min'); assert.equal(C.ecart(65).replace(/\u00a0/g, ' '), '1 min 05');
});
test('séances : l’allure de la prochaine course du même sport, et d’elle seule', () => {
  const l = [course({ but: { t: 45, km: 10 } }), course({ id: 't', sp: 'triathlon', date: '2027-01-10', but: { t: 150, km: 51.5 } })];
  assert.equal(C.cible(l, J, run), '4:30 /km'); assert.equal(C.cible(l, J, S('triathlon')), ''); assert.equal(C.cible(l, '2027-02-22', run), ''); assert.equal(C.cible([course()], J, run), ''); assert.equal(C.cible([course({ ok: true, but: { t: 45, km: 10 } })], J, run), '');
  const b = [{ r: 3, st: [{ n: 'Allure objectif', u: 'd', v: 2000, z: 2 }, { n: 'Trot', u: 't', v: 120, z: 0 }] }], x = C.avec(b, '4:30 /km'); assert.equal(x[0].st[0].g, '4:30 /km'); assert.equal(x[0].st[1].g, undefined); assert.equal(b[0].st[0].g, undefined); assert.equal(C.avec(b, ''), b);
  assert.equal(C.avec([{ r: 1, st: [{ n: 'Allure course', g: 'souple' }] }], '4:30 /km')[0].st[0].g, 'souple');
});
test('l’allure se dit aussi, même avec la voix enregistrée', () => {
  const s = new Set(JSON.parse(readFileSync(new URL('../voix/annonces.json', import.meta.url))).map(x => x[0])), t = V.step({ n: 'Allure objectif', u: 'd', v: 2000, g: '4:58 /km' });
  assert.equal(t, 'Allure objectif, 2 kilomètres, 1 kilomètre : 4 minutes 58'); assert.deepEqual(parts(t, k => s.has(k)).map(p => p.k), ['allure objectif', '2 kilomètres', '1 kilomètre', '4 minutes', '58']);
});
