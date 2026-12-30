import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as R from '../js/recu.js';
import * as P from '../js/partage.js';
import { forLink } from '../js/defis.js';
import { EXOS } from '../js/exos.js';
import { SPORTS } from '../js/sports.js';
import { build, typesOf } from '../js/seances.js';

const J = 864e5, r = (h, o) => ({ k: 'g', id: 'x' + h, h, t: 1e12, ...o });
test('liens reçus : pas de double, une semaine sur l’accueil, vingt gardés', () => {
  assert.equal(R.empreinte('abc'), R.empreinte('abc')); assert.notEqual(R.empreinte('abc'), R.empreinte('abd')); assert.ok(R.okRc(r(R.empreinte('é'.repeat(5000)))));
  let l; for (let i = 0; i < 25; i++) l = R.garde(l, r('h' + i, { t: 1e12 + i })); assert.equal(l.length, 20); assert.equal(R.garde(l, r('h24', { id: 'neuf' })).length, 20);
  const oui = () => true, non = () => false; assert.equal(R.deja(l, 'h24', oui).id, 'xh24'); assert.equal(R.deja(l, 'h24', non), null); assert.equal(R.deja(undefined, 'h', oui), null);
  assert.equal(R.attend(l, 1e12 + J, oui, non)[0].h, 'h24'); assert.equal(R.attend(l, 1e12 + 8 * J, oui, non).length, 0); assert.equal(R.attend(l, 1e12 + J, oui, oui).length, 0); assert.equal(R.attend(undefined, 1, oui, non).length, 0);
  for (const x of [null, {}, r('A<'), r('h', { k: 'd' }), r('h', { id: '"' }), r('h', { t: '1' })]) assert.ok(!R.okRc(x));
  assert.deepEqual(R.sportsDe(['muscu', '', 'velo', undefined, 'velo']), ['velo']);
});
test('textes d’envoi : ouverture sans compte pour qui n’a pas l’appli', () => {
  assert.equal(R.texteSeance('Jambes', '43 min'), 'Essaie ma séance « Jambes », environ 43 min. Elle s’ouvre directement, sans compte.'); assert.match(R.textePlan('Dos', 1, 1), /1 semaine, 1 séance par semaine\./);
  assert.match(R.texteDefi({ n: 'Courir', fin: '28 janv.', neuf: true }), /jusqu’au 28 janv\. Tu le relèves \? .*sans compte\.$/); const t = R.texteDefi({ n: 'Courir', res: '3 jours' }); assert.equal(t, 'Défi « Courir ». Mon résultat : 3 jours.');
  assert.ok(R.texteDefi({ n: 'x', neuf: true, seance: true }).includes('La séance est dedans.'));
});
test('garder l’appli : seulement quand c’est possible, et une fois', () => {
  assert.equal(R.peut({ invite: true }), 'bouton'); assert.equal(R.peut({ ios: true }), 'iphone'); assert.equal(R.peut({}), ''); for (const k of ['ins', 'seule', 'demo']) assert.equal(R.peut({ [k]: true, invite: true, ios: true }), '');
});
test('défi avec sa séance dans un seul lien, contrôlée comme une autre', async () => {
  const d = { id: 'defi1', sp: 'muscu', m: 'free', n: 'Le circuit', u: 'reps', t: 0, f: '2026-12-30', to: '', r: [{ p: 'pami1', n: 'Léa', v: 0, at: 1 }] }, ex = i => EXOS.find(e => e.id === i), t = { name: 'Jambes', cat: 'muscu', items: [{ ex: 'back-squat', sets: 3, lo: 5, hi: 5, rest: 90 }] };
  const code = P.packDefi(d, '', ['g', t, ex]), z = await P.court(code), g = P.unpack(await P.open(z)); assert.ok(z.length < code.length); assert.equal(g.k, 'd'); assert.equal(g.w.k, 'g'); assert.equal(g.w.t.items[0].ex, 'back-squat');
  const s = SPORTS.find(x => x.id === 'running'), q = { sp: s.id, name: 'Footing', b: build(typesOf(s)[0].b) }; assert.equal(P.unpack(P.packDefi(d, '', ['s', q, s, false])).w.q.sp, 'running');
  const mk = w => P.unpack(Buffer.from(JSON.stringify({ ...forLink(d), w })).toString('base64url')); for (const w of [1, 'x', {}, { v: 1, k: 's', sp: '<b>', n: 'a', b: [] }, { v: 1, k: 'p', s: [] }]) { const x = mk(w); assert.equal(x.k, 'd'); assert.equal(x.w, undefined); }
});
test('aperçu des liens : adresse complète et image à la bonne taille', () => {
  const h = readFileSync(new URL('../index.html', import.meta.url), 'utf8'), u = h.match(/og:image" content="(https:[^"]+)"/)[1], b = readFileSync(new URL('../img/' + u.split('/').pop(), import.meta.url)); assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [1200, 630]); assert.ok(b.length < 3e5);
});
