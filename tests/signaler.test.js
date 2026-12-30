import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as G from '../js/signaler.js';
const er = (m, name = 'TypeError') => Object.assign(new Error(m), { name });
test('un message d’erreur ne laisse passer aucune donnée', () => {
  assert.equal(G.propre(er("Cannot read properties of undefined (reading 'sets')")), 'TypeError : Cannot read properties of undefined (reading sets)');
  for (const m of [`Unexpected token 'M', "Marie, 62 kg" is not valid JSON`, 'Marie']) assert.doesNotMatch(G.propre(er(m, 'SyntaxError')), /Marie|62/);
  assert.doesNotMatch(G.propre(er(`Cannot read properties of null (reading 'Marie Curie')`)), /Marie/); assert.doesNotMatch(G.propre(er('échec "genou" `Marie` « tendon » https://a.fr/x#ajout-abc #seance-xyz')), /genou|Marie|tendon|ajout|xyz/);
  assert.equal(G.propre(er("undefined is not an object (evaluating 'S.live.items')")), 'TypeError : undefined is not an object (evaluating S.live.items)');
  assert.equal(G.propre('coupé'), 'Erreur : coupé'); assert.equal(G.propre(undefined), 'Erreur'); assert.ok(G.propre(er('a'.repeat(999))).length < 170); assert.doesNotMatch(G.propre({ name: 'Marie a mal', message: '' }), /Marie/);
});
test('les lieux du code, sans adresse', () => {
  assert.equal(G.lieux('TypeError: x\n at vHome (https://a.fr/app/js/app.js:12:34)\n at https://a.fr/js/logic.js?v=2:5:6#seance-abc'), 'app.js:12:34 < logic.js:5:6'); assert.equal(G.lieux(undefined), '');
});
test('l’écran s’arrête à son nom', () => {
  assert.equal(G.ecran('#seance-marie-genou'), 'Fiche d’une séance de muscu'); assert.equal(G.ecran(''), 'Aujourd’hui'); assert.equal(G.ecran('#muscles'), 'Muscles'); assert.equal(G.ecran('#Marie Curie'), 'Autre'); assert.equal(G.ecran('#constructor-x'), 'Autre'); assert.equal(G.ecran('#ajout-z1abc'), 'Lien reçu');
});
test('chaque écran de l’appli a son nom', () => {
  const a = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8').match(/^const V = \{(.*)\};$/m)[1];
  for (const [, k] of a.matchAll(/(?:^|, )\s*([a-z]+):/g)) assert.notEqual(G.ecran('#' + k + '-x'), 'Autre', k);
});
test('ce qui n’est pas une panne est ignoré', () => {
  assert.ok(G.bruit(er('x', 'AbortError'))); assert.ok(G.bruit(er('ResizeObserver loop limit exceeded'))); assert.ok(G.bruit('Script error.')); assert.ok(G.bruit(er('x'), 'chrome-extension://abc/x.js')); assert.ok(!G.bruit(er('x'))); assert.ok(G.bruit(null));
});
test('l’appareil en clair', () => {
  const a = (u, o) => G.appareil(u, o);
  assert.equal(a('Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36', { version: '15.0.0', modele: 'Pixel 7', l: 412, h: 839, installee: true }), 'Android 15, Pixel 7, Chrome 130, 412 × 839, appli installée');
  assert.equal(a('Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'), 'Android, Chrome 130, dans le navigateur');
  assert.equal(a('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'), 'iPhone, iOS 18.1.2, Safari 18.1, dans le navigateur');
  assert.equal(a('Mozilla/5.0 (Android 14; Mobile; rv:131.0) Gecko/131.0 Firefox/131.0'), 'Android 14, Firefox 131, dans le navigateur');
});
test('le message, avec ou sans lignes', () => {
  assert.equal(G.message(' Rien ne bouge ', [['Écran', 'Progrès']]), 'Un truc cloche dans Sportpagnan :\nRien ne bouge\n\nÉcran : Progrès'); assert.equal(G.message('', []), 'Un truc cloche dans Sportpagnan.');
});
test('aucun destinataire, aucune donnée de l’appli dans le code', () => {
  const t = readFileSync(new URL('../js/signaler.js', import.meta.url), 'utf8'); assert.doesNotMatch(t, /mailto:|wa\.me|@[\w-]+\.|\bstore\b|\bS\./); assert.doesNotMatch(t, /fetch\(|sendBeacon|XMLHttp/);
  const a = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'); assert.ok(a.startsWith("import { signalerUI } from './signaler.js';"));
});
