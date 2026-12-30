import test from 'node:test';
import assert from 'node:assert/strict';
import { EXOS } from '../js/exos.js';
import { SPORTS } from '../js/sports.js';
import { okSeq } from '../js/seances.js';
import { addDays, undo } from '../js/logic.js';
import { LIEUX, autres, bilan, bouger, cours, force, garder, mobilite, plus, poser, semaine, seuls, suite } from '../js/premiere.js';

const ex = new Map(EXOS.map(e => [e.id, e])), sp = (...l) => SPORTS.filter(s => l.includes(s.id)), J = '2026-12-30';
const etat = () => ({ tpls: [], seqs: [], plan: [], events: [], prog: [], set: {} }); let n = 0; const uid = () => 'id' + ++n;
const pose = (S, l, from) => { poser(S, l, from, uid, () => 30); S.set.sem = { f: from, g: 'rien' }; };
const combos = [[], ['running'], ['running', 'velo'], ['volley'], ['volley', 'running'], ['triathlon'], ['yoga', 'judo']];

test('exercices connus, et rien à acheter sans matériel', () => {
  for (const [g] of LIEUX) for (const k of [0, 1]) for (const i of force(g, k).items) assert.ok(ex.has(i.ex), i.ex);
  for (const i of mobilite().items) assert.ok(!ex.get(i.ex).equip.length, i.ex);
  // Les pompes inclinées se font aussi bien sur une table ou un rebord
  for (const k of [0, 1]) for (const i of force('rien', k).items) assert.ok(i.ex === 'pompes-inclinees' || ex.get(i.ex).equip.every(q => q === 'mur'), i.ex);
});
test('chaque sport a une séance de débutant valide, ou demande ses jours', () => { for (const s of SPORTS) { const l = seuls(s); assert.ok(l.length || cours([s]).length, s.id); for (const q of l) assert.ok(okSeq({ ...q, id: 'a' }), s.id); } });
test('le bon nombre de jours, un par séance, jamais deux fois la même chose de suite', () => {
  for (const c of combos) for (const k of [2, 3, 4, 5]) for (let i = 0; i < 7; i++) {
    const l = semaine({ from: addDays(J, i), n: k, g: 'rien', sports: sp(...c) }), d = l.map(r => r.d); assert.equal(l.length, k); assert.equal(new Set(d).size, k); assert.equal(d[0], 0);
    for (const kind of [r => r.x.name.startsWith('Tout'), r => r.x.name === 'Marche et course']) { const o = l.filter(kind).map(r => r.d); o.forEach((x, z) => assert.ok(((o[(z + 1) % o.length] - x + 7) % 7 || 7) > 1, `${c} ${k}`)); }
  }
});
test('les entraînements gardent leur jour, le reste se place autour', () => {
  const l = semaine({ from: J, n: 4, g: 'salle', sports: sp('volley'), club: { volley: [2, 4] } }), c = l.filter(r => r.k === 'c');
  assert.deepEqual(c.map(r => r.d), [1, 6]); assert.equal(l.length, 4);
  assert.deepEqual(semaine({ from: J, n: 3, g: 'rien', sports: sp('volley'), club: { volley: [2, 4] } }).map(r => r.d), [1, 3, 6]); // jamais collé à un entraînement s’il y a mieux
  assert.equal(new Set(l.map(r => r.d)).size, 4);
  assert.equal(semaine({ from: J, n: 2, g: 'rien', sports: sp('volley'), club: { volley: [0, 1, 2, 3, 4, 5, 6] } }).length, 7);
  assert.equal(bouger(l, 0, 1), l); // un jour de club ne se prend pas
});
test('gêne : le sport concerné n’est ni prévu ni proposé', () => { const o = { from: J, n: 4, g: 'rien', sports: sp('running'), gene: [{ id: 'a', z: 'g', n: 2, d: J }] }; assert.ok(![...semaine(o), ...autres(o)].some(r => r.sp === 'running')); });
test('changer de jour échange les séances', () => { const l = semaine({ from: J, n: 3, g: 'rien', sports: [] }), a = l[0].x.id, b = l[1]; const m = bouger(l, 0, 2); assert.equal(m.find(r => r.d === 2).x.id, a); assert.equal(b.d, 0); assert.equal(m.length, 3); });
test('placée, annulée, puis la suite au passage du Nouvel An', () => {
  const S = etat(), vide = structuredClone(S); pose(S, semaine({ from: J, n: 4, g: 'rien', sports: sp('running', 'volley'), club: { volley: [2] } }), J);
  assert.equal(S.plan.length + S.events.length, 4); assert.deepEqual(undo(vide, structuredClone(S), S), vide);
  assert.equal(bilan(S, J), null); assert.equal(bilan(S, '2027-01-04'), null); assert.deepEqual(bilan(S, '2027-01-06'), { n: 0, of: 4 }); assert.equal(bilan(S, '2027-01-13'), null); // sans réponse, plus rien après une semaine
 
  S.events.forEach(e => { e.feel = 3; }); S.plan.forEach(p => { p.log = 'x'; }); assert.deepEqual(bilan(S, '2027-01-05'), { n: 4, of: 4 });
  const meme = suite(S, '2027-01-07', false), k = S.seqs.length; assert.equal(meme.length, 4); assert.ok(meme.every(r => r.d >= 0 && r.d < 7));
  pose(S, meme, '2027-01-07'); assert.equal(S.seqs.length, k); assert.equal(S.tpls.length, 1); assert.ok(S.events.some(e => e.sp === 'volley' && e.date === '2027-01-12'));
  pose(S, suite(S, '2027-01-14', true), '2027-01-14'); assert.equal(S.seqs.length, k); assert.ok(S.tpls[0].items.every(i => i.sets === 3)); assert.equal(S.seqs[0].b[1].st[0].v, 90);
  assert.equal(bilan({ ...S, set: { sem: { ...S.set.sem, no: 1 } } }, '2027-01-25'), null); assert.equal(bilan({ ...S, set: { sem: 'abc' } }, '2027-01-25'), null);
});
test('un peu plus : toujours un plafond', () => {
  for (const s of SPORTS) for (const q of seuls(s)) { const p = plus({ k: 's', sp: s.id, x: { ...q, id: 'a' } }); assert.ok(p && okSeq(p.x), s.id); }
  let r = { k: 's', x: seuls(sp('running')[0])[0] }, i = 0; while ((r = plus(r))) assert.ok(++i < 20); assert.equal(i, 11);
  assert.equal(plus({ k: 't', x: { ...force('rien', 0), items: force('rien', 0).items.map(x => ({ ...x, sets: 3 })) } }), null); assert.equal(plus({ k: 't', x: mobilite() }), null);
});
test('retouches gardées quand un réglage change', () => {
  const o = { from: J, n: 3, g: 'rien', sports: sp('running', 'volley') }, av = semaine(o), l = bouger(av.map(r => ({ ...r })), 0, 1); l[1].x = mobilite(); const nom = z => z.map(r => r.k + r.d + (r.x?.name || ''));
  const plus1 = garder(l, av, semaine({ ...o, n: 4 }), 'rien'); assert.equal(plus1.length, 4); for (const z of nom(l)) assert.ok(nom(plus1).includes(z), z);
  assert.equal(garder(l, av, semaine({ ...o, n: 2 }), 'rien').length, 2); assert.deepEqual(garder(l, av, semaine({ ...o, g: 'salle' }), 'salle').map(r => r.d), l.map(r => r.d));
  for (let j = 0; j < 7; j++) for (const n of [2, 3, 4, 5]) { const k = garder(l, av, semaine({ ...o, g: 'halteres', n, club: { volley: [...new Set([j, 3])] } }), 'halteres'); assert.equal(new Set(k.map(r => r.d)).size, Math.max(n, new Set([j, 3]).size)); assert.equal(k.length, Math.max(n, new Set([j, 3]).size)); assert.ok(!k.some(r => /^debut-rien/.test(r.x?.id))); }
  const vide = garder([], av, semaine({ ...o, n: 5 }), 'rien'); assert.equal(vide.length, 2); // tout retiré, puis deux jours de plus
});
test('première semaine : pauses, matchs et veilles restent libres', async () => {
  const { semaine, suite } = await import('../js/premiere.js'), from = '2027-01-04';
  const l = semaine({ from, n: 5, g: 'rien', bloc: [1, 2, 3] }); assert.equal(l.length, 4); assert.ok(l.every(r => ![1, 2, 3].includes(r.d)));
  assert.equal(semaine({ from, n: 3, g: 'rien', bloc: [0, 1, 2, 3, 4, 5, 6] }).length, 0);
  const t = { id: 't', name: 'T', cat: 'muscu', items: [] }, S = { set: { sem: { f: '2027-01-04' } }, tpls: [t], seqs: [], plan: [{ id: 'a', date: '2027-01-04', tpl: 't', ps: '2027-01-04' }], events: [{ id: 'b', sp: 'volley', date: '2027-01-06', min: 60, ps: '2027-01-04' }] };
  assert.deepEqual(suite(S, '2027-01-11', false, [0, 2], []).map(r => r.d), [1, 2]); assert.deepEqual(suite(S, '2027-01-11', false, [0, 2], [0, 2]).map(r => r.d), [1]);
});
test('un cours déjà donné par la saison du club n’est pas ajouté une deuxième fois', () => {
  const S = etat(); S.events.push({ id: 'a', date: addDays(J, 1), kind: 'entr', auto: addDays(J, 1), h: '20:00', min: 120, feel: 0 }, { id: 'm', date: addDays(J, 2), kind: 'match', min: 90, feel: 0 });
  const c = d => ({ k: 'c', sp: 'volley', min: 90, d }); pose(S, [c(1), c(2)], J);
  assert.equal(S.events.length, 3); assert.equal(S.events[0].ps, J); assert.equal(S.events[0].h, '20:00'); assert.equal(S.events[1].ps, undefined);
});
