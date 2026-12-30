import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../js/rdv.js';
import * as P from '../js/partage.js';
import { TEMPLATES, EXOS } from '../js/exos.js';
import { SPORTS } from '../js/sports.js';
import { isBackup, S } from '../js/store.js';

const exo = id => EXOS.find(e => e.id === id), code = o => Buffer.from(JSON.stringify(o)).toString('base64url'), t = TEMPLATES.find(x => !x.circ);
const inv = { id: 'rabcd1', d: '2027-01-02', h: '18:30', p: 'pmoi', n: 'Alex', pl: 'Salle du port', at: 1000, mn: 55, s: P.objTpl(t, exo) };
const rep = { id: 'rabcd1', d: '2027-01-02', h: '18:30', p: 'pami', n: 'Karim', y: 1, at: 2000 };

test('invitation : aller-retour par le lien, compressé ou non', async () => {
  const o = R.invite(inv), z = await P.packRdv(o, true); assert.match(z, /^z1/); assert.equal(P.codeIn('Viens https://x.fr/app/#rdv-' + z), z);
  for (const c of [await P.open(z), P.packRdv(o)]) { const r = P.unpack(c); assert.equal(r.k, 'r'); assert.deepEqual([r.id, r.d, r.h, r.p, r.n, r.pl, r.mn], ['rabcd1', '2027-01-02', '18:30', 'pmoi', 'Alex', 'Salle du port', 55]); assert.equal(r.s.t.items.length, t.items.length); assert.equal(P.pageOf(r), 'rdv-'); }
  const run = SPORTS.find(s => s.id === 'running'), q = { id: 'a', sp: 'running', name: '6 × 400 m', b: [{ r: 6, st: [{ n: 'Vite', u: 'd', v: 400, z: 3 }] }] };
  assert.equal(P.unpack(P.packRdv(R.invite({ ...inv, s: P.objSeq(q, run, false) }))).s.q.name, '6 × 400 m');
  assert.deepEqual(P.unpack(P.packRdv(R.invite({ ...inv, s: undefined, f: { sp: 'running', km: 12 } }))).f, { sp: 'running', min: 55, km: 12 });
  const m = P.unpack(P.packRdv(R.invite({ ...inv, s: undefined, f: { sp: 'x-kin', m: { name: 'Kin-ball', k: 'club', min: 80 } } }))).f; assert.equal(m.m.name, 'Kin-ball'); assert.equal(m.sp, '');
});
test('le lieu ne part que dans l’invitation', () => { assert.ok(!JSON.stringify(R.answer({ ...rep, pl: 'Salle du port', w: 'Salle du port' })).includes('port')); assert.equal(R.invite({ ...inv, pl: '' }).w, undefined); assert.equal(P.unpack(P.packRdv(R.answer(rep))).pl, undefined); });
test('liens abîmés ou trafiqués : refusés ou nettoyés', () => {
  const o = R.invite(inv), bad = x => P.unpack(code({ ...o, ...x })); assert.ok(bad({}));
  for (const x of [{ v: 2 }, { id: '<b>' }, { id: 3 }, { p: 'a b' }, { d: '2027-02-31' }, { d: '2027-1-2' }, { d: 20270102 }, { h: '24:00' }, { h: '' }, { h: ['18:30'] }, { at: '1' }, { at: -1 }, { s: null }, { s: {} }, { s: R.answer(rep) }, { s: { ...o.s, i: [{ ex: 'nul' }] } }, { s: undefined, f: null }, { s: undefined, f: { sp: 'nul' } }, { s: undefined, f: { sp: 'toString' } }]) assert.equal(bad(x), null, JSON.stringify(x));
  const r = bad({ n: ' A\u202elex\n' + 'x'.repeat(99), w: { a: 1 }, mn: 1e9, at: 9e13, own: true, __proto__: { x: 1 } }); assert.ok(r.n.startsWith('A lex x') && r.n.length <= 30); assert.equal(r.pl, undefined); assert.equal(r.mn, 60); assert.ok(r.at <= Date.now()); assert.equal(r.own, undefined);
  assert.equal(bad({ n: 5 }).n, ''); assert.equal(bad({ w: 'x'.repeat(500) }).pl.length, 80);
  for (const x of [{ y: 2 }, { y: true }, { y: undefined }, { h: 'x' }]) assert.equal(P.unpack(code({ ...R.answer(rep), ...x })), null);
  assert.equal(P.unpack(code({ v: 1, k: 'p', n: 'P', s: [R.invite(inv)], wk: [] })), null);
});
test('réponses : plusieurs amis, la plus récente compte, changement d’heure', () => {
  const x = { id: 'a', date: '2027-01-02', h: '18:30', rv: { id: 'rabcd1', r: [] } }, y = o => R.merge(x.rv, { ...rep, ...o });
  assert.ok(y({})); assert.ok(!y({})); assert.ok(!y({ y: 0, at: 1500 })); assert.ok(y({ p: 'plea', n: 'Léa', at: 5 })); assert.ok(y({ p: 'pnina', n: '', y: 0, at: 5 }));
  assert.deepEqual(R.people(x), { yes: ['Karim', 'Léa'], old: [], no: [''] }); assert.equal(R.list(['Karim', 'Léa']), 'Karim et Léa'); assert.equal(R.list(['']), 'un ami'); assert.equal(R.list(['A', 'B', 'C', 'D']), 'A, B et 2 autres');
  x.h = '19:00'; assert.deepEqual(R.people(x).old, ['Karim', 'Léa']); assert.deepEqual(R.people(x, true).yes, ['Karim', 'Léa']); // faite : l'heure notée est celle du vrai départ
  assert.ok(y({ h: '19:00', at: 3000 })); assert.deepEqual([R.people(x).yes, R.people(x).old], [['Karim'], ['Léa']]); assert.ok(y({ y: 0, at: 4000 })); assert.deepEqual(R.people(x).yes, []);
  for (let i = 0; i < 50; i++) y({ p: 'pami' + i }); assert.equal(x.rv.r.length, R.MAX); assert.ok(R.okRdv(x.rv));
  const g = { date: '2027-01-02', h: '18:30', rv: { id: 'rabcd1', p: 'pmoi', n: 'Alex', d: '2027-01-02', h: '18:30', at: 1 } }; assert.deepEqual(R.people(g).yes, ['Alex']); g.date = '2027-01-03'; assert.deepEqual(R.people(g).old, ['Alex']); assert.deepEqual(R.people({}), { yes: [], old: [], no: [] });
});
test('sans réponse : les prénoms écrits suffisent, une réponse les remplace', () => {
  const x = { id: 'a', date: '2027-01-02', h: '18:30', rv: { id: 'rabcd1', a: 'Karim, Léa et Zoé', s: '2027-01-02 18:30', r: [] } }; assert.ok(R.okRdv(x.rv)); assert.ok(!R.okRdv({ ...x.rv, a: 3 })); assert.ok(!R.okRdv({ ...x.rv, s: {} }));
  assert.deepEqual(R.people(x).yes, ['Karim', 'Léa', 'Zoé']);
  R.merge(x.rv, { ...rep, n: 'karim B', y: 0 }); assert.deepEqual([R.people(x).yes, R.people(x).no], [['Léa', 'Zoé'], ['karim B']]);
  R.merge(x.rv, { ...rep, p: 'plea', n: '' }); assert.deepEqual(R.people(x).yes, ['Léa', 'Zoé']); // réponse sans prénom : le premier qui manque
  x.h = '19:00'; assert.deepEqual(R.people(x).old, ['Léa', 'Zoé']); assert.deepEqual(R.people(x, true).yes, ['Léa', 'Zoé']); x.rv.s = '2027-01-02 19:00'; assert.deepEqual([R.people(x).yes, R.people(x).old], [['Léa', 'Zoé'], []]);
});
test('date passée : Nouvel An et changement d’heure', () => {
  const at = (...a) => +new Date(...a); assert.ok(!R.over('2026-12-31', '23:30', 90, at(2027, 0, 1, 0, 45))); assert.ok(R.over('2026-12-31', '23:30', 90, at(2027, 0, 1, 1, 1)));
  assert.ok(!R.over('2027-03-28', '02:30', 60, at(2027, 2, 28, 1, 59))); assert.ok(R.over('2027-03-28', '10:00', 60, at(2027, 2, 28, 11, 1))); assert.ok(!R.over('2027-01-02', '', 60, at(2027, 0, 2, 22)));
});
test('sauvegarde : champ facultatif et contrôlé, anciennes données lues', () => {
  const o = JSON.parse(JSON.stringify(S)), rv = { id: 'rabcd1', r: [rep].map(({ id, ...x }) => x) }, pl = v => isBackup({ ...o, plan: [{ id: 'a', tpl: t.id, date: '2027-01-02', ...v }] });
  assert.ok(pl({})); assert.ok(pl({ rv })); assert.ok(pl({ rv: { id: 'rabcd1', p: 'pmoi', n: 'Alex', pl: 'Ici', d: '2027-01-02', h: '18:30', at: 1 } }));
  for (const x of [null, {}, { ...rv, id: '"' }, { ...rv, pl: 3 }, { ...rv, r: [{ ...rv.r[0], y: 'x' }] }, { ...rv, r: [null] }, { id: 'rabcd1', p: 'pmoi', n: 'A' }]) assert.ok(!pl({ rv: x }), JSON.stringify(x));
  const e = { id: 'e', date: '2027-01-02', kind: 'entr', min: 60, feel: 0 }; assert.ok(isBackup({ ...o, events: [{ ...e, rv }] })); assert.ok(!isBackup({ ...o, events: [{ ...e, rv: 1 }] }));
});
