import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CLIENT, DAYS, saves, sign, stale } from '../js/drive.js';

const data = (dev, day, t = 1) => ({ id: dev + day, appProperties: { k: 'data', dev, day, t: String(t), a: '3', nom: 'Android' } });
const photo = (dev, ph, days) => ({ id: 'p' + ph, createdTime: new Date(Date.now() - days * 864e5).toISOString(), appProperties: { k: 'photo', dev, ph } });
test('la page de confidentialité et l’aide parlent de Drive si, et seulement si, il est actif', () => {
  for (const f of ['legal.html', 'aide.html']) assert.equal(/<!--DRIVE|DRIVE-->/.test(readFileSync(new URL('../' + f, import.meta.url), 'utf8')), !CLIENT, f);
});
test('on n’efface jamais les sauvegardes ou photos d’un autre appareil', () => {
  const l = [...Array.from({ length: 9 }, (_, i) => data('moi', '2026-12-0' + (i + 1))), ...Array.from({ length: 9 }, (_, i) => data('autre', '2026-12-0' + (i + 1))), photo('moi', 'a', 30), photo('moi', 'b', 30), photo('moi', 'c', 2), photo('autre', 'd', 30)];
  const ids = stale(l, 'moi', new Set(['a'])).map(f => f.id);
  assert.equal(ids.filter(i => i.startsWith('moi')).length, 9 - DAYS); assert.ok(!ids.includes('moi2026-12-09')); assert.ok(!ids.some(i => i.startsWith('autre')));
  assert.deepEqual(ids.filter(i => i.startsWith('p')), ['pb']);
});
test('les sauvegardes sont listées de la plus récente à la plus ancienne', () => {
  assert.deepEqual(saves([data('a', '2026-01-01', 5), { id: 'x' }, photo('a', 'z', 1), data('b', '2026-01-02', 9)]).map(s => s.t), [9, 5]);
});
test('l’empreinte change avec le contenu', () => { assert.equal(sign('abc'), sign('abc')); assert.notEqual(sign('abc'), sign('abd')); });
