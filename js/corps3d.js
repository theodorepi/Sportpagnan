// Personnage 3D coloré selon les muscles, de face et de dos. Reprend le moteur des démonstrations (demo3d/), chargé à la demande.
let mod = null, st = null, toile = null;
const charge = () => mod ||= import('../demo3d/corps.js').then(() => import('../demo3d/moteur.js')).catch(e => { mod = null; throw e; });
const NEG = '#e38a35'; // même teinte que .mucl dans style.css
// Debout, bras un peu écartés pour voir les flancs
const POSE = { p: [0, .99, 0], pr: [0], hd: [0], f: [.13, 0, .146, 0, 10, 0], k: [.15, 0, 1], h: [.43, .82, .06], e: [.35, -.2, -1], t: [-.35, 0, 1], w: [0], c: .35 };
function preparer(M) {
  if (st) return;
  toile = document.createElement('canvas'); st = M.studio(toile); st.ambiance('carnet'); st.sol.visible = false; // pas d'ombre au sol, elle serait coupée au bord
  toile.addEventListener('webglcontextlost', () => { st = null; });
  st.charge({ id: 'corps', sexe: 'm', objets: {}, fort: [], aide: [], boucle: false, k: [[0, POSE], [1, {}]], cam: { c: [0, .9, 0], h: 1.92, l: 1.0, az: 0, el: 4 } });
}
// force : { muscle: 0 à 1 }, neg : muscles négligés. Les zones suivent l'ordre de ids.
function peindre(ids, force, neg) {
  const p = st.pr, a = p.heat.array; a.fill(0); p.u.tiede.value.set(NEG);
  ids.forEach((m, k) => { const c = p.champs[k], j = neg.includes(m) ? 1 : 0, f = j ? 1 : force[m] || 0; if (f) for (let i = 0; i < c.length; i++) a[2 * i + j] = Math.max(a[2 * i + j], c[i] * f); });
  p.heat.needsUpdate = true;
}
// el contient deux <canvas>, face puis dos. Un glissement du doigt fait tourner les deux.
export async function monter(el, ids, force, neg) {
  if (!el) return;
  try { const M = await charge(); if (!el.isConnected) return; preparer(M); peindre(ids, force, neg); }
  catch { if (el.isConnected) { el.classList.add('non'); el.querySelector('p').textContent = navigator.onLine ? 'Le personnage 3D ne peut pas s’afficher sur cet appareil.' : 'Connecte-toi une première fois pour voir le personnage, il restera ensuite disponible hors ligne.'; } return; }
  const cs = [...el.querySelectorAll('canvas')]; let tour = 0, raf = 0, g = null;
  const dessine = () => {
    raf = 0; if (!el.isConnected) return; if (!st) return void monter(el, ids, force, neg);
    const r = cs[0].getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width), h = Math.round(r.height); if (!w) return;
    st.taille(w, h, d);
    cs.forEach((c, i) => { st.image(0, i * 180 + tour, 4, 1); c.width = toile.width; c.height = toile.height; c.getContext('2d').drawImage(toile, 0, 0); });
  };
  const demande = () => { raf ||= requestAnimationFrame(dessine); };
  dessine(); el.classList.add('ok');
  el.onpointerdown = v => { g = [v.clientX, tour]; el.setPointerCapture(v.pointerId); };
  el.onpointermove = v => { if (g) { tour = g[1] - (v.clientX - g[0]) * .55; demande(); } };
  el.onpointerup = el.onpointercancel = () => { g = null; };
  new ResizeObserver((_, o) => { if (!el.isConnected) o.disconnect(); else demande(); }).observe(el);
}
