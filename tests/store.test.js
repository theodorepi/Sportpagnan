import test from 'node:test';
import assert from 'node:assert/strict';
import { demo } from '../js/demo.js';

// Un navigateur minimal : chaque import avec une adresse différente est une fenêtre de plus sur les mêmes données
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => { mem.set(k, String(v)); }, removeItem: k => mem.delete(k) };
let n = 0; const ouvre = () => import('../js/store.js?' + n++);
const KEY = 'elan.v1', ev = id => ({ id, sp: 'running', date: '2026-12-20', kind: 'entr', min: 30, feel: 3, ok: true }), lu = () => JSON.parse(mem.get(KEY));
const plein = async () => { mem.clear(); const st = await ouvre(); return { ...JSON.parse(st.snapshot()), ...demo(), gene: [{ id: 'g1', z: 'g', n: 1, d: '2026-12-01' }] }; };

test('deux fenêtres : ce que chacune ajoute est gardé', async () => {
  mem.clear(); const a = await ouvre(); a.save(); const b = await ouvre(); b.save();
  a.S.events.push(ev('a1')); a.save(); b.S.events.push(ev('b1')); b.save(); a.S.meas.push({ id: 'm1', k: 'poids', d: '2026-12-20', v: 70 }); a.save();
  assert.deepEqual(lu().events.map(e => e.id).sort(), ['a1', 'b1']); assert.equal(lu().meas.length, 1);
  b.join(); b.S.events = b.S.events.filter(e => e.id !== 'a1'); b.save(); a.join(); assert.deepEqual(a.S.events.map(e => e.id), ['b1']); a.save(); assert.deepEqual(lu().events.map(e => e.id), ['b1']);
});
test('état abîmé : seul l’élément illisible est écarté, et l’original est copié', async () => {
  const o = await plein(), sain = JSON.stringify(o);
  mem.set(KEY, sain); let s = await ouvre(); assert.equal(s.mended, false); assert.equal(s.broken, false); assert.ok(!mem.has(KEY + '.abime'));
  for (const k of ['logs', 'events', 'plan', 'meas', 'tpls', 'seqs', 'goals', 'defis', 'gene', 'obj']) for (const x of [null, 5]) {
    const m = JSON.stringify({ ...o, [k]: [...o[k], x] }); mem.set(KEY, m); s = await ouvre(); assert.ok(s.mended && !s.broken, k); assert.equal(s.S[k].length, o[k].length, k); assert.equal(mem.get(KEY + '.abime'), m); assert.ok(s.isBackup(JSON.parse(s.snapshot())), k); mem.delete(KEY + '.abime');
  }
  for (const k of ['logs', 'events', 'plan', 'custom', 'mat', 'set', 'ex', 'gene', 'seasons', 'live', 'run']) for (const x of [null, 'x', 3]) { mem.set(KEY, JSON.stringify({ ...o, [k]: x })); s = await ouvre(); assert.ok(!s.broken, k); assert.equal(s.S.meas.length, o.meas.length); assert.ok(s.isBackup(JSON.parse(s.snapshot())), `${k} ${x}`); }
});
test('une séance libre encore vide reste en cours', async () => {
  const o = await plein(); o.live = { id: 'l1', name: 'Séance libre', start: 1, cur: 0, items: [] }; mem.set(KEY, JSON.stringify(o)); assert.equal((await ouvre()).S.live?.id, 'l1');
});
test('activité enregistrée sans sport : la sauvegarde reste valable', async () => {
  const o = await plein(); o.events.push({ ...ev('v1'), sp: '' }); o.sports.push(''); o.seasons = { '': o.season };
  const s = await ouvre(); assert.ok(s.isBackup(o)); s.replaceState(structuredClone(o)); assert.equal(s.S.events.at(-1).sp, 'sport'); assert.ok(!s.S.sports.includes('')); assert.ok(s.S.seasons.sport);
});
test('stockage plein : rien n’est perdu en mémoire, et l’appli le sait', async () => {
  mem.clear(); const s = await ouvre(); let dit = 0; s.onSaveFail(() => { dit++; }); s.save(); const was = localStorage.setItem;
  localStorage.setItem = () => { throw new Error('quota'); }; s.S.events.push(ev('p1')); s.save(); s.save(); assert.equal(s.durable, false); assert.equal(dit, 2); localStorage.setItem = was; s.save(); assert.ok(s.durable); assert.equal(lu().events[0].id, 'p1');
});
