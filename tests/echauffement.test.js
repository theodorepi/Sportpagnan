import test from 'node:test';
import assert from 'node:assert/strict';
import { EXOS, TEMPLATES } from '../js/exos.js';
import { SPORTS } from '../js/sports.js';
import { hits, ZONES } from '../js/gene.js';
import { GESTES as D3 } from '../js/gestes3d.js';
import * as SQ from '../js/seances.js';
import { GESTES, besoinMuscu, besoinSport, choisir, lireCfg, reprendre } from '../js/echauffement.js';

const ex = new Map(EXOS.map(e => [e.id, e])), exo = id => ex.get(id) || { id, gone: true }, tpl = id => TEMPLATES.find(t => t.id === id).items;
const muscu = (id, o = {}) => choisir(besoinMuscu(tpl(id), exo), { exo, ...o }), ids = r => r.st.map(x => x.x);
const run = (sp, ty, b) => SQ.begin({ id: 'q', sp, name: 'q', b: b || SQ.build(SQ.typesOf({ id: sp }).find(t => t.id === ty).b) }, 0);
const sport = (sp, ty, o = {}) => choisir(besoinSport(run(sp, ty)), { exo, ...o });

test('chaque geste existe, avec sa démonstration, et aucun étirement tenu', () => {
  for (const g of Object.values(GESTES).flat()) { const e = exo(g.id); assert.ok(!e.gone && D3.has(g.id), g.id); assert.ok(!(e.cat === 'mob' && e.type === 'sec'), g.id); }
});
test('muscu : environ 5 minutes, pour chaque séance modèle qui n’est pas déjà de la mobilité', () => {
  for (const id of ['push', 'pull', 'legs', 'full', 'calif']) { const r = muscu(id), s = r.st.reduce((a, x) => a + x.v, 0); assert.ok(s >= 240 && s <= 360, `${id} ${s}`); assert.equal(new Set(ids(r)).size, r.st.length); assert.ok(r.but); }
  assert.equal(muscu('mobil'), null); assert.equal(choisir(besoinMuscu([], exo), { exo }), null); assert.equal(besoinMuscu([{ ex: 'supprime' }], exo), null);
});
test('les gestes suivent la séance', () => { assert.match(muscu('push').but, /épaules/); assert.match(muscu('legs').but, /hanches/); assert.ok(!ids(muscu('push')).some(i => /cheville|genou-au-mur/.test(i))); });
test('gêne : aucun geste ne sollicite la zone, et on propose moins plutôt que mal', () => {
  for (const z of Object.keys(ZONES)) for (const n of [1, 2]) for (const id of ['push', 'legs', 'full']) { const gene = [{ id: 'g', z, n, d: '2026-12-29' }], r = muscu(id, { gene }); if (r) for (const i of ids(r)) assert.deepEqual(hits(exo(i), gene), [], `${z}${n} ${i}`); }
  assert.equal(muscu('push', { gene: Object.keys(ZONES).map(z => ({ id: z, z, n: 2, d: '2026-12-29' })) }), null);
});
test('matériel : rien d’inconnu quand il n’est pas renseigné, rien d’absent quand il l’est', () => {
  for (const i of ids(muscu('push'))) assert.ok(exo(i).equip.every(q => q === 'mur'), i);
  assert.ok(ids(muscu('pull')).some(i => i === 'tractions-scapulaires')); // la barre de traction sert déjà à la séance
  const vus = []; for (let k = 0; k < 6; k++) { const r = ids(muscu('legs', { gear: e => !e.equip.length, vus: [...vus].slice(0, 14) })); vus.unshift(...r); for (const i of r) assert.ok(!exo(i).equip.length || /balances/.test(i), i); }
});
test('d’une fois à l’autre, les gestes changent', () => { const a = ids(muscu('push')), b = ids(muscu('push', { vus: a })); assert.ok(b.filter(i => !a.includes(i)).length >= 2); assert.deepEqual(ids(muscu('push')), a); });
test('sports : ceux où c’est utile, jamais au sol dehors', () => {
  for (const [s, t] of [['boxe', 'sac'], ['volley', 'att'], ['escalade', 'bloc'], ['running', 'frac'], ['foot', 'phys'], ['judo', 'combat']]) assert.ok(sport(s, t), s);
  for (const [s, t] of [['running', 'endu'], ['velo', 'endu'], ['natation', 'vit'], ['yoga', 'hatha'], ['escalade', 'falaise']]) assert.equal(sport(s, t), null, `${s} ${t}`);
  const deh = Object.values(GESTES).flat().filter(g => g.dehors).map(g => g.id); for (const i of ids(sport('running', 'frac'))) assert.ok(deh.includes(i), i);
  for (const s of SPORTS) for (const t of SQ.typesOf(s)) assert.doesNotThrow(() => choisir(besoinSport(run(s.id, t.id)), { exo }), s.id);
  assert.equal(besoinSport({ sp: 'x-perso', b: [] }), null); assert.equal(besoinSport({ sp: 'constructor', b: [] }), null);
});
test('un temps d’échauffement prévu est raccourci d’autant, le reste ne bouge pas', () => {
  const v = run('boxe', 'sac'), n = SQ.flat(v).length; reprendre(v, 20, 280, 5000, 305000); assert.equal(SQ.flat(v)[0].v, 300); assert.equal(SQ.flat(v).length, n); assert.equal(v.from, 305000); assert.equal(v.start, 0); assert.equal(v.lost, 5000);
  const w = run('boxe', '', SQ.build(['5min|Échauffement', '3min|Sac|3'])); reprendre(w, 0, 290, 0, 3e5); assert.deepEqual(SQ.flat(w).map(x => x.n), ['Sac']); // il restait moins d'une minute
  const u = run('boxe', '', SQ.build([[3, '3min|Sac|3', '1min|Repos|0']])); reprendre(u, 12, 290, 0, 3e5); assert.equal(SQ.flat(u)[0].v, 180); assert.equal(u.start, 3e5);
  const s = run('boxe', '', SQ.build(['5min|Échauffement'])); reprendre(s, 0, 290, 0, 3e5); assert.equal(SQ.flat(s)[0].v, 30);
});
test('réglage abîmé ou absent : on repart de zéro', () => { for (const c of [undefined, null, 5, { n: -1, v: 'x' }, { n: 'a', v: [1, 'inconnu'] }]) assert.deepEqual(lireCfg(c), { n: 0, v: [] }); assert.deepEqual(lireCfg({ n: 2, v: ['pogo-jumps'] }), { n: 2, v: ['pogo-jumps'] }); });
test('état abîmé pendant l’échauffement : la séance mise de côté est réparée, ou l’échauffement s’arrête', async () => {
  const { mend, S } = await import('../js/store.js'), etat = suite => ({ ...structuredClone(S), run: { id: 'r', ech: 1, n: 0, b: [{ r: 1, st: [] }], suite } });
  const a = etat({ items: [{ ex: 'pompes', sets: [] }, null, { ex: 'pompes' }] }); mend(a); assert.equal(a.run.suite.items.length, 1);
  for (const x of [undefined, null, 'x', {}]) { const o = etat(x); mend(o); assert.equal(o.run, null); } const s = etat({ sp: 'boxe', b: [] }); mend(s); assert.ok(s.run);
});
test('ordre et noms : on commence debout et calme, les gestes vifs finissent, le but annoncé parle', () => {
  const vifs = ['appuis-rapides-sur-place', 'pas-chasses-rapides', 'pogo-jumps'];
  for (const [s, t] of [['volley', 'att'], ['running', 'frac'], ['foot', 'phys'], ['tennis', 'gammes']]) { let vus = []; for (let k = 0; k < 4; k++) { const l = ids(sport(s, t, { vus })), n = l.findIndex(i => vifs.includes(i)); assert.ok(n >= 4 && l.slice(n).every(i => vifs.includes(i)), `${s} ${l}`); vus = [...l, ...vus].slice(0, 14); } }
  for (const id of ['push', 'pull', 'legs', 'full', 'calif']) assert.match(ids(muscu(id))[0], /squat-au-poids|fente/);
  assert.equal(muscu('push').but, 'épaules et haut du dos'); assert.equal(muscu('full').but, 'tout le corps'); assert.equal(muscu('legs').but, 'hanches et genoux');
  assert.ok(![...muscu('push').st, ...muscu('legs').st].some(x => /inchworm|stretch|bird|dead/i.test(x.n)));
});
