// Garder la séance active écran verrouillé. Écran verrouillé, un signal de 25 Hz à -67 dB, qu'aucune oreille n'entend, dit au téléphone que la page joue de l'audio : sans lui, Android ralentit puis fige les chronos.
// Chrome compte la page comme muette sous -72 dB (kSilenceThresholdDBFS) : un vrai zéro ne tiendrait pas. En mode mix, écran allumé, rien n'est émis.
// mix : passe par Web Audio et laisse la musique d'une autre appli. solo : passe par un lecteur audio avec commandes sur l'écran verrouillé ; plus solide, mais peut couper la musique.
export const MODES = [['mix', 'Avec ma musique'], ['solo', 'Priorité à la séance'], ['off', 'Non']];
let node = null, vol = null;
const LOW = .0006, level = () => { if (vol) vol.gain.value = document.hidden ? LOW : 0; };
try { document.addEventListener('visibilitychange', level); } catch {}
let el = null, on = '', url = '';
// Jamais de silence complet : le téléphone endormirait la page. HZ tombe juste sur la durée des boucles, donc aucun clic au raccord
const RATE = 8000, HZ = 25;
function wav(sec = 30) {
  const n = RATE * sec, b = new DataView(new ArrayBuffer(44 + n * 2)), w = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, RATE, true); b.setUint32(28, RATE * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, Math.round(Math.sin(2 * Math.PI * HZ * i / RATE) * 20), true);
  return new Blob([b.buffer], { type: 'audio/wav' });
}
export function stop() {
  if (!on) return; on = ''; try { node?.stop(); } catch {} node = vol = null; el?.pause();
  if ('mediaSession' in navigator) try { navigator.mediaSession.metadata = null; navigator.mediaSession.playbackState = 'none'; ['play', 'pause', 'nexttrack', 'previoustrack'].forEach(k => navigator.mediaSession.setActionHandler(k, null)); } catch {}
}
// À appeler souvent : ne fait rien si tout tourne déjà. acts : commandes de l'écran verrouillé
export function keep(mode, ac, acts) {
  if (mode === 'off') return stop(); if (on && on !== mode) stop();
  if (mode === 'mix') {
    if (!ac) return; if (ac.state !== 'running') ac.resume?.().catch(() => {}); if (node) return;
    try { const buf = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), d = buf.getChannelData(0), g = ac.createGain(); for (let i = 0; i < d.length; i++) d[i] = Math.sin(2 * Math.PI * HZ * i / ac.sampleRate); vol = g; level(); node = ac.createBufferSource(); node.buffer = buf; node.loop = true; node.connect(g).connect(ac.destination); node.start(); on = mode; } catch { node = null; }
    return;
  }
  if (on && el && !el.paused) return;
  url ||= URL.createObjectURL(wav()); if (!el) { el = new Audio(url); el.loop = true; } on = mode; el.play().then(() => { if (on !== mode) return el.pause(); media(acts); }).catch(() => { on = ''; });
}
export function media(acts) {
  if (on !== 'solo' || !('mediaSession' in navigator) || !acts) return;
  try { const m = navigator.mediaSession; m.metadata = new MediaMetadata({ title: acts.title, artist: acts.sub || 'Sportpagnan', artwork: [{ src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }] }); m.playbackState = 'playing'; for (const k of ['play', 'pause', 'nexttrack', 'previoustrack']) m.setActionHandler(k, acts[k] || null); } catch {}
}
// Horloge de l'appli
export function clock(f) { try { const w = new Worker(new URL('./tic.js', import.meta.url)); w.onmessage = f; w.onerror = () => setInterval(f, 250); } catch { setInterval(f, 250); } }
