import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../js/garder.js';
import { EXOS, TEMPLATES } from '../js/exos.js';
import { moveItem, removeItem, superset } from '../js/logic.js';

const exo = id => EXOS.find(e => e.id === id), T = id => structuredClone(TEMPLATES.find(t => t.id === id)), non = () => false;
const S = (n, ok = true) => Array.from({ length: n }, () => ({ a: 10, b: 8, ok }));
// Une séance lancée comme dans l'appli, toutes les séries faites
const go = (t, faites = true) => { const o = K.depart({ tpl: t.id, items: t.items }, t); return { av: o.av, items: o.items.map(i => ({ ex: i.ex, lo: i.lo, hi: i.hi, rest: i.rest, ss: !!i.ss, org: i.org, sets: S(i.sets, faites) })) }; };
const neuf = (ex, n, x = {}) => ({ ex, lo: 8, hi: 12, rest: 90, ss: false, sets: S(n), ...x });
const C = (v, t, g = non) => K.changements(v, t, exo, g);

test('garder : rien à proposer quand rien n’a changé, ni pour une séance écourtée, un ordre changé ou un exercice retiré', () => {
  const t = T('push'); let v = go(t); assert.equal(C(v, t), null);
  v = go(t); v.items[4].sets = S(3, false); v.items[1].sets[2].ok = false; assert.equal(C(v, t), null);
  v = go(t); v.items.push(removeItem(v.items, 1)); assert.equal(C(v, t), null);
  v = go(t); removeItem(v.items, 2); v.items[0].sets.pop(); assert.equal(C(v, t), null, 'une série de moins dans une séance écourtée');
  v = go(t); v.items[0].sets.push({ a: 1, b: 8, ok: false }); assert.equal(C(v, t), null, 'une série ajoutée mais pas faite');
  v = go(t); v.items[0].sets.unshift({ a: 5, b: 8, ok: true, k: 'w' }); assert.equal(C(v, t), null, 'échauffement');
  v = go(t); v.items[0].sets[0].k = 'w'; v.items[0].nowarm = true; assert.equal(C(v, t), null, 'une série passée en échauffement');
});
test('garder : ni gêne, ni programme, ni version raccourcie', () => {
  const t = T('push'); let v = go(t); v.items[1].ex = 'pec-deck'; v.items[1].gn = 1; assert.equal(C(v, t), null); v = go(t); v.items[1].sets.pop(); v.items[1].part = v.items[1].gn = 1; assert.equal(C(v, t), null, 'le reste passé à cause d’une gêne');
  v = go(t); v.items[1] = { ...neuf('ecarte-a-la-poulie', 3), org: 1 }; assert.equal(C(v, t, x => x === t.items[1].ex), null);
  assert.equal(K.depart({ items: t.items }, { ...t, pg: 'x' }).av, undefined); assert.equal(K.depart({ items: t.items.slice(1) }, t).av, undefined); assert.equal(K.depart({ items: [] }, undefined).av, undefined);
  v = go(t); v.items[1].sets.push(...S(1)); t.items[0].rest = 10; assert.equal(C(v, t), null, 'séance type modifiée pendant la séance');
});
test('garder : remplacer, ajouter des séries et un exercice, sans perdre repos, tempo ni superset', () => {
  const t = T('calif'); t.items[3].ef = { k: 'exc', t: [5, 0, 1, 0] }; const v = go(t), a0 = structuredClone(t.items);
  v.items[3] = { ...neuf('pompes', 3), org: 3 }; v.items[1].sets.push(...S(1)); v.items.push(neuf('chaise-au-mur', 2, { ef: undefined }));
  const r = C(v, t); assert.deepEqual(r.r, [['n', 'dips', 5, 4], ['r', 'pompes', 'pompes-declinees'], ['a', 'chaise-au-mur', 2]]);
  assert.deepEqual(r.a[3], { ...a0[3], ex: 'pompes' }); assert.equal(r.a[2].ss, true); assert.equal(r.a.length, 7); assert.deepEqual(r.de, a0); assert.ok(r.a.every(i => !('n' in i) && !('org' in i)));
});
test('garder : remplacé en route, les séries des deux comptent ensemble ; remplacé une fois fini, c’est un exercice en plus', () => {
  const t = T('push'); let v = go(t); v.items[1].sets = S(1); v.items[1].part = 1; v.items.splice(2, 0, { ...neuf('pec-deck', 2), org: 1 });
  let r = C(v, t); assert.deepEqual(r.r, [['r', 'pec-deck', 'developpe-incline-halteres']]); assert.equal(r.a[1].sets, 3); assert.equal(r.a[1].rest, 120);
  v = go(t); v.items[1].part = 1; v.items.splice(2, 0, { ...neuf('pec-deck', 3), org: 1 }); r = C(v, t);
  assert.deepEqual(r.r, [['a', 'pec-deck', 3]]); assert.deepEqual(r.a.map(i => i.ex).slice(0, 3), [t.items[0].ex, t.items[1].ex, 'pec-deck']);
});
test('garder : un ajout ne coupe pas un superset, un superset créé en route est gardé', () => {
  const t = T('full'); let v = go(t); v.items.push(neuf('dips', 3)); v.items.push(removeItem(v.items, 5)); // le dernier du superset fait plus tard
  let r = C(v, t); assert.deepEqual(r.a.map(i => i.ex).slice(4), ['elevations-laterales-halteres', 'curl-marteau', 'dips']); assert.equal(r.a[4].ss, true); assert.equal(r.a[5].ss, false);
  v = go(T('push')); superset(v.items, [3, 4], 60); r = C(v, T('push')); assert.deepEqual(r.r, [['s', 'elevations-laterales-halteres', 'extension-triceps-a-la-poulie']]); assert.deepEqual(r.a.slice(3).map(i => [i.ss, i.rest]), [[true, 60], [false, 60]]);
  v = go(t); moveItem(v.items, 0, 3); assert.equal(C(v, t), null);
  v = go(t); const x = removeItem(v.items, 5); v.items.push(neuf(x.ex, 3)); assert.equal(C(v, t), null, 'retiré puis remis');
});
test('garder : un superset séparé exprès l’est aussi la prochaine fois, pas celui défait par « Faire plus tard » ou refait ensuite', () => {
  const t = T('full'), sep = v => { [4, 5].forEach(k => { v.items[k].sep = 1; v.items[k].ss = false; }); return v; }; let v = sep(go(t)), r = C(v, t);
  assert.deepEqual(r.r, [['d', t.items[4].ex, t.items[5].ex]]); assert.ok(r.a.every(i => !i.ss && !('sep' in i))); assert.equal(r.a[4].rest, t.items[4].rest);
  v = sep(go(t)); v.items[4].ss = true; assert.equal(C(v, t), null, 'refait'); v = sep(go(t)); v.items[4].gn = 1; assert.equal(C(v, t), null, 'gêne');
  v = go(t); v.items.push(removeItem(v.items, 4)); assert.equal(C(v, t), null, 'plus tard');
  assert.match(K.bloc({ l: 'l1', t: 'full', ...r }, 'l1', t, { nom: i => i, pl: (n, w) => `${n} ${w}` }), /sans superset/);
});
test('garder : proposer, garder, annuler ; rien si la séance type a changé ou si la donnée est abîmée', () => {
  const t = T('push'), v = go(t), a0 = structuredClone(t.items); v.items[0].sets.push(...S(1)); const g = JSON.parse(JSON.stringify({ l: 'l1', t: 'push', ...C(v, t) }));
  assert.equal(K.etat(g, 'l1', t), 'a'); assert.equal(K.etat(g, 'l2', t), ''); K.bascule(g, 'l1', t); assert.equal(t.items[0].sets, 5); assert.equal(K.etat(g, 'l1', t), 'g');
  K.bascule(g, 'l1', t); assert.deepEqual(t.items, a0); t.items[0].rest = 1; assert.equal(K.etat(g, 'l1', t), ''); assert.equal(K.bascule(g, 'l1', t), '');
  for (const f of [undefined, null, 3, { ...g, a: [{ ex: '<b>' }] }, { ...g, r: [['r', '<img>']] }]) assert.equal(K.etat(f, 'l1', { ...t, items: a0 }), '');
});
test('garder : la ligne de fin tient en deux changements, le reste est compté', () => {
  const t = { id: 'push', items: [] }, x = n => ({ l: 'l1', t: 'push', de: [], a: [], r: Array.from({ length: n }, (_, k) => ['a', 'dips', k + 1]) }), b = (g, l = 'l1') => K.bloc(g, l, t, { nom: i => i, pl: (n, w) => `${n} ${w}` });
  assert.equal(b(x(1), 'l2'), ''); assert.equal(b(x(3)).match(/<p>/g).length, 3); assert.match(b(x(5)), /Et 3 autres changements/); assert.match(b(x(1)), /dips en plus, 1\u00a0série/);
});
