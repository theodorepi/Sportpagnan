import test from 'node:test';
import assert from 'node:assert/strict';
import { ETAPES, voie } from '../js/installer.js';
const IP = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ', AN = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) ';
const i = s => voie({ ua: IP + s, ios: true }), a = (s, o) => voie({ ua: AN + s, ...o });
test('chaque téléphone a ses étapes', () => {
  assert.equal(i('Version/26.1 Mobile/15E148 Safari/604.1'), 'safari'); assert.equal(i('Version/17.5 Mobile/15E148 Safari/604.1'), 'safari-avant'); assert.equal(i('CriOS/140.0 Mobile/15E148 Safari/604.1'), 'ios-chrome'); assert.equal(i('FxiOS/140.0 Mobile/15E148 Safari/605.1.15'), 'ios-autre');
  assert.equal(voie({ ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15', ios: true }), 'safari'); // iPad
  assert.equal(a('Chrome/140.0.0.0 Mobile Safari/537.36'), 'chrome'); assert.equal(a('SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36'), 'samsung'); assert.equal(voie({ ua: 'Mozilla/5.0 (Android 14; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0' }), 'firefox');
  for (const k of ['safari', 'safari-avant', 'ios-chrome', 'ios-autre', 'chrome', 'samsung', 'firefox']) assert.ok(ETAPES[k].length >= 3, k);
});
test('dans la fenêtre d’une autre appli, il faut d’abord en sortir', () => {
  assert.equal(i('Mobile/15E148 Instagram 350.0'), 'dedans'); assert.equal(i('Mobile/15E148'), 'dedans'); assert.equal(i('GSA/340.0 Mobile/15E148 Safari/604.1'), 'dedans'); assert.equal(voie({ ua: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP2A; wv) AppleWebKit/537.36 Version/4.0 Chrome/130.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/480]' }), 'dedans');
});
test('un appui suffit quand le navigateur sait faire, et rien une fois installée', () => {
  assert.equal(a('Chrome/140.0.0.0 Mobile Safari/537.36', { invite: true }), 'bouton'); assert.equal(voie({ ua: 'Windows Chrome/140', invite: true }), 'bouton'); assert.equal(voie({ ua: 'Windows Chrome/140' }), '');
  for (const k of ['seule', 'demo']) assert.equal(voie({ ua: IP, ios: true, invite: true, [k]: true }), '');
});
