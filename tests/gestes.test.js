import test from 'node:test';
import assert from 'node:assert/strict';
import { SPORTS } from '../js/sports.js';
import { LIB } from '../js/ateliers.js';
import { gestes, parAtelier, SPORTS_G, demoDe } from '../js/gestes.js';
import { DEMO } from '../js/gestes-demo.js';
import { GESTES } from '../js/gestes3d.js';
import { allExos } from '../js/store.js';

const ids = new Set(allExos().map(e => e.id));
test('gestes : chaque sport a les siens, sous le nom exact de ses ateliers', () => {
  for (const s of SPORTS) assert.ok(gestes(s.id).length > 2, `${s.id} : pas assez de gestes`);
  for (const sp of SPORTS_G) {
    const noms = new Set(Object.values(LIB[sp]).flat().map(x => x.split('|')[1])), l = gestes(sp);
    assert.deepEqual(l.filter(g => !noms.has(g.nom)).map(g => g.cle), [], sp);
    assert.equal(new Set(l.map(g => g.cle)).size, l.length, `${sp} : doublon`);
    assert.equal(parAtelier(sp).flatMap(x => x[1]).length, l.length, `${sp} : geste perdu au rangement`);
  }
});
test('gestes : une consigne lisible ou un exercice qui existe', () => {
  for (const g of SPORTS_G.flatMap(gestes)) {
    if (g.exo) assert.ok(ids.has(g.exo), `${g.cle} : ${g.exo}`); else assert.ok(g.c.length > 20 && g.c.length < 125, `${g.cle} : ${g.c.length}`);
    assert.doesNotMatch(g.c, /[—→']|\.$/, g.cle);
  }
});
test('gestes : les démonstrations déclarées visent un geste et une animation qui existent', () => {
  const cles = new Set(SPORTS_G.flatMap(gestes).map(g => g.cle));
  for (const [c, id] of Object.entries(DEMO)) { assert.ok(cles.has(c), c); assert.ok(GESTES.has(id), id); }
  assert.ok(SPORTS_G.flatMap(gestes).filter(g => GESTES.has(demoDe(g))).length > 50);
});
