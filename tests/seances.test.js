import test from 'node:test';
import assert from 'node:assert/strict';
import { SPORTS, FAMS, sportOf, like } from '../js/sports.js';
import { hasSol } from '../js/sols.js';
import * as Q from '../js/seances.js';

const run = SPORTS.find(s => s.id === 'running'), esc = SPORTS.find(s => s.id === 'escalade'), nat = SPORTS.find(s => s.id === 'natation');
const mk = (s, id) => ({ id: 'q1', sp: s.id, name: 'x', ty: id, b: Q.build(Q.typeOf(s, id).b) });

test('chaque sport a une icône, une famille et des types valables', () => {
  for (const s of SPORTS) {
    assert.ok(hasSol(s.id), s.id); assert.ok(FAMS[s.f], s.id);
    const ts = Q.typesOf(s); assert.ok(ts.length >= 3, s.id); assert.equal(new Set(ts.map(t => t.id)).size, ts.length, s.id);
    for (const t of ts) { const q = { id: 'a', sp: s.id, name: t.name, b: Q.build(t.b) }, r = Q.total(q, s); assert.ok(Q.okSeq(q), s.id + t.id); assert.ok(r.min >= 10 && r.min <= 420, `${s.id} ${t.id} ${r.min}`); Q.flat(q).forEach(x => assert.ok(!/NaN|undefined/.test(Q.qty(x)))); }
  }
});
test('un sport ajouté à la main a aussi des types', () => { for (const k of ['club', 'dist', 'temps']) assert.ok(Q.typesOf({ id: 'xyz', k }).length); });
test('durée et distance d’une séance', () => {
  const q = { sp: 'running', b: [{ r: 3, st: [{ n: 'a', u: 'd', v: 1000, z: 2 }, { n: 'r', u: 't', v: 60, z: 0 }] }] }; const t = Q.total(q, run, 6);
  assert.ok(t.est && t.km > 3 && t.km < 3.6); assert.ok(t.min >= 19 && t.min <= 21);
  assert.deepEqual(Q.total({ sp: 'natation', b: [{ r: 4, st: [{ n: 'a', u: 'd', v: 50, z: 2 }, { n: 'Repos', u: 't', v: 20, z: 0 }] }] }, nat).km, .2);
});
test('les quantités se lisent bien', () => { assert.equal(Q.qty({ u: 't', v: 90 }), '1:30'); assert.equal(Q.qty({ u: 'd', v: 400 }), '400 m'); assert.equal(Q.qty({ u: 'r', v: 1, w: 'blocs' }), '1 bloc'); assert.equal(Q.qty({ u: 'r', v: 3, w: 'blocs' }), '3 blocs'); });
test('séance guidée : le temps qui passe, la pause et le téléphone endormi', () => {
  const q = { id: 'q', sp: 'running', name: 'x', b: [{ r: 2, st: [{ n: 'Vite', u: 't', v: 30, z: 4 }, { n: 'Trot', u: 't', v: 30, z: 0 }] }, { r: 1, st: [{ n: '400', u: 'd', v: 400, z: 3 }] }] }, v = Q.begin(q, 0);
  assert.equal(Q.sync(v, 29000), false); assert.equal(Q.sync(v, 31000), true); assert.equal(v.n, 1); assert.equal(v.from, 30000);
  Q.pause(v, 40000); assert.equal(Q.sync(v, 900000), false); Q.pause(v, 50000); assert.equal(Q.sync(v, 69000), false); assert.equal(Q.sync(v, 71000), true); assert.equal(v.n, 2);
  Q.sync(v, 500000); assert.equal(v.n, 4); assert.equal(v.from, 130000); assert.equal(v.done, 0); // s'arrête sur l'étape au chrono libre
  Q.next(v, 220000); assert.equal(v.done, 220000);
  const r = Q.result(v, run, 6, 1e9); assert.equal(r.min, 3.5); assert.deepEqual(r.laps, [{ t: '400 m, 400', s: 90 }]); assert.ok(r.est && r.km > .7 && r.km < .85);
});
test('escalade : réussis, ratés et meilleure cotation', () => {
  const v = Q.begin(mk(esc, 'bloc'), 0); Q.sync(v, 15 * 60000); assert.ok(Q.counts(esc, Q.flat(v)[v.n])); v.ok = 5; v.ko = 1; Q.next(v, 16 * 60000); v.ok = 2; v.ko = 3; Q.endAt(v, 18 * 60000);
  const r = Q.result(v, esc, 0, 1e9); assert.equal(r.nb, 7); assert.equal(r.gr, '6A'); assert.equal(r.min, 18); assert.equal(r.laps.length, 2); assert.equal(r.km, 0);
  assert.equal(Q.best(['5+', '6A+', '6A']), '6A+'); assert.equal(Q.best(['6b', '7a', '6c+']), '7a'); assert.equal(Q.gradeRank('Rouge'), -1);
});
test('revenir à l’étape précédente efface son relevé', () => { const v = Q.begin(mk(run, 'vma'), 0); Q.next(v, 5000); Q.next(v, 90000); assert.equal(v.laps.length, 2); Q.prev(v, 91000); assert.equal(v.n, 1); assert.equal(v.laps.length, 1); });
test('trail, VTT et home-trainer ne sont reconnus que si on suit ces sports', () => { assert.equal(sportOf('Trail Run'), 'running'); like(['trail', 'ht']); assert.equal(sportOf('Trail Run'), 'trail'); assert.equal(sportOf('Virtual Ride'), 'ht'); assert.equal(sportOf('Mountain Bike Ride'), 'velo'); like([]); });

test('ateliers : chaque sport a les siens, lisibles et sans doublon', async () => {
  const { SPORTS } = await import('../js/sports.js'), Q = await import('../js/seances.js'), A = await import('../js/ateliers.js');
  for (const s of SPORTS) {
    assert.ok(A.LIB[s.id], s.id); const l = Q.libOf(s).flatMap(g => g.st), names = l.map(x => x.n + x.v + x.u);
    assert.ok(l.length > 9, s.id); assert.equal(new Set(names).size, names.length, s.id + ' ' + names.filter((n, i) => names.indexOf(n) !== i)); assert.ok(Q.okSeq({ id: 'a', sp: s.id, name: 'a', b: [{ r: 1, st: l }] }), s.id);
    l.forEach(x => { const q = A.quick(s, x); assert.ok(q.length === 5 && q.every(v => v > 0), s.id + x.n); });
    const ty = Q.typesOf(s).map(t => t.id); Object.keys(A.LIB[s.id]).flatMap(k => (k.split('#')[1] || '').split(',')).filter(Boolean).forEach(t => assert.ok(ty.includes(t) || /^(cardio|compet|phys|depl|sable)$/.test(t), s.id + ' ' + t));
    const two = Q.typeOf(s, ty.slice(0, 2).join('+')); assert.ok(Q.okSeq({ id: 'a', sp: s.id, name: two.name, ty: two.id, b: Q.build(two.b) }), s.id);
  }
});
test('plusieurs types dans une séance', async () => {
  const { SPORTS } = await import('../js/sports.js'), Q = await import('../js/seances.js'), e = SPORTS.find(s => s.id === 'escalade');
  assert.equal(Q.toggleTy(e, 'bloc', 'voie'), 'bloc+voie'); assert.equal(Q.toggleTy(e, 'bloc+voie', 'bloc'), 'voie'); assert.equal(Q.typeOf(e, 'bloc+voie').name, 'Bloc et voie'); assert.equal(Q.typeOf(e, 'bloc'), Q.typesOf(e)[0]);
  const b = Q.typeOf(e, 'bloc+voie').b; assert.match(b[0], /Échauffement/); assert.match(b.at(-1), /Retour/); assert.equal(b.filter(x => /Échauffement/.test(x)).length, 1);
  assert.ok(Q.detOf(e, '', 'bloc+voie').opts.includes('6A') && Q.detOf(e, '', 'bloc+voie').opts.includes('6a')); assert.equal(Q.detOf(e, '', 'poutre'), null);
});

test('programmes : conformes à leurs sources, planifiés et reportables', async () => {
  const P = await import('../js/programmes.js'), Q = await import('../js/seances.js'), { EXOS } = await import('../js/exos.js'); let n = 0; const uid = () => 'p' + n++;
  const run = P.PROGS[0], tot = w => w.map(b => Q.build(b).reduce((s, x) => s + x.r * x.st.reduce((t, y) => t + y.v, 0), 0) / 60);
  assert.deepEqual(run.run.map(tot), [[28.5, 28.5, 28.5], [29, 29, 29], [25, 25, 25], [31.5, 31.5, 31.5], [31, 31, 30], [34, 33, 35], [35, 35, 35], [38, 38, 38], [40, 40, 40]]);
  for (const p of P.PROGS) { const o = P.make(p, '2026-12-30', p.days, uid), l = [...o.events, ...o.plan]; assert.equal(l.length, P.weeks(p) * p.per); assert.ok(l.every(x => x.date >= '2026-12-30')); assert.deepEqual([...l].map(x => x.date), [...l].map(x => x.date).sort()); assert.ok(P.okProg(o.prog)); assert.ok(o.seqs.every(Q.okSeq)); assert.ok(o.tpls.every(t => t.items.every(i => EXOS.some(e => e.id === i.ex)))); if (p.gap) assert.ok(P.spaced(p.days)); }
  const m = P.PROGS[2], by = {}; 'abcd'.split('').forEach(k => m.t[k][1].forEach(i => { const g = EXOS.find(e => e.id === i.ex).group; by[g] = (by[g] || 0) + i.sets; })); assert.ok(by.Pectoraux === 10 && by.Dos === 10 && by.Quadriceps === 10 && by.Ischios + by.Fessiers === 10, JSON.stringify(by));
  assert.ok(!P.spaced([1, 2, 4])); assert.ok(!P.spaced([0, 1, 3])); assert.ok(P.spaced([0, 2, 4]));
  const o = P.make(run, '2026-12-28', [1, 3, 5], uid), id = o.prog.id; o.events[0].ok = true; P.again([o.events], id, 0, 3, e => !!e.ok, '2026-12-29', uid); assert.equal(o.events.length, 28); assert.equal(o.events[0].date, '2026-12-28'); assert.equal(o.events[1].date, '2027-01-06'); assert.equal(o.events.at(-1).date, '2027-01-04'); assert.equal(o.events.at(-1).pw, 0);
  P.again([o.events], id, 0, 3, e => !!e.ok, '2027-02-01', uid); assert.equal(o.events.length, 28); assert.deepEqual(P.last(o.events, id, 0, 3).map(x => x.date), ['2027-02-01', '2027-02-03', '2027-02-05']);
});

test('profil : meilleures performances et compléments', async () => {
  const L = await import('../js/logic.js'), B = await import('../js/bilans.js'), h = (t, ...work) => ({ t, work });
  const p = L.peak('kg', [h(1, { a: 100, b: 5 }), h(2, { a: 110, b: 1 }, { a: 110, b: 2 })]); assert.deepEqual([p.a, p.b, p.t], [110, 2, 2]); assert.ok(p.e1 > 117.2 && p.e1 < 117.4);
  const c = L.peak('pc', [h(1, { a: 0, b: 12 }), h(2, { a: 20, b: 5 })]); assert.equal(c.b, 12); assert.equal(c.lest.a, 20);
  assert.equal(L.peak('cht', [h(1, { a: 1.9, b: 1 }), h(2, { a: 1.8, b: 1 }, { a: 0, b: 1 })]).a, 1.8); assert.equal(L.peak('kg', []), null);
  const e = (date, o) => ({ date, min: 60, kind: 'entr', ...o });
  assert.equal(B.extras([e('2026-01-01', { gr: '1:18:30' }), e('2026-02-01', { gr: '1:12:05' })], { id: 'hyrox', k: 'temps', mark: 'Temps' }).mark.gr, '1:12:05');
  assert.deepEqual(B.extras([e('2026-01-01', { kind: 'match', res: '3-1' }), e('2026-01-08', { kind: 'match', res: '3-0' }), e('2026-01-15', { kind: 'match', res: '1-3' })], { id: 'volley', k: 'club' }).win, { n: 2, of: 3, run: 2 });
  assert.deepEqual(B.extras([e('2026-01-05', { km: 5 }), e('2026-01-07', { km: 7 }), e('2026-01-13', { km: 10 })], { id: 'running', k: 'dist' }).week, { d: '2026-01-05', v: 12, u: 'km' });
});

test('programmes créés : progression, semaines à part, planning multisport', async () => {
  const P = await import('../js/plans.js'), R = await import('../js/programmes.js'), Q = await import('../js/seances.js'); let n = 0; const uid = () => 'k' + n++;
  const p = { ...P.blank('pp'), n: 5, up: 10, light: 4, cut: 50 }; assert.ok(P.okPlan(p));
  assert.deepEqual([0, 1, 2, 3, 4].map(k => Math.round(P.factor(p, k) * 100)), [100, 110, 120, 60, 130]); assert.equal(P.factor({ ...p, n: 40, light: 0 }, 39), 2);
  assert.deepEqual(P.scaleItems([{ ex: 'a', sets: 3 }, { ex: 'b', sets: 1 }], .5).map(i => i.sets), [2, 1]);
  const b = Q.build(['10min|Footing|1', [6, '400m|Vite|3', '90s|Trot|0'], '5min|Calme|0']), h = P.scaleB(b, 1.5); assert.deepEqual([h[0].st[0].v, h[1].r, h[1].st[0].v, h[2].st[0].v], [600, 9, 400, 300]);
  assert.equal(P.scaleB(Q.build(['30min|Footing|1']), 1.1)[0].st[0].v, 1980); assert.equal(P.scaleKm(10, 1.1), 11); assert.equal(P.scaleKm(1.5, .6, true), .9);
  const tpl = { id: 'tt', name: 'Haut', cat: 'muscu', items: [{ ex: 'curl-barre', sets: 4, lo: 8, hi: 12, rest: 60 }] }, sq = { id: 'qq', sp: 'running', name: 'VMA', b }, sp = id => ({ id, k: id === 'running' ? 'dist' : 'club', min: 90 });
  p.wk = [{ id: 'a', d: 1, k: 't', ref: 'tt', sp: 'muscu', min: 0 }, { id: 'b', d: 0, k: 's', ref: 'qq', sp: 'running', min: 0 }, { id: 'c', d: 3, k: 'f', sp: 'volley', min: 90, h: '20:00' }, { id: 'd', d: 5, k: 't', ref: 'parti', sp: 'muscu', min: 0 }]; p.ov = { 1: { f: 0 }, 2: { l: [p.wk[0]] } }; assert.ok(P.okPlan(p));
  const o = P.plan(p, '2027-01-04', 'inst', s => ({ tt: tpl, qq: sq })[s.ref], sp, uid); assert.equal(o.plan.length, 4); assert.equal(o.events.length, 6); assert.deepEqual(o.events.slice(0, 2).map(e => [e.date, e.sp, e.min]), [['2027-01-06', 'volley', 90], ['2027-01-10', 'running', o.events[1].min]]);
  assert.ok(o.seqs.every(Q.okSeq)); assert.ok([...o.seqs, ...o.tpls].every(x => x.pg === 'inst')); assert.equal(o.tpls.length, 3); assert.equal(tpl.items[0].sets, 4);
  const sh = R.again([o.events, o.plan], 'inst', 2, 1, () => false, '2027-01-04', uid); assert.equal(sh, 7); assert.equal(o.plan[1].date, '2027-01-25'); assert.equal(o.plan[0].date, '2027-01-04');
  for (const r of R.PROGS) { const c = P.fromReady(r, uid); assert.ok(P.okPlan(c.p), r.id); const all = P.plan(c.p, '2027-01-04', 'z', s => [...c.tpls, ...c.seqs].find(x => x.id === s.ref), sp, uid); assert.equal(all.events.length + all.plan.length, R.weeks(r) * r.per); const m = R.make(r, '2027-01-04', r.days, uid); assert.deepEqual([...all.events, ...all.plan].map(x => x.date).sort(), [...m.events, ...m.plan].map(x => x.date).sort()); }
});

test('type d’effort : tempo, historique à part, partage', async () => {
  const L = await import('../js/logic.js'), P = await import('../js/partage.js');
  assert.equal(L.effTxt({ k: 'exc', t: [5, 0, 0, 1] }), 'excentrique, tempo 5-0-X-1'); assert.equal(L.effTxt({ k: 'iso', s: 20 }), 'isométrique, tenue 20 s'); assert.equal(L.effTxt(undefined), '');
  assert.equal(L.repSecs({ t: [3, 1, 0, 0] }), 5); assert.equal(L.setSecs({ lo: 6, hi: 10, ef: { t: [3, 1, 1, 0] } }), 40); assert.equal(L.setSecs({ lo: 8, hi: 8 }), 40);
  const e = { t: [3, 0, 1, 0] }; assert.equal(L.paceAt(e, 2, 1).n, 'Place-toi'); assert.deepEqual([3.1, 6.2, 7.1].map(x => { const p = L.paceAt(e, 2, x); return [p.n, p.rep]; }), [['Excentrique', 0], ['Concentrique', 0], ['Excentrique', 1]]); assert.ok(L.paceAt(e, 2, 11.1).end);
  const it = (a, ef) => ({ ex: 'back-squat', sets: [{ a, b: 1 }], ...(ef && { ef }) }), logs = [{ id: 'a', t: 1, items: [it(100)] }, { id: 'b', t: 2, items: [it(150, { k: 'iso', s: 10 })] }, { id: 'c', t: 3, items: [it(110)] }];
  assert.deepEqual(L.historyOf(logs, 'back-squat').map(h => h.work[0].a), [100, 110]); assert.equal(L.historyOf(logs, 'back-squat', Infinity, 'iso').length, 1);
  const ex = () => ({ id: 'back-squat', cat: 'muscu', type: 'kg' }); assert.equal(L.recordsIn(logs, logs[1], ex).length, 0); assert.equal(L.recordsIn(logs, logs[2], ex)[0].to, 110);
  assert.ok(!L.okEf({ k: 'zz' })); assert.ok(!L.okEf({ t: [1, 2, 3] }));
  const t = { name: 'S', cat: 'muscu', items: [{ ex: 'back-squat', sets: 3, lo: 5, hi: 5, rest: 90, ef: { k: 'exc', t: [5, 0, 1, 0] } }] }; assert.deepEqual(P.unpack(P.packTpl(t, ex)).t.items[0].ef, t.items[0].ef);
});
test('programme dans un lien : aller et retour, jours déplacés, refus', async () => {
  const P = await import('../js/partage.js'), PL = await import('../js/plans.js'), R = await import('../js/programmes.js'), { spOf, SPORTS } = await import('../js/sports.js'), { EXOS } = await import('../js/exos.js'); let n = 0; const uid = () => 'u' + n++, exo = id => EXOS.find(e => e.id === id), sport = id => id === 'x-kin' ? { id, name: 'Kin-ball', k: 'club', min: 80 } : SPORTS.find(s => s.id === id);
  for (const r of R.PROGS) {
    const c = PL.fromReady(r, uid); c.p.wk.push({ id: 'f1', d: 3, k: 'f', sp: 'x-kin', min: 80, h: '20:00' }); const code = await P.packPlan(c.p, s => [...c.tpls, ...c.seqs].find(x => x.id === s.ref), exo, sport, id => id.startsWith('x-')); assert.ok(code.startsWith('z1') && code.length < 6000, r.id + code.length);
    assert.equal(P.codeIn('https://exemple.fr/#ajout-' + code), code); const o = P.unpack(await P.open(code)); assert.equal(o.k, 'p'); assert.equal(o.p.n, c.p.n); assert.equal(o.p.wk.length, c.p.wk.length); assert.equal(o.p.wk.at(-1).m.name, 'Kin-ball'); assert.deepEqual(Object.keys(o.p.ov), Object.keys(c.p.ov)); assert.equal(o.s.length, c.tpls.length + c.seqs.length);
  }
  const m = PL.remap({ wk: [{ d: 1 }, { d: 3 }, { d: 0 }], ov: { 2: { l: [{ d: 3 }] } } }, [6, 2, 4]); assert.deepEqual(m.wk.map(s => s.d), [2, 4, 6]); assert.equal(m.ov[2].l[0].d, 4);
  assert.equal(await P.open('z1' + 'A'.repeat(50)), ''); assert.equal(P.unpack(btoa(JSON.stringify({ v: 1, k: 'p', n: 'x', w: 900, up: 0, li: 0, cu: 40, wk: [], s: [] }))), null);
});

test('fichier pour montre : entête, sommes de contrôle et répétitions', async () => {
  const M = await import('../js/montre.js'), o = M.ofSeq({ name: 'Été', sp: 'running', b: [{ r: 1, st: [{ n: 'Échauffement', u: 't', v: 600, z: 1 }] }, { r: 10, st: [{ n: 'Vite', u: 'd', v: 400, z: 3 }, { n: 'Repos', u: 't', v: 90, z: 0 }] }] }, () => ''); assert.equal(o.steps.length, 4); assert.deepEqual(o.steps[3], { dt: 6, dv: 1, tv: 10 }); assert.equal(o.steps[1].dv, 40000);
  const b = M.fit(o); assert.equal(String.fromCharCode(...b.slice(8, 12)), '.FIT'); assert.equal(M.crc(b), 0); assert.equal(new DataView(b.buffer).getUint32(4, true), b.length - 16);
  const g = M.ofGym('A', [[{ id: 'back-squat', name: 'Squat', sets: 3, lo: 5, hi: 5, rest: 120 }]]); assert.deepEqual(g.steps.map(s => s.dt), [29, 0, 6]); assert.equal(g.steps[0].cat, 28);
});
test('copies de sécurité : cinq jours et trois mises à jour', async () => {
  const { extra } = await import('../js/copies.js'), l = [...Array.from({ length: 7 }, (_, i) => ({ t: i, why: 'jour' })), ...Array.from({ length: 4 }, (_, i) => ({ t: 100 + i, why: 'maj' }))]; assert.deepEqual(extra(l).map(c => c.t).sort((a, b) => a - b), [0, 1, 100]);
});
test('compétitions : tous les sports, anciens classements, podiums', async () => {
  const C = await import('../js/compets.js'), { SPORTS } = await import('../js/sports.js'), { won } = await import('../js/logic.js'), sp = id => SPORTS.find(s => s.id === id);
  assert.ok(SPORTS.every(s => s.g)); assert.ok(C.duel(sp('tennis'), {})); assert.ok(!C.duel(sp('tennis'), { fm: 't' })); assert.ok(!C.duel(sp('judo'), {}));
  assert.deepEqual(C.old({ res: '12e sur 240' }), { rk: 12, of: 240, res: '' }); assert.deepEqual(C.old({ res: '3/40' }), { rk: 3, of: 40, res: '' }); assert.deepEqual(C.old({ res: 'finisher' }), { gr: 'finisher', res: '' }); assert.deepEqual(C.old({ res: '1', rk: 2 }), {});
  assert.equal(C.rkTxt({ rk: 1, of: 9 }), '1er sur 9'); assert.equal(C.recap([{ rk: 4 }, { rk: 2, of: 8 }, { rk: 2, of: 80 }, {}]).best.of, 80); assert.equal(C.many('Concours'), 'Concours'); assert.equal(won('Victoire par décision'), 1); assert.equal(won('Défaite'), -1); assert.equal(won('12:40'), null);
});
test('défis : calcul, classement, lien et fusion', async () => {
  const D = await import('../js/defis.js'), P = await import('../js/partage.js'), acts = [{ sp: 'running', date: '2026-12-02', min: 50, e: { km: 10, min: 50 } }, { sp: 'running', date: '2026-12-05', min: 24, e: { km: 5, min: 24 } }, { sp: 'running', date: '2027-02-01', min: 60, e: { km: 12, min: 60 } }, { sp: 'muscu', date: '2026-12-03', min: 45, l: {} }];
  const d = { id: 'abcd1', sp: 'running', m: 'km', t: 0, f: '2026-12-01', to: '2026-12-31', r: [] }; assert.equal(D.mine(d, acts, []), 15); assert.equal(D.mine({ ...d, sp: '', m: 'n' }, acts, []), 3); assert.equal(D.mine({ ...d, m: 't', d: 5 }, acts, []), 1440);
  const logs = [{ t: +new Date(2026, 11, 4), items: [{ ex: 'pompes', sets: [{ a: 0, b: 21, ok: true }] }] }]; assert.equal(D.mine({ ...d, sp: 'muscu', m: 'ex', ex: 'pompes', xm: 'reps' }, acts, logs), 21);
  assert.ok(D.put(d, 'pmoi', 'Moi', 15, 100)); assert.ok(!D.put(d, 'pmoi', 'Moi', 15, 200));
  const got = P.unpack(P.packDefi(d)); assert.equal(got.k, 'd'); assert.deepEqual(got.d, d); assert.equal(P.codeIn('https://x.fr/#defi-' + P.packDefi(d)), P.packDefi(d));
  assert.deepEqual(D.merge(d, [{ p: 'pmoi', n: 'Triche', v: 999, at: 900 }, { p: 'pami', n: 'Paul', v: 20, at: 300 }], 'pmoi'), ['Paul']); assert.deepEqual(D.merge(d, [{ p: 'pami', n: 'Paul', v: 1, at: 200 }], 'pmoi'), []); assert.deepEqual(D.rank(d).map(x => [x.p, x.k]), [['pami', 1], ['pmoi', 2]]);
  assert.deepEqual(D.rank({ ...d, m: 't', d: 5, r: [{ p: 'a', v: 0, at: 1 }, { p: 'b', v: 1500, at: 1 }, { p: 'c', v: 1400, at: 1 }] }).map(x => x.p + x.k), ['c1', 'b2', 'a0']);
  const bad = o => P.unpack(Buffer.from(JSON.stringify({ ...D.forLink(d), ...o })).toString('base64url')); assert.ok(bad({})); for (const o of [{ m: 'toString' }, { f: 'x' }, { to: '2026-01-01' }, { r: [['a b', 'x', 1, 1]] }, { r: [['pami', 'x', '9', 1]] }, { t: -1 }, { m: 'ex', ex: 'nul', xm: 'reps' }, { id: '<b>' }]) assert.equal(bad(o), null, JSON.stringify(o));
});
test('séance guidée oubliée : seule une étape en répétitions de plus de 2 h est écartée de la durée', () => {
  const H = 36e5, run = (u, v) => { const r = Q.begin({ id: 'a', sp: 'running', name: 'A', b: [{ r: 1, st: [{ n: 'Footing', u: 't', v: 600, z: 1 }, { n: 'Fin', u, v, z: 1 }] }] }, 0); Q.sync(r, 6e5); return r; }, min = r => Q.result(r, { id: 'running', k: 'dist' }, 10, r.done).min;
  let r = run('r', 10); Q.stop(r, 6e5 + 5 * H); assert.equal(min(r), 10); r = run('r', 10); Q.stop(r, 6e5 + H); assert.equal(min(r), 70);
  r = run('d', 42000); Q.stop(r, 6e5 + 5 * H); assert.equal(min(r), 310); r = run('t', 4 * 3600); Q.stop(r, 6e5 + 3 * H); assert.equal(min(r), 190);
  r = run('r', 10); Q.pause(r, 6e5 + 6e4); Q.pause(r, 6e5 + 5 * H); Q.stop(r, 6e5 + 5 * H); assert.equal(min(r), 11);
});
test('marche dans une séance de course : ni allure de course, ni faux record', async () => {
  const S = await import('../js/seances.js'), { SPORTS } = await import('../js/sports.js'), run = SPORTS.find(s => s.id === 'running'), b = n => ({ b: [{ r: 1, st: [{ n, u: 't', v: 1320, z: 1 }] }] });
  assert.equal(S.total(b('Marche'), run, 5).km, 2); assert.ok(S.total(b('Footing'), run, 5).km > 3);
});
test('annuler garde ce qui a été fait depuis, dans une même séance', async () => {
  const { undo } = await import('../js/logic.js'), was = { l: [{ id: 'a', feel: 0, sets: [1, 2, 3] }] }, did = { l: [{ id: 'a', feel: 0, sets: [1, 3] }] }, now = { l: [{ id: 'a', feel: 4, sets: [1, 3] }] };
  assert.deepEqual(undo(was, did, now), { l: [{ id: 'a', feel: 4, sets: [1, 2, 3] }] });
});
test('défis libres : à faire, jours tenus, total, sans fin, et anciens liens', async () => {
  const D = await import('../js/defis.js'), P = await import('../js/partage.js'), code = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const d = { id: 'abcd2', sp: '', m: 'done', n: 'Courir sous la pluie', g: 'Au moins 20 minutes', t: 0, f: '2026-12-01', to: '', r: [] }, now = Date.parse('2026-12-03T10:00:00Z');
  const v = D.stamp(d, now); assert.equal(D.when(d, v), now); D.put(d, 'pmoi', 'Moi', v, now); D.put(d, 'pami', 'Paul', v - 60, now + 1); assert.deepEqual(D.rank(d).map(x => x.p), ['pami', 'pmoi']); assert.deepEqual(P.unpack(P.packDefi(d)).d, { ...d, r: d.r.map(x => ({ ...x, at: Math.min(x.at, Date.now()) })) });
  const j = { ...d, m: 'days', to: '2026-12-30', dj: ['2026-11-30', '2026-12-01', '2026-12-04'], r: [] }; assert.equal(D.mine(j, [], []), 2); assert.equal(D.span(j), 30); assert.ok(D.okDefi(j)); assert.equal(P.unpack(P.packDefi(j)).d.dj, undefined);
  const n = { ...d, m: 'free', u: 'squats', c: 1, r: [] }; assert.equal(P.unpack(P.packDefi(n)).d.c, 1); assert.ok(!D.okDefi({ ...n, u: '' })); assert.ok(!D.okDefi({ ...d, n: ' ' })); assert.equal(D.mine({ ...d, sp: 'running', m: 'km' }, [{ sp: 'running', date: '2027-05-01', e: { km: 5 } }], []), 5);
  const old = P.unpack(code({ v: 1, k: 'd', id: 'my9ancien', m: 'free', n: '50 burpees', u: 'temps', lo: 1, f: '2026-12-29', to: '2027-01-05', r: [['pmy9abc', 'Léa', 275, 1798570000000]] })); assert.equal(old.d.n, '50 burpees'); assert.equal(old.d.r[0].v, 275); assert.ok(D.isTime(old.d) && D.low(old.d));
  for (const [t, m, , o = {}] of D.IDEAS) assert.ok(D.okDefi({ ...d, n: t, m, u: 'x', ...o }), t);
});
test('défis : sport ajouté à la main chez l’ami, prénom long, trop de monde', async () => {
  const D = await import('../js/defis.js'), P = await import('../js/partage.js'), d = { id: 'abcd3', sp: 'x-roller', m: 'km', t: 0, f: '2026-12-01', to: '', r: [{ p: 'pami', n: 'Paul', v: 12.5, at: 5 }] };
  const g = P.unpack(P.packDefi(d, 'Roller')).d; assert.ok(D.okDefi(g)); assert.deepEqual([g.sp, g.m, g.n, g.u, g.c, g.r[0].v], ['', 'free', 'Distance en roller', 'km', 1, 12.5]); assert.ok(D.okDefi(P.unpack(P.packDefi(d)).d));
  const t = P.unpack(P.packDefi({ ...d, m: 't', d: 5 }, 'Roller')).d; assert.equal(t.n, 'Meilleur temps sur 5 km en roller'); assert.ok(D.low(t) && D.isTime(t) && D.okDefi(t));
  assert.ok(D.okDefi({ ...d, r: [{ ...d.r[0], n: 'Jean-Christophe Maximilien de la Tour' }] }));
  D.merge(d, Array.from({ length: 80 }, (_, i) => ({ p: 'pami' + i, n: 'A', v: 1, at: 1 })), 'pmoi'); assert.ok(D.okDefi(d));
});

test('une unité hostile venue d’un lien compte comme une unité inconnue', () => {
  const s = { id: 'volley', k: 'jeu' };
  for (const w of ['__proto__', 'constructor', 'toString']) assert.equal(Q.secs({ u: 'n', v: 10, w }, s), Q.secs({ u: 'n', v: 10, w: 'inconnue' }, s));
});
