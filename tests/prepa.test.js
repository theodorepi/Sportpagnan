import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../js/prepa.js';
import { addDays, kdate, DAY } from '../js/logic.js';
import { SPORTS } from '../js/sports.js';
import { build, okSeq, total } from '../js/seances.js';
import { okPlan, plan as dater } from '../js/plans.js';
import { ALLURE } from '../js/course.js';

const J = '2026-12-30', run = SPORTS.find(s => s.id === 'running'), v0 = (base, long, al = 6, o = {}) => ({ sem: [base, base, base, base], base, long, al, n: 12, jours: Array.from({ length: 7 }, () => ({ n: 0, km: 0 })), ...o });
const course = (date, km, o = {}) => ({ id: 'c1', sp: 'running', kind: 'match', date, km, min: 60, feel: 0, opp: 'La course', ...o }), D = id => P.DIST.find(d => d.id === id);
const va = (ok, m, ou) => { if (!ok) assert.fail(m + ou()); };
let n = 0; const uid = () => 'u' + (n++).toString(36);

test('aucune semaine absurde, sur plus de 60 000 combinaisons de distance, délai, volume, jours et allure', () => {
  let vus = 0, pris = 0; const dit = (...x) => x.join(' ');
  for (const d of P.DIST) for (let base = 2; base <= 100; base += 3.5) for (const part of [.2, .3, .4, .55, .8]) for (let sem = 0; sem <= 26; sem += 1) for (let nb = d.jours; nb <= 6; nb++) for (const al of [4.2, 6, 8.5]) {
    vus++; const v = v0(base, base * part, al), date = addDays(J, sem * 7 + sem % 7), non = P.refus(d, v, J, date);
    if (non) { assert.ok(['rien', 'court', 'volume', 'long'].includes(non.k)); if (non.k === 'long') assert.ok(non.a < non.b || d.id === '42', dit(d.id, base, part, sem, nb)); continue; }
    if (!P.tient(d, v, Math.min(d.max, P.combien(J, date)), nb)) { assert.ok(nb < 4, dit('trop peu de jours', d.id, base, part, sem, nb, al)); continue; }
    pris++; const W = P.semaines(d, v, Math.min(d.max, P.combien(J, date)), nb), av = [v.long]; let haut = base;
    W.forEach((w, i) => {
      const ou = () => dit(d.id, 'base', base, 'part', part, 'sem', sem, 'jours', nb, 'allure', al, 'S', i + 1, JSON.stringify(w.l.map(s => s.r + s.km))), km = w.l.map(s => s.km), max = Math.max(...km);
      va(km.length > 0 && km.length <= nb, 'nombre ', ou); va(Math.min(...km) >= 2.49, 'trop courte ', ou);
      va(max <= Math.max(...av.slice(-4)) * 1.1 + 1e-6, 'bond de sortie ', ou); av.push(max);
      va(w.km <= haut * 1.1 + 1, 'hausse ', ou); if (w.k === 'monte') haut = Math.max(haut, w.km);
      const vif = w.l.reduce((t, s) => t + (s.vif || 0), 0); va(vif <= Math.max(1, w.km * .3) + 1e-9, 'trop de vite ', ou);
      const lg = w.l.find(s => s.r === 'l'); if (lg) { va(max === lg.km, 'la longue est la plus longue ', ou); va(lg.km <= d.lmax && lg.km * al <= d.tmax + 1e-6, 'trop longue ', ou); }
      va(!!lg === (i < W.length - 1), 'sortie longue ', ou);
      if (d.id === '42' && lg && w.k === 'monte' && W[i - 1]?.k === 'monte') va(!(lg.km >= 25 && W[i - 1].l[0].km >= 25), 'deux très longues de suite ', ou);
      if (w.k === 'baisse') va(w.km <= (W[i - 1]?.km ?? base), 'l’allègement baisse ', ou);
    });
    const top = Math.max(...W.filter(w => w.k !== 'baisse').map(w => w.km)); assert.ok(W.at(-1).km / top <= .62, dit('dernière semaine', d.id, base, part, sem, nb));
    assert.ok(top <= Math.max(base * 2, 0) + 1.5, 'plus du double');
  }
  assert.ok(vus > 60000 && pris > 25000, dit(vus, pris));
});

test('plan daté : jours choisis, rien la veille ni le jour J, matchs évités, à cheval sur le Nouvel An et le changement d’heure', () => {
  const match = (date, sp = 'volley') => ({ id: 'm' + date, ...(sp !== 'volley' && { sp }), kind: 'match', date, min: 90, feel: 0 }); let vus = 0;
  for (const [id, km, base, long] of [['5', 5, 15, 6], ['10', 10, 22, 9], ['21', 21.1, 30, 12], ['42', 42.2, 40, 18]]) for (let sem = 5; sem < 20; sem += 2) for (let dec = 0; dec < 7; dec++) for (const jours of [[2, 4, 0], [1, 3, 6], [2, 4, 5, 0], [1, 2, 3, 4, 5, 6], [5, 6, 0], [3, 6]]) {
    const d = D(id), date = addDays(J, sem * 7 + dec), v = v0(base, long), ev = [match(addDays(date, -14)), match(addDays(date, -20)), match(addDays(date, -23), 'running'), course(date, km)];
    const p = P.plan({ e: ev[3], d, v, jours, today: J, events: ev }); assert.ok(p, id + jours); vus++;
    const l = p.sem.flatMap(w => w.l), ds = l.map(s => s.date); assert.equal(new Set(ds).size, ds.length, 'deux séances le même jour');
    assert.ok(p.from >= J && p.sem.at(-1).from === addDays(date, -6));
    p.sem.forEach(w => w.l.forEach(s => { assert.ok(s.date >= w.from && s.date <= addDays(w.from, 6)); assert.equal(s.d, kdate(s.date).getDay()); }));
    ds.forEach(x => { assert.ok(x < addDays(date, -1), 'veille'); assert.ok(!ev.some(e => e.date === x), 'match ' + x); });
    const dur = l.filter(s => s.r !== 'f').sort((a, b) => a.date < b.date ? -1 : 1); dur.forEach((s, i) => { if (i) assert.ok(Math.round((kdate(s.date) - kdate(dur[i - 1].date)) / DAY) > 1, `deux grosses séances à la suite ${id} ${jours} ${s.date}`); });
  }
  assert.ok(vus > 900); assert.equal(P.roles([6, 0], v0(20, 8)), null);
});

test('refus : la raison et ce qui est possible', () => {
  const r = (id, v, sem) => P.refus(D(id), v, J, addDays(J, sem * 7));
  assert.equal(r('10', v0(0, 0, 6, { n: 0 }), 10).k, 'rien'); assert.equal(r('10', v0(20, 8), 2).k, 'court');
  const m = r('42', v0(15, 8), 18); assert.equal(m.k, 'volume'); assert.equal(m.b, 25); assert.ok(m.autre);
  const s = r('21', v0(18, 8), 8); assert.equal(s.k, 'long'); assert.ok(s.a < s.b && s.sem > 8); assert.equal(s.autre.id, '10'); assert.equal(r('21', v0(18, 8), s.sem), null);
  assert.equal(r('21', v0(30, 13), 10), null); assert.equal(r('42', v0(35, 15), 18), null);
  assert.equal(P.sait('running', 21.1), true); assert.equal(P.sait('running', 30), false); assert.equal(P.sait('trail', 21), false);
});

test('refus : personne n’est écarté à tort', () => {
  const r = (id, v, sem) => P.refus(D(id), v, J, addDays(J, sem * 7));
  assert.equal(r('10', v0(10, 4, 7), 10), null, 'débutant à 10 km par semaine, dix semaines');
  assert.equal(r('10', v0(23, 10), 3), null, 'déjà prêt à trois semaines : tenir puis lever le pied');
  const c = r('21', v0(20, 14, 6), 2); assert.equal(c.k, 'court'); assert.equal(c.autre, undefined, 'pas de 5 km proposé à qui court déjà la distance');
  const l = r('21', v0(20, 8), 3); assert.equal(l.k, 'court'); assert.ok(l.autre);
});

test('volume réel : quatre périodes de sept jours, estimé quand la distance manque, le reste ignoré', () => {
  const a = (j, km, min, o = {}) => ({ sp: 'running', date: addDays(J, -j), min, e: { km, min }, ...o }), l = [a(0, 5, 30), a(8, 10, 60), a(15, 6, 36), a(22, 0, 60), a(29, 14, 84), a(40, 30, 200), a(3, 40, 90, { sp: 'velo' }), a(6, 5, 30, { sp: 'trail' })], v = P.vecu(l, J);
  assert.deepEqual(v.sem.map(Math.round), [10, 6, 10, 10]); assert.ok(Math.abs(v.base - 9) < .3); assert.equal(v.long, 14); assert.equal(v.n, 5);
  assert.equal(P.vecu([], J).base, 0);
});

test('jours : ceux où l’on court déjà, sans le club ni les matchs, jamais collés', () => {
  const jours = Array.from({ length: 7 }, (_, i) => ({ n: { 0: 7, 3: 6, 2: 3 }[i] || 0, km: { 0: 84, 3: 40, 2: 15 }[i] || 0 })), v = v0(25, 12, 6, { jours, n: 10 });
  assert.deepEqual(P.proposer(v, {}, D('21'), 0), [2, 3, 0]); assert.ok(!P.proposer(v, { 3: ['volley'] }, D('21'), 0).includes(3));
  const club = P.pris([{ id: 'a', sp: 'boxe', kind: 'entr', date: addDays(J, 6), min: 60, feel: 0 }, { id: 'b', sp: 'boxe', kind: 'entr', date: addDays(J, 13), min: 60, feel: 0 }], [['volley', { from: '2026-09-01', to: '2027-06-01', days: { 3: { min: 120 } }, off: [] }], ['foot', null]], J);
  assert.deepEqual(club, { 2: ['boxe'], 3: ['volley'] });
  assert.equal(P.roles([2, 3, 0], v).lg, 0);
  for (let m = 0; m < 128; m++) { const occ = Object.fromEntries([...Array(7).keys()].filter(i => m >> i & 1).map(i => [i, ['volley']])); for (const d of P.DIST) for (const v of [v0(20, 8), v0(25, 12, 6, { jours, n: 10 })]) { const l = P.proposer(v, occ, d, 0); assert.ok(l.length >= 3 && new Set(l).size === l.length); assert.ok(P.roles(l, v), JSON.stringify([l, occ])); } }
});

test('le plan devient un programme valable, aux distances exactes, avec l’allure de la course', () => {
  const e = course(addDays(J, 84), 21.1), v = v0(24, 10), p = P.plan({ e, d: D('21'), v, jours: [2, 4, 0], today: J, events: [e] }), { p: pg, seqs } = P.ranger(p, e, uid);
  assert.ok(okPlan(pg) && okPlan(JSON.parse(JSON.stringify(pg)))); assert.ok(seqs.every(okSeq)); assert.equal(pg.n, p.n); assert.equal(Object.keys(pg.ov).length, p.n); assert.ok(!okPlan({ ...pg, co: { e: '<b>', d: e.date, km: 21 } }));
  for (const w of p.sem) for (const s of w.l) { const t = total({ b: build(s.b) }, run, 6); assert.ok(!t.est && Math.abs(t.km - s.km) < .001, s.name); if (s.r === 'v') assert.ok(build(s.b).some(b => b.st.some(x => ALLURE.test(x.n)))); }
  const o = dater(pg, p.from, 'pp', s => seqs.find(q => q.id === s.ref), () => run, uid); assert.deepEqual(o.events.map(x => x.date).sort(), p.sem.flatMap(w => w.l.map(s => s.date)).sort()); assert.ok(o.events.every(x => x.date < addDays(e.date, -1) && x.pg === 'pp'));
});

test('plan refait en route : même tout près de la course ou après un arrêt, il reste raisonnable', () => {
  for (const d of P.DIST) for (const v of [v0(6, 3), v0(8, 4), v0(12, 6), v0(40, 18)]) for (let n = 1; n <= d.max; n++) for (const doux of [false, true]) P.semaines(d, v, n, 3, { doux }).forEach(w => assert.ok(w.l.length) || w.l.forEach(s => assert.ok(s.km > 0 && s.km <= Math.max(d.lmax, 3)), JSON.stringify([d.id, v.base, n])));
});
