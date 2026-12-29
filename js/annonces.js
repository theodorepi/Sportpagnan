// Annonces enregistrées. Écran verrouillé, le téléphone peut couper sa synthèse vocale alors que les sons de l'appli passent : la voix est alors jouée comme un son.
// Une phrase est découpée en morceaux enregistrés, du plus long au plus court. voix/annonces.json : liste [clé, taille], dans l'ordre de voix/annonces.bin (mp3 bout à bout). Fabriqué par tools/voix.
import { words } from './voix.js';
const norm = t => words(t).replace(/(\d)[\u202f\u00a0 ](?=\d{3}(?!\d))/g, '$1').replace(/(\d)[,.](?=\d)/g, '$1 virgule ').toLowerCase().normalize('NFC').replace(/œ/g, 'oe').replace(/(^|[^\p{L}\p{N}])1 (?=(?:minute|heure|seconde)(?!\p{L}))/gu, '$1une ');
const toks = t => [...norm(t).matchAll(/([\p{L}\p{N}]+)([^\p{L}\p{N}]*)/gu)].map(m => ({ w: m[1], gap: /[.!?:;]/.test(m[2]) ? .3 : /[,()]/.test(m[2]) ? .15 : 0 }));
// Même clé pour deux écritures du même texte
export const keyOf = t => toks(t).map(x => x.w).join(' ');
const num = (n, has) => { const out = []; for (const p of [1000, 100]) if (n > p && n % p && !has(String(n))) { const h = Math.floor(n / p) * p; if (!has(String(h))) return null; out.push(String(h)); n -= h; } return has(String(n)) ? [...out, String(n)] : null; };
// Phrase vers morceaux : [{ k: clé, gap: silence après }]. Un nom créé par l'utilisateur n'est pas enregistré : « ton exercice » à la place
export function parts(txt, has, max = 12) {
  const T = toks(txt), out = []; let said = false;
  for (let i = 0; i < T.length;) {
    // le plus long morceau connu à partir d'ici, même s'il contient une virgule
    let n = Math.min(max, T.length - i); while (n && !has(T.slice(i, i + n).map(x => x.w).join(' '))) n--;
    let end = i; while (end < T.length - 1 && !T[end].gap) end++; end++; // fin du groupe, à la ponctuation
    const take = m => { out.push({ k: T.slice(i, i + m).map(x => x.w).join(' '), gap: T[i + m - 1].gap }); if (out.at(-1).gap === .3) said = false; i += m; };
    const ns = !n && /^\d+$/.test(T[i].w) && num(+T[i].w, has); if (ns) { ns.forEach(k => out.push({ k, gap: 0 })); out.at(-1).gap = T[i].gap; i++; continue; }
    if (n && i + n >= end) { take(n); continue; }
    // groupe entier lisible morceau par morceau ? sinon il contient un nom inconnu
    let j = i, ok = true; while (j < end && ok) { let m = end - j; while (m && !has(T.slice(j, j + m).map(x => x.w).join(' '))) m--; if (!m && /^\d+$/.test(T[j].w) && num(+T[j].w, has)) m = 1; ok = !!m; j += m; }
    if (n && (ok || T.slice(i, i + n).map(x => x.w).join(' ') === 'enchaîne avec')) { take(n); continue; }
    const after = out.length && /^\d/.test(out.at(-1).k) || /^(kilos|mètres|répétitions|secondes|minutes)$/.test(out.at(-1)?.k), gap = T[end - 1].gap;
    if (!said && !after) { out.push({ k: 'ton exercice', gap }); said = true; } else if (out.length) out.at(-1).gap = Math.max(out.at(-1).gap, gap);
    if (gap === .3) said = false; i = end;
  }
  return out;
}
let idx = null, bin = null, wait = null, failAt = 0, nodes = [], turn = 0; const buf = new Map();
export const ready = () => !!bin;
// À appeler dès le début d'une séance : télécharge une fois, puis reste disponible hors ligne
export function load() {
  if (bin) return Promise.resolve(true); if (wait) return wait; if (Date.now() - failAt < 2e4) return Promise.resolve(false);
  return wait = (async () => {
    try {
      const [j, b] = await Promise.all(['json', 'bin'].map(async x => { const r = await fetch(`voix/annonces.${x}`); if (!r.ok) throw 0; return x === 'json' ? r.json() : r.arrayBuffer(); }));
      const m = new Map(); let o = 0; for (const [k, n] of j) { m.set(k, [o, n]); o += n; }
      // deux fichiers de versions différentes : on oublie et on recommencera
      if (o !== b.byteLength) { for (const k of await caches.keys()) if (k.startsWith('voix-')) await caches.delete(k); throw 0; }
      idx = m; bin = b; return true;
    } catch { failAt = Date.now(); return false; } finally { wait = null; }
  })();
}
const clip = (ac, k) => { if (!buf.has(k)) { if (buf.size > 150) buf.delete(buf.keys().next().value); const [o, n] = idx.get(k), p = ac.decodeAudioData(bin.slice(o, o + n)); buf.set(k, p); p.catch(() => buf.delete(k)); } return buf.get(k); };
// Volume : v de 0,1 à 3. Au-dessus de 1, les passages faibles montent et les crêtes sont arrondies avant de saturer
let bus = null;
export function out(ac, v) {
  if (bus?.ac !== ac) { const g = ac.createGain(), c = ac.createDynamicsCompressor(), m = ac.createGain(), w = ac.createWaveShaper(); c.threshold.value = -24; c.knee.value = 12; c.ratio.value = 4; c.attack.value = .003; c.release.value = .15; w.oversample = '2x'; w.curve = Float32Array.from({ length: 2049 }, (_, i) => { const x = (i - 1024) / 1024, a = Math.abs(x); return Math.sign(x) * (a < .7 ? a : .7 + .25 * Math.tanh((a - .7) / .25)); }); g.connect(ac.destination); c.connect(m).connect(w).connect(ac.destination); bus = { ac, g, c, m }; }
  if (v <= 1) { bus.g.gain.value = v; return bus.g; } bus.m.gain.value = .9 + (v - 1) * .6; return bus.c;
}
// Phrase entièrement enregistrée, sans « ton exercice » à la place d'un nom
export const whole = txt => !!bin && !parts(txt, k => idx.has(k)).some(p => p.k === 'ton exercice');
export function hush() { turn++; nodes.forEach(n => { try { n.stop(); } catch {} }); nodes = []; }
// Rend false si rien n'a pu être joué. at : pas avant cet instant de l'horloge audio (fin d'un bip). end : appelé quand la phrase a été lue en entier
export async function say(txt, ac, at = 0, end, v = 1) {
  hush(); const me = turn, t0 = Date.now(); if (!ac || !await load()) return false; if (me !== turn || Date.now() - t0 > 4000) return true;
  try {
    const l = parts(txt, k => idx.has(k)); if (!l.length) return false; if (ac.state !== 'running') ac.resume?.().catch(() => {});
    const bs = await Promise.all(l.map(p => clip(ac, p.k))); if (me !== turn) return true;
    let t = Math.max(ac.currentTime + .03, at); const to = out(ac, v); nodes = bs.map((b, i) => { const n = ac.createBufferSource(); n.buffer = b; n.connect(to); n.start(t); t += b.duration + l[i].gap; return n; });
    if (end) nodes.at(-1).onended = () => { if (me === turn) end(); }; return true;
  } catch { return false; }
}
