import test from 'node:test';
import assert from 'node:assert/strict';
import { pal, PALS, COULS, STYLES } from '../js/images.js';
import { hasSol } from '../js/sols.js';
import { SPORTS } from '../js/sports.js';

const lum = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
const con = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

test('images à partager : chaque sport a ses couleurs, toujours lisibles', () => {
  for (const s of SPORTS) assert.ok(PALS.includes(s.id), s.id);
  for (const id of PALS) assert.ok(hasSol(id), id);
  for (const id of PALS) for (const c of Object.keys(COULS)) { const p = pal(c, id); assert.ok(con(p.ink, p.bg) >= 4.5, `${id} ${c} texte`); assert.ok(con(p.tac, p.bg) >= 4, `${id} ${c} touche ${con(p.tac, p.bg)}`); assert.ok(con(p.mut, p.bg) >= 3, `${id} ${c} discret ${con(p.mut, p.bg)}`); }
  for (const [, c] of Object.values(STYLES)) assert.ok(COULS[c]);
});
