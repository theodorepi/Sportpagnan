import test from 'node:test';
import assert from 'node:assert/strict';
import { jours, pave, taille, touche } from '../js/mosaique.js';
import { addDays } from '../js/logic.js';
const a = (date, sp = 'running', min = 60) => ({ date, sp, min });
const an = (n, f) => jours(Array.from({ length: n }, (_, i) => f(i)).filter(Boolean), '2026-01-01', addDays('2026-01-01', n - 1));
// Chaque case appartient à un seul carreau ou à un seul creux
const plein = p => { const v = {}, plus = (m, x, y) => { const k = [m, x, y].join(); assert.ok(y < p.R && x < p.W); v[k] = (v[k] || 0) + 1; }; p.t.forEach(t => { for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) plus(t.m, t.x + x, t.y + y); }); p.vides.forEach(([x, y, m]) => plus(m, x, y)); return Object.values(v).every(n => n === 1) && Object.keys(v).length % p.R === 0; };

test('mosaïque : un jour par carreau, deux sports réunis, changement d’heure et fin d’année compris', () => {
  const l = jours([a('2026-03-29', 'volley', 90), a('2026-03-29', 'muscu', 40), a('2026-03-29', 'volley', 10), a('2027-01-01')], '2026-01-01', '2026-12-31');
  assert.equal(l.length, 365); assert.equal(new Set(l.map(j => j.d)).size, 365); assert.equal(l.at(-1).d, '2026-12-31');
  assert.deepEqual(l.find(j => j.l.length), { d: '2026-03-29', l: [['volley', 100], ['muscu', 40]], m: 140 }); assert.equal(l.filter(j => j.l.length).length, 1);
  assert.equal(jours([], '2028-01-01', '2028-12-31').length, 366);
});
test('mosaïque : la taille suit la durée, et reste courante sans durée', () => {
  const s = m => { const [w, h] = taille({ l: [['x', m]], m }); return w * h; }; assert.deepEqual([20, 60, 100, 200, 0].map(s), [2, 4, 6, 9, 4]); assert.deepEqual(taille({ l: [], m: 0 }), [1, 1]);
});
test('mosaïque : frises complètes, sans chevauchement et dans la page, d’un jour à une année, quelle que soit l’habitude', () => {
  const f = [i => a(addDays('2026-01-01', i), 'running', 30 + i * 37 % 160), i => a(addDays('2026-01-01', i)), i => i % 7 < 3 && a(addDays('2026-01-01', i), 'muscu', 70), i => i === 0 && a('2026-01-01'), i => a(addDays('2026-01-01', i), 'velo', 300)];
  for (const g of f) for (const n of [1, 2, 7, 30, 100, 365]) for (const [w, h] of [[318, 160], [360, 560], [1080, 1050], [1080, 1300]]) { const p = pave(an(n, g), w, h); assert.ok(plein(p), `${n} ${w}`); assert.equal(p.t.length, n); assert.ok(p.w <= w + .01 && p.h <= h + .01, `${n} ${w} ${p.w} ${p.h}`); }
});
test('mosaïque : une frise par mois, plus longue quand le mois est plus chargé, et le doigt retrouve son jour', () => {
  const p = pave(an(365, i => i % 4 && a(addDays('2026-01-01', i), 'running', i >= 181 && i < 212 ? 20 : 30 + i * 37 % 160)), 360, 560), long = m => Math.max(...p.t.filter(t => t.m === m).map(t => t.x + t.w));
  assert.equal(p.ms.length, 12); for (const t of p.t) assert.equal(p.ms[t.m], t.j.d.slice(0, 7)); assert.ok([0, 1, 2, 3, 4, 5, 7, 8].every(m => long(m) > long(6)));
  for (const t of p.t) assert.equal(touche(p, (t.x + .5) * p.a, t.m * p.pas + (t.y + .5) * p.b), t); assert.equal(touche(p, -1, 0), null); assert.equal(touche(p, 5, p.b * (p.R + .2)), null);
});
test('mosaïque : trois jours remplissent déjà plus de la moitié de la page', () => {
  for (const [w, h] of [[360, 560], [1080, 1114], [1080, 1175]]) { const p = pave(an(5, i => i % 2 ? null : a(addDays('2026-01-01', i), 'running', 50)), w, h); assert.ok(p.t.filter(t => t.j.l.length).reduce((n, t) => n + t.w * p.a * t.h * p.b, 0) > w * h * .5, `${w} ${h}`); }
});
