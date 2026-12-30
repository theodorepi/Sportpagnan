// Ce qui sort de l'appli à la demande : une séance dans un lien, une image à envoyer
import { CIRC, okEf } from './logic.js';
import { image, jpeg, png } from './photos.js';
import { FONTS, draw } from './images.js';
import { okSeq } from './seances.js';
import { okPlan } from './plans.js';
import { forLink, fromLink } from './defis.js';
import { fromLink as rdvIn } from './rdv.js';
import { lien, modele, recu } from './a-deux.js';
import { solSvg } from './sols.js';
import { CATS, EQUIP, EXOS } from './exos.js';

// ---------- Séance dans un lien : tout tient dans l'adresse, après le #, que le navigateur n'envoie à aucun serveur
const b64 = s => btoa(Array.from(new TextEncoder().encode(s), c => String.fromCharCode(c)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
const pick = (o, ks) => Object.fromEntries(ks.filter(k => o[k] !== undefined && o[k] !== '' && o[k] !== false).map(k => [k, o[k]]));
const XK = ['name', 'en', 'cat', 'group', 'equip', 'type', 'uni', 'bw', 'cue'], IK = ['ex', 'sets', 'lo', 'hi', 'rest', 'ss', 'ef'];
export const objSeq = (q, sport, own) => ({ v: 1, k: 's', n: q.name, sp: q.sp, ty: q.ty, b: q.b, ...(own && { m: pick(sport, ['name', 'k', 'g', 'pace', 'min']) }) });
export const packSeq = (...a) => b64(JSON.stringify(objSeq(...a))), packTpl = (...a) => b64(JSON.stringify(objTpl(...a)));
export function objTpl(t, exo) {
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
// ses : la séance du défi, s'il en a une : ['s' ou 'g', puis ce que demande objSeq ou objTpl]
export const packDefi = (d, sport, ses) => b64(JSON.stringify({ ...forLink(d, sport), ...(ses && { w: (ses[0] === 's' ? objSeq : objTpl)(...ses.slice(1)) }) }));
// Le même code, compressé quand c'est plus court
export const court = async code => { const z = await squeeze(un64(code)); return z.length < code.length ? z : code; };
// Invitation compressée (async), réponse tout de suite : le partage du téléphone s'ouvre dans le même appui
export const packRdv = (o, z) => z ? squeeze(JSON.stringify(o)) : b64(JSON.stringify(o));
export const packFait = (d, exo) => squeeze(JSON.stringify(lien(d, objTpl(modele(d), exo)))); // les séries d'un partenaire, voir a-deux.js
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
    if (o.k === 'd') { const d = root && fromLink(o); const w = d && o.w && parse(o.w); return d ? { k: 'd', d, sn: str(o.sn, 40), ...(w && { w }) } : null; }
    if (o.k === 'r' || o.k === 'y') return root ? rdvIn(o, parse, sportIn) : null;
    if (o.k === 'l') return root ? recu(o, parse) : null;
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
// Écran qui sait lire ce contenu
export const pageOf = r => ({ d: 'defi-', r: 'rdv-', y: 'rdv-' })[r?.k] || 'ajout-';
export const codeIn = txt => (String(txt).match(/#(?:defi|rdv)-([\w-]+)/) || String(txt).match(/#ajout-([\w-]+)/))?.[1] || (/^[\w-]{40,}$/.test(String(txt).trim()) ? String(txt).trim() : '');

// ---------- Image : le contenu et le style choisi. L'autocollant garde son fond transparent, donc en PNG
export { SIZES, STYLES, COULS, isPh, pal } from './images.js';
const solIm = {}, sol = id => solIm[id] ||= image('data:image/svg+xml,' + encodeURIComponent(solSvg(id, 1600))).catch(() => { delete solIm[id]; return null; });
export async function paint(o, p) {
  try { await Promise.all(FONTS.map(f => document.fonts.load(f))); } catch {}
  const l = await Promise.all((o.sols || []).map(sol)); return draw(document.createElement('canvas'), { ...o, sols: (o.sols || []).filter((_, i) => l[i]), sol: l.filter(Boolean) }, p);
}
export const render = async (o, p) => { const c = await paint(o, p); return p.s === 'colle' ? png(c) : jpeg(c, .92); };
// Petite image pour choisir un style d'un coup d'œil
export async function vignette(o, p) { const c = await paint(o, p), v = document.createElement('canvas'), w = 200; v.width = w; v.height = Math.round(c.height * w / c.width); const g = v.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, v.width, v.height); return v.toDataURL(p.s === 'colle' ? 'image/png' : 'image/jpeg', .85); }
