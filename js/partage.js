// Ce qui sort de l'appli à la demande : une séance dans un lien, une image à envoyer
import { CIRC, okEf } from './logic.js';
import { jpeg } from './photos.js';
import { place } from './traces.js';
import { okSeq } from './seances.js';
import { okPlan } from './plans.js';
import { forLink, fromLink } from './defis.js';
import { solSvg } from './sols.js';
import { CATS, EQUIP, EXOS } from './exos.js';

// ---------- Séance dans un lien : tout tient dans l'adresse, après le #, que le navigateur n'envoie à aucun serveur
const b64 = s => btoa(Array.from(new TextEncoder().encode(s), c => String.fromCharCode(c)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
const pick = (o, ks) => Object.fromEntries(ks.filter(k => o[k] !== undefined && o[k] !== '' && o[k] !== false).map(k => [k, o[k]]));
const XK = ['name', 'en', 'cat', 'group', 'equip', 'type', 'uni', 'bw', 'cue'], IK = ['ex', 'sets', 'lo', 'hi', 'rest', 'ss', 'ef'];
const objSeq = (q, sport, own) => ({ v: 1, k: 's', n: q.name, sp: q.sp, ty: q.ty, b: q.b, ...(own && { m: pick(sport, ['name', 'k', 'g', 'pace', 'min']) }) });
export const packSeq = (...a) => b64(JSON.stringify(objSeq(...a))), packTpl = (...a) => b64(JSON.stringify(objTpl(...a)));
function objTpl(t, exo) {
  const all = [...t.items, ...(t.fin?.items || [])], x = {}; all.forEach(i => { if (!EXOS.some(e => e.id === i.ex)) x[i.ex] = pick(exo(i.ex), XK); });
  return { v: 1, k: 'g', n: t.name, c: t.cat, i: t.items.map(i => pick(i, IK)), ci: t.circ, ...(t.fin?.items?.length && { f: { circ: t.fin.circ, items: t.fin.items.map(i => pick(i, IK)) } }), ...(Object.keys(x).length && { x }) };
}
// Programme entier : les séances une seule fois chacune, puis le calendrier. Compressé quand le navigateur sait le faire
export async function packPlan(p, get, exo, sport, mine) {
  const s = [], ix = {}, row = x => { const src = x.k === 'f' ? null : get(x); if (x.k !== 'f' && !(x.k === 't' ? src?.items.length : src?.b.some(b => b.st.length))) return null; const key = x.k + x.ref; if (src && ix[key] === undefined) ix[key] = s.push(x.k === 't' ? objTpl(src, exo) : objSeq(src, sport(src.sp), mine(src.sp))) - 1; return { d: x.d, k: x.k, ...(src ? { r: ix[key] } : { sp: x.sp, min: x.min, ...(x.km && { km: x.km }), ...(mine(x.sp) && { m: pick(sport(x.sp), ['name', 'k', 'g', 'pace', 'min']) }) }), ...(x.h && { h: x.h }) }; }, rows = l => l.map(row).filter(Boolean);
  const o = { v: 1, k: 'p', n: p.name, w: p.n, up: p.up, li: p.light, cu: p.cut, wk: rows(p.wk), ov: Object.fromEntries(Object.entries(p.ov).map(([k, v]) => [k, { ...(v.f !== undefined && { f: v.f }), ...(v.l && { l: rows(v.l) }) }])) }; return squeeze(JSON.stringify({ ...o, s }));
}
const pipe = async (bytes, tr, max = 2e6) => { const r = new Blob([bytes]).stream().pipeThrough(tr).getReader(), out = []; let n = 0; for (;;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > max) { r.cancel(); throw Error('trop gros'); } out.push(value); } return new Uint8Array(await new Blob(out).arrayBuffer()); };
const b64b = u => { let s = ''; for (const c of u) s += String.fromCharCode(c); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
export const packDefi = (d, sport) => b64(JSON.stringify(forLink(d, sport)));
async function squeeze(txt) { try { return 'z1' + b64b(await pipe(new TextEncoder().encode(txt), new CompressionStream('deflate-raw'))); } catch { return b64(txt); } }
// Un code compressé redevient un code ordinaire, que unpack sait vérifier
export async function open(code) { if (!/^z1[\w-]{10,60000}$/.test(code || '')) return code; try { return b64(new TextDecoder().decode(await pipe(Uint8Array.from(atob(code.slice(2).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), new DecompressionStream('deflate-raw'), 1e6))); } catch { return ''; } }
const str = (s, n = 80) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n) : '', id = x => typeof x === 'string' && /^[a-z0-9-]{1,80}$/.test(x);
const int = (n, a, b) => Number.isFinite(n) ? Math.min(b, Math.max(a, Math.round(n))) : null;
const items = (l, x) => { if (!Array.isArray(l) || !l.length || l.length > 60) return null; const out = l.map(i => i && id(i.ex) && (Object.hasOwn(x, i.ex) || EXOS.some(e => e.id === i.ex)) ? { ex: i.ex, sets: int(i.sets, 1, 20), lo: int(i.lo, 1, 3600), hi: int(i.hi, 1, 3600), rest: int(i.rest, 0, 900), ...(i.ss === true && { ss: true }), ...(okEf(i.ef) && { ef: { ...(i.ef.k && { k: i.ef.k }), ...(i.ef.s && { s: i.ef.s }), ...(i.ef.t && { t: [...i.ef.t] }) } }) } : null); return out.every(i => i && Object.values(i).every(v => v !== null)) ? out : null; };
const circ = c => { if (!c || !Object.hasOwn(CIRC, c.m)) return null; const o = { m: c.m, rounds: int(c.rounds, 1, 60), on: int(c.on, 1, 600), off: int(c.off, 0, 600), pause: int(c.pause, 0, 600) }; return Object.values(o).includes(null) ? null : o; };
// Ouvre un code reçu. Rien n'est repris tel quel : tout ce qui ne ressemble pas à une séance est refusé.
export function unpack(code) {
  try {
    return /^[\w-]{10,1500000}$/.test(code) ? parse(JSON.parse(un64(code)), true) : null;
  } catch { return null; }
}
const sportIn = m => m && str(m.name, 40) && ['club', 'dist', 'temps'].includes(m.k) ? { name: str(m.name, 40), k: m.k, min: int(m.min, 1, 600) || 60, ...(str(m.g, 20) && { g: str(m.g, 20) }), ...(['km', 'h', '100'].includes(m.pace) && { pace: m.pace }) } : null;
function parsePlan(o) {
  if (!Array.isArray(o.s) || o.s.length > 400) return null; const s = o.s.map(x => parse(x)); if (s.includes(null)) return null; let n = 0;
  const row = x => { const src = x.k === 'f' ? null : s[x.r]; if (x.k !== 'f' && src?.k !== (x.k === 't' ? 'g' : 's')) throw Error('séance'); return { id: 'r' + n++, d: x.d, k: x.k, sp: src ? src.k === 'g' ? 'muscu' : src.q.sp : x.sp, min: src ? 0 : int(x.min, 0, 1440) ?? 60, ...(src ? { ref: 'r' + x.r } : {}), ...(!src && x.km > 0 && { km: Math.min(1000, x.km) }), ...(x.h && { h: x.h }), ...(!src && sportIn(x.m) && { m: sportIn(x.m) }) }; }, rows = l => { if (!Array.isArray(l) || l.length > 60) throw Error('semaine'); return l.map(row); };
  const p = { id: 'recue', name: str(o.n) || 'Programme reçu', n: o.w, up: o.up, light: o.li, cut: o.cu, wk: rows(o.wk), ov: Object.fromEntries(Object.entries(o.ov || {}).map(([k, v]) => [k, { ...(v.f !== undefined && { f: v.f }), ...(v.l && { l: rows(v.l) }) }])) };
  return okPlan(p) ? { k: 'p', p, s } : null;
}
function parse(o, root) {
  try {
    if (!o || o.v !== 1) return null; const name = str(o.n) || 'Séance reçue';
    if (o.k === 'p') return root ? parsePlan(o) : null;
    if (o.k === 'd') { const d = root && fromLink(o); return d ? { k: 'd', d, sn: str(o.sn, 40) } : null; }
    if (o.k === 's') {
      if (!Array.isArray(o.b) || o.b.length > 40 || o.b.some(b => !Array.isArray(b?.st) || b.st.length > 60)) return null;
      const b = o.b.map(b => ({ r: b.r, st: b.st.map(s => ({ n: str(s.n) || 'Étape', u: s.u, v: Math.min(3e5, s.v), z: s.z, ...(str(s.w, 30) && { w: str(s.w, 30) }), ...(str(s.g, 40) && { g: str(s.g, 40) }) })) })), q = { id: 'recue', sp: o.sp, name, ...(typeof o.ty === 'string' && /^[\p{L}\d+-]{1,120}$/u.test(o.ty) && { ty: o.ty }), b };
      if (!okSeq(q) || !b.some(x => x.st.length)) return null;
      const m = sportIn(o.m);
      return { k: 's', q, m };
    }
    if (o.k !== 'g') return null;
    const x = {}; for (const [k, e] of Object.entries(o.x || {}).slice(0, 60)) { if (!id(k) || !e || !str(e.name) || !['kg', 'pc', 'rep', 'sec', 'secl', 'cm', 'cht'].includes(e.type)) return null; const cat = Object.hasOwn(CATS, e.cat) ? e.cat : 'muscu'; x[k] = { name: str(e.name), en: str(e.en), cat, group: EXOS.some(y => y.group === e.group) ? e.group : EXOS.find(y => y.cat === cat).group, equip: Array.isArray(e.equip) ? e.equip.filter(y => Object.hasOwn(EQUIP, y)) : [], type: e.type, cue: str(e.cue, 500), ...(e.uni === true && { uni: true }), ...(e.bw && Number.isFinite(e.bw) && { bw: e.bw }) }; }
    const l = items(o.i, x), c = o.ci === undefined ? undefined : circ(o.ci), f = o.f && { circ: circ(o.f.circ), items: items(o.f.items, x) }; if (!l || c === null || (f && (!f.circ || !f.items))) return null;
    return { k: 'g', t: { id: 'recue', name, cat: Object.hasOwn(CATS, o.c) ? o.c : 'muscu', items: l, ...(c && { circ: c }), ...(f && { fin: f }) }, x };
  } catch { return null; }
}
export const codeIn = txt => (String(txt).match(/#defi-([\w-]+)/) || String(txt).match(/#ajout-([\w-]+)/))?.[1] || (/^[\w-]{40,}$/.test(String(txt).trim()) ? String(txt).trim() : '');

// ---------- Image : photo de la séance ou fond de l'appli, avec les chiffres par-dessus
const F = '"Instrument Sans", system-ui, sans-serif', D = 'Newsreader, Georgia, serif', ENC = '#a5b1ff', INK = '#eeeef2', LIG = '#3a3d4a';
export const SIZES = { post: [1080, 1350], story: [1080, 1920] };
export function draw(cv, o) {
  const [W, H] = SIZES[o.fmt], g = cv.getContext('2d'), P = 84; cv.width = W; cv.height = H; g.textBaseline = 'alphabetic';
  const font = (s, w) => { g.font = `${w} ${s}px ${w < 500 ? D : F}`; try { g.letterSpacing = `${w < 500 ? -s * .025 : 0}px`; } catch {} };
  const fit = (t, s, w, max, min = 30) => { do { font(s, w); } while (g.measureText(t).width > max && (s -= 2) > min); while (t.length > 2 && g.measureText(t).width > max) t = t.slice(0, -2).trimEnd() + '…'; return [t, s]; };
  const wrap = (t, s, w, max, lines) => { font(s, w); const out = ['']; for (const x of t.split(/\s+/)) { const n = out.at(-1) ? out.at(-1) + ' ' + x : x; if (g.measureText(n).width <= max || !out.at(-1)) out[out.length - 1] = n; else out.push(x); } if (out.length > lines) { out.length = lines; out[lines - 1] += '…'; } return out.map(x => fit(x, s, w, max)[0]); };
  if (o.photo) {
    const i = o.photo, k = Math.max(W / i.naturalWidth, H / i.naturalHeight), w = i.naturalWidth * k, h = i.naturalHeight * k; g.drawImage(i, (W - w) / 2, (H - h) / 2, w, h);
    const sh = (a, b, c) => { const l = g.createLinearGradient(0, a, 0, b); c.forEach(([p, x]) => l.addColorStop(p, `rgba(12,13,18,${x})`)); g.fillStyle = l; g.fillRect(0, Math.min(a, b), W, Math.abs(b - a)); };
    sh(0, 260, [[0, .5], [1, 0]]); sh(H, H - (o.rows?.length ? 1100 : 800) - (o.fmt === 'story' ? 300 : 0), [[0, .9], [.75, .66], [1, 0]]);
  } else { g.fillStyle = '#14151c'; g.fillRect(0, 0, W, H); }
  const mut = o.photo ? 'rgba(255,255,255,.8)' : '#a2a4b2', top = o.fmt === 'story' ? 250 : P + 30, bot = o.fmt === 'story' ? H - 260 : H - P;
  // En haut : le sport ou la période, et l'appli
  const sols = (o.sol || []).slice(0, 4), vs = 84; let kx = P; sols.forEach(im => { g.save(); g.beginPath(); g.roundRect(kx, top - 56, vs, vs, 22); g.clip(); g.drawImage(im, kx, top - 56, vs, vs); g.restore(); kx += vs + 10; }); if (sols.length) kx += 14;
  g.fillStyle = INK; const [k] = fit(o.kick, 40, 600, W - P - kx - 270); g.fillText(k, kx, top); g.textAlign = 'right'; g.fillStyle = mut; font(34, 500); g.fillText('Sportpagnan', W - P, top); g.textAlign = 'left'; 
  // En bas, de bas en haut : chiffres, lignes par sport, titre
  const tr = o.parts?.length > 0, lone = !o.photo && !o.rows?.length && !tr, hero = lone && o.stats[0]; let y = bot; const st = o.stats.slice(hero ? 1 : 0, 3);
  if (st.length) {
    let s = 108, ws; do { s -= 2; font(s, 400); ws = st.map(([v]) => g.measureText(v).width); font(32, 500); ws = ws.map((w, i) => Math.max(w, g.measureText(st[i][1]).width)); } while (s > 40 && ws.reduce((a, b) => a + b, 0) + 56 * (st.length - 1) > W - 2 * P);
    const gap = Math.min(110, st.length > 1 ? (W - 2 * P - ws.reduce((a, b) => a + b, 0)) / (st.length - 1) : 0); let x = P;
    st.forEach(([v, n], i) => { g.fillStyle = mut; font(32, 500); g.fillText(n, x, y); g.fillStyle = ENC; font(s, 400); g.fillText(v, x, y - 52); x += ws[i] + gap; });
    y -= 52 + s + 34; y -= 40;
  }
  // Déroulé de la séance, une barre par étape
  if (o.bars?.length) { const t = o.bars.reduce((n, b) => n + b[0], 0), gp = o.bars.length > 60 ? 2 : 5, w = W - 2 * P - gp * (o.bars.length - 1); let x = P; for (const [n, z] of o.bars) { const bw = Math.max(1, w * n / t), h = [22, 48, 78, 108, 132][z]; g.fillStyle = z > 2 ? ENC : ['#4e515e', '#777a89', '#a2a4b2'][z]; g.beginPath(); g.rect(x, y - h, bw, h); g.fill(); x += bw + gp; } y -= 132 + 60; }
  // Sans photo, le chiffre principal occupe la place
  if (hero) { const [t, s] = fit(hero[0], 360, 400, W - 2 * P, 120), c = top + (y - 300 - top) / 2 + s * .4; g.fillStyle = ENC; g.fillText(t, P - s * .04, c); g.fillStyle = mut; font(44, 500); g.fillText(hero[1], P, c + 74); }
  const ts = o.photo || o.rows?.length > 5 ? 112 : 150, L = wrap(o.title, ts, 400, W - 2 * P, 3), rows = (o.rows || []).slice(0, o.photo ? 5 : Math.max(5, Math.floor((y - top - 30 - L.length * ts * .98 - (o.sub ? 62 : 0)) / 104))); for (const [n, v, p] of [...rows].reverse()) { for (const [c, w] of p === undefined ? [] : [[o.photo ? 'rgba(255,255,255,.25)' : '#282a36', W - 2 * P], [ENC, Math.max(12, (W - 2 * P) * p)]]) { g.fillStyle = c; g.beginPath(); g.roundRect(P, y - 12, w, 12, 6); g.fill(); } if (p === undefined) { g.fillStyle = o.photo ? 'rgba(255,255,255,.25)' : '#282a36'; g.fillRect(P, y - 6, W - 2 * P, 2); } g.textAlign = 'right'; g.fillStyle = mut; font(34, 500); g.fillText(v, W - P, y - 36); const vw = g.measureText(v).width; g.textAlign = 'left'; g.fillStyle = INK; g.fillText(fit(n, 36, 600, W - 2 * P - vw - 30)[0], P, y - 36); y -= 104; }
  if (rows.length) y -= 20;
  if (o.sub) { g.fillStyle = mut; g.fillText(fit(o.sub, 38, 500, W - 2 * P)[0], P, y); y -= 62; }
  g.fillStyle = INK; [...L].reverse().forEach(t => { font(ts, 400); g.fillText(fit(t, ts, 400, W - 2 * P)[0], P - ts * .03, y); y -= ts * .98; });
  // Parcours, dans la place qui reste
  if (tr) {
    const a = top + 90; let b = y - 10;
    if (o.el?.length && !o.photo && b - a > 420) { const h = 96, lo = Math.min(...o.el), k = h / (Math.max(...o.el) - lo || 1), X = i => P + i * (W - 2 * P) / (o.el.length - 1); g.beginPath(); g.moveTo(P, b); o.el.forEach((v, i) => g.lineTo(X(i), b - 8 - (v - lo) * k)); g.lineTo(W - P, b); g.closePath(); g.fillStyle = LIG; g.fill(); b -= h + 60; }
    const h = Math.min(b - a, o.photo ? 620 : 900), y0 = a + (b - a - h) / 2; if (h > 160) { const l = place(o.parts, W - 2 * P, h, 16); g.lineJoin = g.lineCap = 'round'; const line = () => l.forEach(p => { g.beginPath(); p.forEach(([x, z], i) => i ? g.lineTo(P + x, y0 + z) : g.moveTo(P + x, y0 + z)); g.stroke(); }); if (o.photo) { g.strokeStyle = 'rgba(12,13,18,.45)'; g.lineWidth = 22; line(); } g.strokeStyle = ENC; g.lineWidth = 9; line(); }
  }
  return cv;
}
export async function render(o) {
  try { await Promise.all([document.fonts.load(`600 40px ${F}`), document.fonts.load(`500 40px ${F}`), document.fonts.load(`400 40px ${D}`)]); } catch {}
  o = { ...o, sol: (await Promise.all((o.sols || []).map(id => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = 'data:image/svg+xml,' + encodeURIComponent(solSvg(id)); })))).filter(Boolean) };
  return jpeg(draw(document.createElement('canvas'), o), .9);
}
