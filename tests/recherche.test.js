import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EXOS, TOP } from '../js/exos.js';
import { trouve } from '../js/recherche.js';
const ids = new Set(EXOS.map(e => e.id)), t = (q, o) => trouve(q, EXOS, o), noms = (q, o) => t(q, o).l.map(e => e.id);
const src = readFileSync(new URL('../js/recherche.js', import.meta.url), 'utf8');

test('recherche : ce qu’on tape à la salle donne le bon exercice dans les 3 premiers', () => {
  const l = readFileSync(new URL('./recherches.txt', import.meta.url), 'utf8').trim().split('\n').filter(x => x[0] !== '#').map(x => x.split('|')); assert.ok(l.length >= 250);
  const rate = []; for (const [q, w] of l) { const r = noms(q).slice(0, 3); for (const x of w.split(', ')) { assert.ok(ids.has(x), x); if (!r.includes(x)) rate.push(`${q} : ${x} absent de ${r.join(', ')}`); } }
  assert.deepEqual(rate, []);
});
test('recherche : chaque nom français ou anglais donne son exercice en premier, ou juste après un homonyme', () => {
  for (const e of EXOS) for (const n of [e.name, ...e.alt.split(' / ')]) assert.ok(noms(n).slice(0, 3).includes(e.id), `${n} : ${noms(n).slice(0, 3)}`);
});
test('recherche : les tables ne visent que des exercices qui existent', () => {
  assert.deepEqual(TOP.filter(x => !ids.has(x)), []);
  const dit = src.match(/const DIT = new Map\(`([\s\S]*?)`/)[1].trim().split('\n').map(l => l.split('|')[0]);
  assert.deepEqual(dit.filter(x => !ids.has(x)), []); assert.equal(new Set(dit).size, dit.length);
  const autres = [...src.match(/const ABSENT = \[([\s\S]*?)\n\];/)[1].matchAll(/\['[^']+', '([^']+)'\]/g)].flatMap(m => m[1].split(' ')).concat(src.match(/const SUITE = '([^']+)'/)[1].split(' '));
  assert.deepEqual(autres.filter(x => !ids.has(x)), []);
});
test('recherche : ce qu’on a déjà fait passe devant, mais jamais devant le nom exact', () => {
  assert.equal(noms('squat', { fait: { 'front-squat': 3 } })[0], 'front-squat');
  assert.equal(noms('squat barre', { fait: { 'front-squat': 3 } })[0], 'back-squat');
  assert.deepEqual(noms('dips', { fait: { 'dips-machine': 9 } }).slice(0, 2), ['dips', 'dips-machine']);
});
test('recherche : rien d’exact, matériel, exercice perso', () => {
  for (const q of ['smith', 'squat smith', 'mountain climbers', 'pompes sur les genoux', 'curl araignée']) { const r = t(q); assert.ok(r.far && r.l.length && r.l.length < 7, q); }
  assert.equal(noms('squat smith')[0], 'back-squat');
  assert.deepEqual(t('vélo'), { l: [], far: true }); assert.deepEqual(t("'"), { l: [] }); assert.deepEqual(t('  '), { l: [] });
  assert.ok(t('devlopé couché').flou);
  const seul = t('leg press', { ok: e => !e.equip.length }); assert.ok(seul.hors); assert.equal(seul.l[0].id, 'presse-a-cuisses');
  const perso = { id: 'x1', name: 'Squat smith', en: '', group: 'Quadriceps', equip: [], type: 'kg' }; assert.equal(trouve('smith', [...EXOS, perso]).l[0].id, 'x1');
  perso.name = 'Presse 45'; assert.equal(trouve('presse 45', [...EXOS, perso]).l[0].id, 'x1');
});
test('recherche : assez rapide pour suivre la frappe', () => { t('squat'); const a = performance.now(); for (const q of ['developpe couche', 'xqzt bidule', 'souleve de ter roumin']) t(q); assert.ok(performance.now() - a < 400); });
test('un sport se retrouve par son début, un mot ou malgré une faute', async () => {
  const { nomProche: n } = await import('../js/recherche.js');
  assert.equal(n(['course', 'a', 'pied'], 'course-a-pied'), 0); assert.equal(n(['natation'], 'nata'), 1); assert.equal(n(['tennis', 'de', 'table'], 'table'), 0);
  assert.equal(n(['natation'], 'nattation'), 3); assert.equal(n(['basket'], 'velo'), -1);
});
