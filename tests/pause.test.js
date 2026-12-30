import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../js/pause.js';
import { addDays, kdate } from '../js/logic.js';
import { PROGS, make } from '../js/programmes.js';
import { progress, weekRuns } from '../js/bilans.js';
import { isBackup, mend } from '../js/store.js';

let n = 0; const uid = () => 'x' + n++;
const ctx = (today, o = {}) => ({ today, done: x => x.tpl ? !!x.log : !!(x.feel || x.ok), busy: () => false, club: e => !e.tpl && e.kind === 'entr' && e.sp === 'volley', back: () => true, twin: () => false, log: () => '', ...o });
const st = o => ({ plan: [], events: [], prog: [], paus: [], ...o });
const ev = (id, date, o = {}) => ({ id, date, sp: 'running', kind: 'entr', min: 60, feel: 0, ...o }), pl = (id, date, o = {}) => ({ id, date, tpl: 't', ...o });
const dates = (s, k = 'plan') => s[k].map(x => x.date).sort(), snap = s => JSON.stringify([[...s.plan].sort((a, b) => a.id < b.id ? -1 : 1), [...s.events].sort((a, b) => a.id < b.id ? -1 : 1), s.prog]);
// Programme prêt : lundi, mercredi, vendredi, dès le lundi 4 janvier 2027
const force = () => { const o = make(PROGS.find(p => p.id === 'force'), '2027-01-04', [1, 3, 5], uid); return st({ plan: o.plan, prog: [o.prog] }); };

test('pause : un programme garde son ordre, ses jours et toutes ses séances', () => {
  const s = force(), was = [...s.plan], order = s.plan.map(x => x.id), c = ctx('2027-01-12'); s.plan.forEach(x => { if (x.date < c.today) x.log = 'l'; });
  P.declare(s, { id: 'p', from: '2027-01-12', to: '2027-01-14' }, c); // mardi à jeudi : le mercredi saute
  assert.deepEqual([...s.plan].sort((a, b) => a.date < b.date ? -1 : 1).map(x => x.id), order);
  assert.equal(new Set(dates(s)).size, was.length); assert.ok(s.plan.every(x => [1, 3, 5].includes(kdate(x.date).getDay()))); assert.ok(!s.plan.some(x => x.date >= '2027-01-12' && x.date < '2027-01-15'));
  assert.equal(dates(s)[4], '2027-01-15'); assert.equal(dates(s).at(-1), '2027-03-01');
});
// Programme de la personne : mercredi et dimanche, dès le lundi 4 janvier 2027
const perso = (n = 3, o = {}) => st({ prog: [{ id: 'g', p: 'q', from: '2027-01-04', days: [] }], events: Array.from({ length: n }, (_, k) => [ev('i' + k, addDays('2027-01-06', 7 * k), { pg: 'g', pw: k }), ev('l' + k, addDays('2027-01-10', 7 * k), { pg: 'g', pw: k })]).flat(), ...o });
const of = (s, k) => s.events.filter(e => e.id[0] === k).map(e => e.date.slice(5)).sort();
test('pause : programme de la personne, une pause courte saute la séance, une longue recule de semaines entières', () => {
  const go = (from, to, today = from) => { const s = perso(); s.events[0].feel = 3; const c = ctx(today), was = snap(s), p = P.declare(s, { id: 'p', from, to }, c), r = [of(s, 'i'), of(s, 'l'), s.prog[0].from.slice(5), p.ev.map(e => e.id)]; if (today === from) { P.declare(s, { id: 'p' }, c); assert.equal(snap(s), was); } return r; };
  assert.deepEqual(go('2027-01-12', '2027-01-14'), [['01-06', '01-20'], ['01-10', '01-17', '01-24'], '01-04', ['i1']]);
  assert.deepEqual(go('2027-01-12', '2027-01-15'), [['01-06', '01-20', '01-27'], ['01-10', '01-24', '01-31'], '01-11', []]);
  assert.deepEqual(go('2027-01-11', '2027-01-20'), [['01-06', '01-27'], ['01-10', '01-24', '01-31'], '01-11', ['i1']]); // dix jours : une semaine, et le mercredi encore pris est sauté
  assert.deepEqual(go('2027-01-11', '2027-01-17', '2027-01-21'), [['01-06', '01-27'], ['01-10', '01-24', '01-31'], '01-11', ['i1']]); // après coup, rien dans le passé
  { const s = perso(); s.events[0].feel = 3; s.events = s.events.filter(e => e.id[0] === 'i'); const o = snap(s); P.declare(s, { id: 'p', from: '2027-01-14', to: '2027-01-19' }, ctx('2027-01-14')); assert.equal(snap(s), o); } // six jours entre deux mercredis : rien n'est manqué, rien ne bouge
  const s = perso(); P.declare(s, { id: 'p', from: '2027-01-06', to: '2027-01-07' }, ctx('2027-01-05')); assert.deepEqual([of(s, 'i')[0], of(s, 'l')[0], s.events.length], ['01-13', '01-17', 6]); // pas commencé : il attend
});
test('pause : retirée des jours plus tard, après des séances notées', () => {
  const s = perso(3, { plan: [pl('t1', '2027-01-12', { pg: 'h' }), pl('t2', '2027-01-14', { pg: 'h' }), pl('t3', '2027-01-19', { pg: 'h' })] }); s.prog.push({ id: 'h', p: 'force', from: '2027-01-12', days: [2, 4] }); s.events[0].feel = 3;
  s.events.push(ev('c1', '2027-01-12', { sp: 'volley' }), ev('c2', '2027-01-14', { sp: 'volley' }), ev('c3', '2027-01-16', { sp: 'volley' }));
  P.declare(s, { id: 'p', from: '2027-01-11', to: '2027-01-17' }, ctx('2027-01-11')); assert.ok(!s.events.some(e => e.id[0] === 'c'));
  // Le mardi, elle est allée au volley et a fait la première séance de force
  s.events.push(ev('n', '2027-01-12', { sp: 'volley', feel: 4 })); const twin = x => s.events.some(e => e.feel && e.date === x.date && e.sp === x.sp), log = x => x.date === '2027-01-12' ? 'log1' : '';
  P.declare(s, { id: 'p' }, ctx('2027-01-15', { twin, log }));
  assert.deepEqual(s.events.filter(e => e.sp === 'volley').map(e => e.id).sort(), ['c2', 'c3', 'n']); assert.equal(s.plan.find(x => x.id === 't1').log, 'log1');
  assert.ok(s.plan.every(x => x.log || x.date >= '2027-01-15')); assert.deepEqual(s.paus, []);
});
test('pause : programme arrêté ou refait entre-temps, rien ne revient en double', () => {
  const c = ctx('2027-01-12'), s = perso(); s.events[0].feel = 3; P.declare(s, { id: 'p', from: '2027-01-12', to: '2027-01-14' }, c); const t = structuredClone(s);
  s.prog = []; s.events = s.events.filter(e => e.feel); P.declare(s, { id: 'p' }, c); assert.equal(s.events.length, 1);
  P.forget(t, 'g'); const n = t.events.length; P.declare(t, { id: 'p' }, c); assert.equal(t.events.length, n);
});
test('pause : retirées, absents, matchs, et tout revient à la suppression', () => {
  const s = force(); s.events = [ev('a', '2027-01-12'), ev('v', '2027-01-13', { sp: 'volley', auto: '2027-01-13' }), ev('m', '2027-01-16', { kind: 'match', sp: 'volley' }), ev('f', '2027-01-12', { feel: 3 })]; const c = ctx('2027-01-12'), was = snap(s);
  const p = P.declare(s, { id: 'p', from: '2027-01-12', to: '2027-01-18' }, c);
  assert.deepEqual(s.events.map(e => e.id), ['m', 'f']); assert.deepEqual(p.ev.map(e => e.id), ['a', 'v']); assert.ok(P.okPause(p));
  P.declare(s, { id: 'p' }, c); assert.equal(snap(s), was); assert.deepEqual(s.paus, []);
  P.declare(s, { id: 'p', from: '2027-01-12', to: '2027-01-20', keep: 1 }, c); assert.equal(s.events.find(e => e.id === 'a').date, '2027-01-26');
});
test('pause : reprise plus tôt, comme si la pause avait été plus courte', () => {
  const a = force(), b = structuredClone(a), run = ev('a', '2027-01-15'); a.events = [run]; b.events = [{ ...run }];
  P.declare(a, { id: 'p', from: '2027-01-11', to: '2027-01-24' }, ctx('2027-01-11')); P.declare(a, { id: 'p', from: '2027-01-11', to: '2027-01-13' }, ctx('2027-01-14'));
  P.declare(b, { id: 'p', from: '2027-01-11', to: '2027-01-13' }, ctx('2027-01-14')); assert.equal(snap(a), snap(b)); assert.equal(a.events.length, 1);
});
test('pause : après coup, rien ne se place dans le passé et ce qui est fait ne bouge pas', () => {
  const s = force(), c = ctx('2027-01-20'); s.plan.forEach(x => { if (x.date < '2027-01-11') x.log = 'l'; }); s.plan.find(x => x.date === '2027-01-13').log = 'l';
  P.declare(s, { id: 'p', from: '2027-01-11', to: '2027-01-17' }, c);
  assert.ok(s.plan.every(x => x.log || x.date >= c.today)); assert.equal(s.plan.filter(x => x.date === '2027-01-13').length, 1); assert.equal(new Set(dates(s)).size, 24);
});
test('pause : deux pauses qui se touchent n’en font qu’une, dans les deux sens, au Nouvel An et au changement d’heure', () => {
  for (const [a, b, z] of [[['2026-12-28', '2026-12-31'], ['2027-01-01', '2027-01-05'], ['2026-12-28', '2027-01-05']], [['2027-03-27', '2027-03-30'], ['2027-03-20', '2027-03-26'], ['2027-03-20', '2027-03-30']]]) {
    const s = force(), t = structuredClone(s), was = snap(s), c = ctx(z[0]); P.declare(s, { id: 'a', from: a[0], to: a[1] }, c); const p = P.declare(s, { id: 'b', from: b[0], to: b[1] }, c); P.declare(t, { id: 'c', from: z[0], to: z[1] }, c);
    assert.deepEqual([p.from, p.to, s.paus.length], [...z, 1]); assert.equal(snap(s), snap(t)); P.declare(s, { id: 'b' }, c); assert.equal(snap(s), was);
  }
  const s = force(), was = snap(s), c = ctx('2027-01-04'); P.declare(s, { id: 'a', from: '2027-01-05', to: '2027-01-07' }, c); P.declare(s, { id: 'b', from: '2027-01-20', to: '2027-01-22' }, c); assert.equal(s.paus.length, 2);
  P.declare(s, { id: 'a' }, c); assert.deepEqual(s.paus.map(p => p.id), ['b']); P.declare(s, { id: 'b' }, c); assert.equal(snap(s), was);
});
test('pause : oubliée puis notée pendant une autre pause, rien ne retombe dans celle en cours', () => {
  const s = perso(), c = ctx('2027-01-22'); P.declare(s, { id: 'a', from: '2027-01-21', to: '2027-01-25' }, ctx('2027-01-19')); P.declare(s, { id: 'b', from: '2027-01-17', to: '2027-01-17' }, c);
  assert.deepEqual(s.paus.map(p => p.id), ['b', 'a']); assert.ok(!s.events.some(e => e.date >= c.today && P.on(s.paus, e.date)));
});
test('pause : programme ajouté ou séance commencée pendant la pause', () => {
  const s = st({ paus: [{ id: 'p', from: '2027-01-04', to: '2027-01-08', pl: [], ev: [], mv: [], pf: {} }] }), f = force(); s.plan = f.plan; s.prog = f.prog; s.plan[3].x = 1;
  P.refit(s, ctx('2027-01-04')); assert.equal(dates(s)[0], '2027-01-11'); assert.ok(P.okPause(s.paus[0]));
  const o = st({ events: [ev('a', '2027-01-04')] }); P.declare(o, { id: 'p', from: '2027-01-04', to: '2027-01-04' }, ctx('2027-01-04', { busy: x => x.id === 'a' })); assert.equal(o.events.length, 1);
});
test('pause : aperçu fidèle, sans toucher au planning', () => {
  const s = force(); s.events = [ev('a', '2027-01-05'), ev('m', '2027-01-09', { kind: 'match' })]; const was = JSON.stringify(s), c = ctx('2027-01-04'), b = P.copy(s), p = P.declare(b, { id: 'p', from: '2027-01-04', to: '2027-01-10' }, c), d = P.compare(s, b, p, c);
  assert.equal(JSON.stringify(s), was); assert.equal(d.prog[0].next.date, '2027-01-11'); assert.equal(d.prog[0].end, addDays(d.prog[0].was, 7)); assert.deepEqual([d.out.map(x => x.id), d.stay.map(x => x.id)], [['a'], ['m']]);
});
test('pause : séries de semaines et objectifs', () => {
  const l = [{ from: '2027-01-14', to: '2027-01-24' }], off = P.spare(l), d = ['2027-01-05', '2027-01-12', '2027-01-26'];
  assert.equal(P.count(l, '2027-01-11', '2027-01-18'), 4); assert.deepEqual(weekRuns(d, '2027-01-27', off), { cur: 3, best: 3 }); assert.deepEqual(weekRuns(d, '2027-01-27'), { cur: 1, best: 2 });
  assert.equal(weekRuns(['2027-01-05'], '2027-01-27', P.spare([{ from: '2027-01-11', to: '2027-01-13' }])).cur, 0); // trois jours n'excusent pas une semaine
  const as = d.concat('2027-01-06', '2027-01-27').map(date => ({ date, sp: 'running', min: 60 })), o = { sp: '', m: 'n', per: 'week', v: 2 }, c = (a, b) => P.count(l, a, b);
  assert.equal(progress(as, o, '2027-01-27', c).run, 2); assert.equal(progress(as, o, '2027-01-27').run, 1); assert.equal(progress(as.filter(a => a.date !== '2027-01-12'), o, '2027-01-27', c).run, 1); // rythme pas tenu avant la pause
});
test('pause : contrôlée dans une sauvegarde', () => {
  const s = { v: 1, tpls: [], logs: [], plan: [], custom: [] }, p = { id: 'p', from: '2027-01-04', to: '2027-01-08', pl: [pl('a', '2027-01-05')], ev: [ev('b', '2027-01-05')], mv: [['c', '2027-01-04', '2027-01-11']], pf: { g: 1 } };
  assert.ok(isBackup(s)); assert.ok(isBackup({ ...s, paus: [p] }));
  for (const o of [{ from: '2027-02-01' }, { to: 'x' }, { ev: [{ ...p.ev[0], sp: '"><b' }] }, { ev: [{ id: 'z' }] }, { mv: [['c', 1, 2]] }, { pf: null }, { pl: 3 }]) assert.ok(!isBackup({ ...s, paus: [{ ...p, ...o }] }), JSON.stringify(o));
  const m = { ...s, paus: [{ id: 'q', from: '2027-01-04', to: '2027-01-05' }, { id: 'r', from: 'x', to: 'y' }] }; mend(m); assert.equal(m.paus.length, 1);
});
test('pause : un plan calé sur une course ne recule jamais, il saute les séances de la pause', () => {
  const s = perso(), fin = s.events.at(-1).date, n = s.events.length, c = ctx('2027-01-12', { fixe: () => true }); P.declare(s, { id: 'a', from: '2027-01-12', to: '2027-01-18' }, c);
  assert.equal(s.events.at(-1).date, fin); assert.ok(s.events.length < n); assert.deepEqual(s.paus[0].mv, []); assert.ok(!s.events.some(e => P.on(s.paus, e.date) && e.date >= c.today));
  P.declare(s, { id: 'a' }, c); assert.equal(s.events.length, n);
});
test('pause prévue plus tard : la reprise annoncée est la première séance après elle, pas celle d’aujourd’hui', () => {
  const s = force(), c = ctx('2027-01-04'), b = P.copy(s), p = P.declare(b, { id: 'p', from: '2027-01-11', to: '2027-01-17' }, c);
  assert.equal(P.compare(s, b, p, c).prog[0].next.date, '2027-01-18');
});
