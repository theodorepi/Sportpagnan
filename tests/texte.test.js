import test from 'node:test'; import assert from 'node:assert/strict';
import { crans, fois } from '../js/texte.js';
test('texte agrandi : rien à taille normale, même sur un petit écran', () => { for (const w of [320, 360, 412, 600]) assert.deepEqual(crans(w, 1), []); assert.equal(fois(), 1); });
test('texte agrandi ou page zoomée : la place manque de la même façon', () => {
  assert.deepEqual(crans(412, 1.3), ['gros']); assert.deepEqual(crans(360, 1.3), ['gros']); assert.deepEqual(crans(360, 1.6), ['gros', 'tres']); assert.deepEqual(crans(412, 2), ['gros', 'tres']);
  assert.deepEqual(crans(412 / 1.6, 1), ['gros']); assert.deepEqual(crans(206, 1), ['gros', 'tres']); assert.deepEqual(crans(768, 1.6), []);
});
test('aucune expression (?<= ou (?<! : avant iOS 16.4, le fichier entier serait refusé', async () => {
  const { readFileSync, readdirSync } = await import('node:fs'), d = new URL('../js/', import.meta.url);
  for (const f of readdirSync(d)) assert.doesNotMatch(readFileSync(new URL(f, d), 'utf8'), /\(\?<[=!]/, f);
});
