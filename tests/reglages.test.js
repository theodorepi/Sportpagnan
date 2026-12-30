import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { etatSave, reglagesUI } from '../js/reglages.js';
const now = +new Date(2027, 0, 2, 0, 30), j = (a, m, d, h = 23) => +new Date(a, m - 1, d, h);
test('la sauvegarde est dite en clair', () => {
  const e = o => etatSave({ now, ...o });
  assert.match(e({ total: 0 }).t, /Rien/); assert.equal(e({ total: 0 }).go, false);
  assert.match(e({ total: 0, autre: true }).t, /Pas encore/); assert.match(e({ total: 0, autre: true }).s, /préparé/);
  assert.equal(e({ total: 1 }).s, 'Ton activité n’est que sur ce téléphone.'); assert.equal(e({ total: 12 }).go, true);
  assert.match(e({ at: j(2027, 1, 1), total: 9 }).t, /hier/); assert.match(e({ at: now - 6e4, total: 9 }).t, /aujourd’hui/); // une heure et demie plus tôt, mais la veille : hier
  assert.match(e({ at: j(2026, 12, 31), total: 9 }).t, /il y a 2 jours/); assert.match(e({ at: j(2026, 12, 1), total: 9 }).t, /le 1er décembre 2026/);
  assert.equal(e({ at: j(2027, 1, 1), total: 9, n: 2 }).go, false); assert.equal(e({ at: j(2027, 1, 1), total: 9, n: 5 }).go, true); assert.equal(e({ at: j(2026, 11, 1), total: 9, n: 1 }).go, true);
  assert.equal(etatSave({ ok: false, total: 3, at: now, now }).go, true);
});
test('le changement d’heure ne décale pas les jours', () => { assert.match(etatSave({ at: +new Date(2027, 2, 27, 12), now: +new Date(2027, 2, 28, 12), total: 1 }).t, /hier/); });
// Aucun réglage ne disparaît, et une adresse inconnue rend la première page
test('chaque réglage d’avant est encore quelque part', () => {
  const S = { gene: [], set: { me: 'A<b', sound: true, vib: true, voice: false, rir: true, step: 2.5, bar: 20, plates: [20], equip: null, bg: 'mix', fcm: 0 } }, f = n => () => `[${n}]`;
  const x = DEMO => reglagesUI({ S: () => S, DEMO, btn: (a, n) => `<${a}>${n}`, ic: n => n, esc: s => s.replace('<', '&lt;'), seg: a => `<${a}>`, chips: a => `<${a}>`, chip: i => i, top: t => `<h1>${t}</h1>`, sw: (n, k, c) => `<sw-${c || k}>`, save: () => ({ at: 0, total: 3, n: 3, photos: 1 }), durable: () => true, stats: () => ({ n: 3, min: 60, since: 'mai' }), dur: String, sports: () => [{ id: 'velo', name: 'Vélo' }], ava: f('ava'), gene: f('gene'), canInstall: () => true, iosTab: () => false, fcTop: () => 0, volume: f('vol'), MODES: [], bgTxt: f('bg'), BARS: [], drive: f('drive'), agenda: f('agenda'), oldDemo: () => true, version: f('version'), cloche: f('cloche'), suivi: f('suivi') });
  const tout = ['', 'toi', 'seance', 'materiel', 'donnees', 'aide'].map(x(false).view).join('');
  for (const k of ['export', 'install', 'sw-sound', 'sw-vib', 'sw-voiceS', 'sw-rir', 'bgM', 'bgT', 'stepkg', 'setBar', 'gear', 'copies', 'sorImp', 'demo', 'demoOff', 'appSh', 'majFind']) assert.ok(tout.includes(`<${k}>`), k);
  for (const k of ['data-a="spEdit"', 'data-a="plate"', 'id="sme"', 'id="fcm"', 'data-c="import"', 'aide.html', 'legal.html', '[vol]', '[gene]', '[drive]', '[agenda]', '[version]', '[cloche]', '[suivi]']) assert.ok(tout.includes(k), k);
  assert.ok(!tout.includes('A<b')); assert.equal(x(false).view('constructor'), x(false).view()); assert.match(x(true).view('donnees'), /<demoFin>/); assert.doesNotMatch(x(true).view('donnees'), /<export>/);
});
test('les pages citées dans l’appli existent', () => {
  const src = readFileSync(new URL('../js/reglages.js', import.meta.url), 'utf8'), all = ['app', 'drive-ui', 'reglages'].map(f => readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8')).join('');
  for (const [, k] of all.matchAll(/reglages-([a-z]+)/g)) assert.ok(src.includes(`    ${k}: () =>`), k);
});
