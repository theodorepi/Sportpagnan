import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import * as G from '../js/signaler.js';
const er = (m, name = 'TypeError') => Object.assign(new Error(m), { name });
// De vraies erreurs, avec des données dedans : rien de ce que la personne a écrit ne doit ressortir
test('un message d’erreur ne laisse passer aucune donnée', () => {
  const D = "l'épaule de Marie, 62 kg", vrai = f => { try { f(); } catch (e) { return e; } assert.fail('aucune erreur'); }, nu = undefined;
  const L = [() => JSON.parse(D), () => JSON.parse(`{"me":"${D}"`), () => 'x' in D, () => { 'use strict'; D.zz = 1; }, () => nu[D], () => { null[D] = 1; }, () => nu.genou, () => new RegExp(D + '('), () => [1].map(D), () => new Map([D]), () => { for (const a of 62); }, () => [...62], () => 'a'.repeat(-62), () => new Intl.DateTimeFormat('fr', { timeZone: D }), () => (1).toLocaleString(D), () => new URL(D), () => decodeURIComponent('%Marie'), () => { throw new Error(D); }, () => { throw D; }, () => { throw { name: 'MarieError', message: D }; }, () => { throw Object.assign(new Error('genou'), { name: 'Marie 62' }); }, () => new Date(D).toISOString(), () => structuredClone({ [D]: () => D }), () => BigInt(D)];
  for (const f of L) { const e = vrai(f), p = G.propre(e); assert.doesNotMatch(p, /Marie|paule|genou|62|kg/i, String(f)); assert.ok(p.length < 60, p); }
  // Et rien d'autre que des mots du fichier, quel que soit le message
  const src = readFileSync(new URL('../js/signaler.js', import.meta.url), 'utf8');
  for (const f of L) { const [n, g] = G.propre(vrai(f)).split(' : '); assert.ok(n === 'Erreur' || /^\w+Error$/.test(n)); if (g) assert.ok(src.includes(`'${g}'`), g); }
});
test('le genre d’erreur reste lisible, sur les trois moteurs', () => {
  for (const [m, g] of [["Cannot read properties of undefined (reading 'sets')", 'valeur absente'], ["undefined is not an object (evaluating 'S.live.items')", 'valeur absente'], ["can't access property \"sets\", x is undefined", 'valeur absente'], ['x.map is not a function', 'fonction absente'], ['z is not defined', 'nom inconnu'], ["Can't find variable: z", 'nom inconnu'], ['Invalid time value', 'date invalide'], ['Maximum call stack size exceeded', 'boucle sans fin'], ['Failed to fetch', 'fichier non chargé']]) assert.equal(G.propre(er(m)), `TypeError : ${g}`);
  assert.equal(G.propre(er('x', 'QuotaExceededError')), 'QuotaExceededError : mémoire du navigateur pleine'); assert.equal(G.propre(undefined), 'Erreur');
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
test('le bouton cité est son nom de code, jamais un texte affiché', () => {
  const src = readFileSync(new URL('../js/signaler.js', import.meta.url), 'utf8'); assert.match(src, /bouton = d\?\.a \|\| d\?\.c \|\| ''/);
  // data-a et data-c ne doivent donc jamais recevoir une donnée de la personne
  for (const f of readdirSync(new URL('../js/', import.meta.url)).filter(f => f.endsWith('.js'))) for (const [, v] of readFileSync(new URL('../js/' + f, import.meta.url), 'utf8').matchAll(/data-[ac]="\$\{([^}]*)\}/g)) assert.doesNotMatch(v, /esc\(|name|\.me\b/, f);
});
// Un fichier manquant empêche tout module de démarrer : l'écran de secours est dans la page elle-même, avant l'appli
test('appli qui ne se charge pas : la page ne reste pas vide', () => {
  const h = readFileSync(new URL('../index.html', import.meta.url), 'utf8'), code = h.match(/<script>([\s\S]*?)<\/script>/)[1]; assert.ok(h.indexOf('<script>') < h.indexOf('src="js/app.js"'));
  const essai = plein => { let f, bouton = {}; const m = { firstChild: plein, innerHTML: '', querySelector: () => bouton }; new Function('addEventListener', 'setTimeout', 'document', code)((n, g, c) => { assert.ok(n === 'error' && c); f = g; }, g => g(), { querySelector: () => m }); f(); return m.innerHTML; };
  assert.match(essai(null), /ne s’est pas chargée[\s\S]*Réessayer/); assert.equal(essai({}), '');
});
