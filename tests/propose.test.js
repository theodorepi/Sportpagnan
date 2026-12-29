import test from 'node:test';
import assert from 'node:assert/strict';
import { EXOS, TEMPLATES } from '../js/exos.js';
import { SPORTS } from '../js/sports.js';
import { hits, spHits } from '../js/gene.js';
import { typesOf } from '../js/seances.js';
import { TEMPS, propose, seul, tempsDe } from '../js/propose.js';

const J = '2026-12-29', V = '2026-12-28', ex = new Map(EXOS.map(e => [e.id, e]));
const go = (o = {}) => propose({ today: J, acts: [], tpls: structuredClone(TEMPLATES), seqs: [], sports: SPORTS, plan: [], events: [], mat: [], gene: [], exo: i => ex.get(i), exos: EXOS, recent: [], gear: () => true, sans: false, min: 45, item: id => ({ ex: id, sets: 3, lo: 8, hi: 12, rest: 90 }), pace: () => 0, ...o });
const sport = (...ids) => SPORTS.filter(s => ids.includes(s.id));
const fait = (id, date = V, min = 50) => ({ sp: 'muscu', date, min, l: { tpl: id, feel: 3, items: TEMPLATES.find(t => t.id === id).items.map(i => ({ ex: i.ex, sets: Array(i.sets).fill({ a: 40, b: 8 }) })) } });

test('toujours une proposition, dans le temps donné, avec au moins une raison', () => {
  for (const min of TEMPS) for (const sans of [false, true]) for (const sports of [[], SPORTS]) {
    const { list } = go({ min, sans, sports, gear: e => !sans || !e.equip.length }); assert.ok(list.length, `${min} ${sans}`);
    for (const c of list) { assert.ok(c.min <= min * 1.1 + .5, `${c.name} ${c.min} pour ${min}`); assert.ok(c.why.length && c.why.length < 4); }
  }
});
test('matériel : aucun exercice infaisable', () => { for (const c of go({ sports: [], sans: true, gear: e => !e.equip.length }).list) for (const i of c.t.items) assert.ok(!ex.get(i.ex).equip.length, i.ex); });
test('gêne : rien qui la sollicite, donc aucune question au lancement', () => {
  for (const z of ['e', 'g', 'b']) { const gene = [{ id: 'a', z, n: 2, d: J }]; for (const c of go({ gene }).list) if (c.t) for (const i of [...c.t.items, ...(c.t.fin?.items || [])]) assert.equal(hits(ex.get(i.ex), gene).length, 0, `${z} ${i.ex}`); else assert.equal(spHits(c.sp, gene).length, 0, `${z} ${c.sp}`); }
});
test('les muscles d’hier se reposent', () => { const l = go({ acts: [fait('push')], sports: [] }).list; assert.ok(l.length && !l.some(c => ['push', 'calif'].includes(c.id))); assert.ok(l.some(c => c.why.some(w => /^Laisse récupérer .*pectoraux/.test(w)))); });
test('fatigue ou compétition : seulement du facile', () => {
  for (const o of [{ mat: [{ d: J, s: 1, c: 1, f: 2 }] }, { events: [{ id: 'm', date: '2026-12-30', kind: 'match', min: 90, feel: 0 }] }]) { const r = go({ ...o, sports: sport('running') }); assert.equal(r.max, 0); assert.ok(r.list.length && r.list.every(c => c.lvl === 0)); assert.match(r.list[0].why[0], /facile/); }
  assert.ok(go({ mat: [{ d: J, s: 3, c: 3, f: 3 }] }).list[0].why[0].includes('forcer'));
});
test('un sport délaissé remonte, et c’est dit', () => {
  const e = (sp, date) => ({ sp, date, min: 40, e: { feel: 3 } }), c = go({ sports: sport('running', 'natation'), acts: [e('running', V), e('running', '2026-12-26'), e('natation', '2026-12-10')] }).list.find(x => x.q);
  assert.equal(c.sp, 'natation'); assert.ok(c.why.includes('Natation : rien depuis 19 jours.'));
});
test('un entraînement prévu aujourd’hui ou demain garde ses muscles frais', () => {
  for (const date of [J, '2026-12-30']) { const r = go({ sports: [], events: [{ id: 'v', date, kind: 'entr', min: 120, feel: 0 }] }); assert.ok(!r.list.some(c => c.id === 'legs')); assert.equal(r.max, date === J ? 1 : 2); assert.ok(r.list.some(c => c.why.some(w => /^Épargne .*quadriceps/.test(w)))); }
});
test('une séance prévue dans les deux jours n’est pas proposée', () => assert.ok(!go({ sports: [], plan: [{ id: 'p', date: '2026-12-31', tpl: 'full' }] }).list.some(c => c.id === 'full')));
test('sports à plusieurs : seulement ce qui se fait seul', () => {
  const s = id => SPORTS.find(x => x.id === id); assert.ok(!typesOf(s('volley')).some(t => seul(s('volley'), t.id))); assert.ok(seul(s('boxe'), 'sac') && !seul(s('boxe'), 'spar')); assert.ok(!seul(s('running'), 'test'));
  assert.ok(!go({ sports: sport('volley', 'judo') }).list.some(c => c.sp === 'volley'));
});
test('les séances d’origine ne changent pas', () => { const tpls = structuredClone(TEMPLATES), was = JSON.stringify(tpls); go({ tpls, min: 30, gene: [{ id: 'a', z: 'e', n: 2, d: J }] }); assert.equal(JSON.stringify(tpls), was); });
test('temps habituel', () => { assert.equal(tempsDe([]), 45); assert.equal(tempsDe([{ min: 62 }, { min: 58 }, { min: 5 }]), 60); });
