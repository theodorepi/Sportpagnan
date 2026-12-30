import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import * as SV from '../js/suivi.js';
import { isBackup, S } from '../js/store.js';

const L = [['a', '2026-01-04', 'f'], ['b', '2026-01-04', 'p'], ['c', '2026-03-01', 'f'], ['e', '2026-06-01', 'f']].map(([id, d, v]) => ({ id, d, v }));
test('photos de suivi : aucun autre fichier ne peut les atteindre', () => {
  const dir = new URL('../js/', import.meta.url);
  for (const f of readdirSync(dir)) { const t = readFileSync(new URL(f, dir), 'utf8'); if (f !== 'suivi.js') assert.ok(!t.includes('sportpagnan-suivi'), f); if (f !== 'suivi-ui.js') assert.ok(!/from '\.\/suivi\.js'/.test(t), f); if (!['app.js', 'suivi-ui.js'].includes(f)) assert.ok(!t.includes('suivi-ui.js'), f); }
  assert.ok(!('suivi' in S));
});
test('paire comparée : première et dernière, la plus ancienne à gauche', () => {
  const ids = (...a) => SV.paire(L, ...a).map(x => x.id).join('');
  assert.equal(ids('f'), 'ae'); assert.equal(ids('f', 'c'), 'ce'); assert.equal(ids('f', 'e', 'a'), 'ae'); assert.equal(ids('f', 'a', 'a'), 'ac'); assert.equal(ids('f', 'e', ''), 'ae'); assert.equal(ids('p'), 'b'); assert.equal(ids('d'), ''); assert.equal(ids('f', 'zz', 'zz'), 'ae');
});
test('poids noté le plus proche, à une semaine près', () => {
  const p = [{ d: '2025-12-29', v: 70 }, { d: '2026-01-06', v: 71 }, { d: '2026-03-25', v: 72 }, { d: '2026-04-02', v: 73 }];
  assert.equal(SV.poidsLe(p, '2026-01-04').v, 71); assert.equal(SV.poidsLe(p, '2025-12-31').v, 70); assert.equal(SV.poidsLe(p, '2026-02-01'), null); assert.equal(SV.poidsLe(p, '2026-04-01').v, 73); assert.equal(SV.poidsLe([], '2026-04-01'), null);
  assert.equal(SV.poidsLe([{ d: '2026-03-25', v: 1 }], '2026-04-01')?.v, 1); // changement d'heure entre les deux
});
test('cadrage : l’image remplit le cadre et ne se perd pas', () => {
  assert.deepEqual(SV.cadre(900, 1200), { x: 0, y: 0, w: 3, h: 4 }); const p = SV.cadre(1600, 900); assert.equal(p.h, 4); assert.ok(p.x < 0 && p.x + p.w > 3);
  for (const [w, h] of [[900, 1200], [4000, 500], [300, 3000]]) for (const k of [.1, 1, 9]) for (const x of [-9, 9]) { const b = SV.borne(w, h, { k, x, y: -x }), r = SV.cadre(w, h, b); assert.ok(b.k >= .5 && b.k <= 4); assert.ok(r.x <= 1.5001 && r.x + r.w >= 1.4999 && r.y <= 2.0001 && r.y + r.h >= 1.9999); }
});
test('après une photo, la vue suivante est celle de la fois d’avant', () => {
  assert.equal(SV.apres([...L, { id: 'z', d: '2026-06-01', v: 'p' }, { id: 'y', d: '2026-07-01', v: 'f' }], '2026-07-01'), 'p'); assert.equal(SV.apres([L[0]], '2026-01-04'), ''); assert.equal(SV.apres([L[0], { id: 'y', d: '2026-07-01', v: 'f' }], '2026-07-01'), '');
});
test('sauvegarde : liste contrôlée, facultative', () => {
  assert.ok(SV.okSuivi(undefined)); assert.ok(SV.okSuivi(SV.meta(L))); for (const x of [{ id: '../x', d: '2026-01-01', v: 'f' }, { id: 'a', d: '2026-1-1', v: 'f' }, { id: 'a', d: '2026-01-01', v: 'x' }, null]) assert.ok(!SV.okSuivi([x])); assert.ok(!SV.okSuivi({}));
  assert.ok(isBackup({ ...S, suivi: SV.meta(L) })); assert.ok(SV.okSuivi(SV.exemples('2026-12-30')));
});
