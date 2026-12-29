// Démonstrations 3D : ce fichier reste léger, le moteur (demo3d/) n'est chargé qu'à la première démonstration affichée.
export const GESTES = new Set(`back-squat developpe-couche-barre rowing-barre gainage-planche souleve-de-terre developpe-militaire-barre tirage-vertical-prise-neutre fente-arriere-halteres
developpe-incline-halteres elevations-laterales-halteres curl-halteres extension-triceps-a-la-poulie developpe-couche-halteres tirage-vertical-prise-large ecarte-couche-halteres rowing-assis-a-la-poulie
developpe-epaules-halteres curl-marteau barre-au-front souleve-de-terre-roumain leg-extension leg-curl-allonge mollets-debout presse-a-cuisses leg-curl-assis hip-thrust-barre mollets-assis gainage-lateral
pompes tractions-pronation dips face-pull squat-bulgare-halteres epaule-debout muscle-up-barre world-s-greatest-stretch nordic-curl`.split(/\s+/));
const IC = { pause: '<path d="M8 5v14M16 5v14"/>', play: '<path d="M8 5l11 7-11 7z"/>' }, svg = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const VUES = [['q', '3/4'], ['f', 'Face'], ['p', 'Profil'], ['d', 'Dos']];
export const boite = id => GESTES.has(id) ? `<section class="g3" data-g3="${id}" aria-label="Démonstration du geste"><div class="g3s"><p class="g3w">Chargement du geste…</p></div><div class="g3c"></div></section>` : '';
let mod = null, st = null, toile = null, S = null, raf = 0;
const charge = () => mod ||= import('../demo3d/corps.js').then(() => import('../demo3d/moteur.js')).catch(e => { mod = null; throw e; });
const calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function preparer(M) {
  if (st) return; toile = document.createElement('canvas'); toile.setAttribute('role', 'img');
  st = M.studio(toile); st.ambiance('carnet');
  toile.addEventListener('webglcontextlost', () => { st = null; if (S?.el.isConnected) monter(S.el, S.e.id); });
  let g = null;
  toile.onpointerdown = v => { g = [v.clientX, v.clientY, S.az, S.vel]; toile.setPointerCapture(v.pointerId); };
  toile.onpointermove = v => { if (!g) return; S.but = null; S.az = g[2] - (v.clientX - g[0]) * .55; if (v.pointerType === 'mouse') S.vel = Math.min(60, Math.max(-4, g[3] + (v.clientY - g[1]) * .3)); vue(''); image(); };
  toile.onpointerup = toile.onpointercancel = () => { g = null; };
}
const vue = k => S.el.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k));
function taille() { const r = S.sc.getBoundingClientRect(); if (r.width) st.taille(Math.round(r.width), Math.round(r.height), Math.min(devicePixelRatio || 1, 2)); }
function image() {
  const e = S.e, D = e.pi.D; let c = 0; e.etapes.forEach(([t], i) => { if (S.t >= t - 1e-4) c = i; });
  S.fr.forEach((u, i) => { const a = e.etapes[i][0], b = e.etapes[i + 1]?.[0] ?? D; u.style.width = Math.min(1, Math.max(0, (S.t - a) / (b - a))) * 100 + '%'; });
  if (c !== S.c) { S.c = c; S.tx.innerHTML = `<b>${e.etapes[c][1]}</b> ${e.etapes[c][2]}`; }
  st.image(S.t, S.az, S.vel, 1.16);
}
const bouton = () => { const b = S.el.querySelector('.g3p'); b.innerHTML = svg(S.jeu ? 'pause' : 'play'); b.setAttribute('aria-label', S.jeu ? 'Mettre en pause' : 'Lire'); };
function tour(n) {
  raf = 0; if (!S || !S.el.isConnected || !st) return;
  const d = Math.min(.05, (n - S.n) / 1000 || 0), r = S.sc.getBoundingClientRect(); S.n = n;
  if (r.width && r.bottom > 0 && r.top < innerHeight && !document.hidden) {
    if (r.width !== S.w || r.height !== S.h) { S.w = r.width; S.h = r.height; taille(); S.sale = true; }
    let b = S.sale; S.sale = false;
    if (S.jeu) { S.t += d * (S.lent ? S.e.lent < 1 ? S.e.lent : .5 : 1); if (S.t >= S.e.pi.D) S.t %= S.e.pi.D; b = true; }
    if (S.but) { const k = 1 - Math.exp(-d * 9); S.az += (S.but[0] - S.az) * k; S.vel += (S.but[1] - S.vel) * k; if (Math.abs(S.but[0] - S.az) < .2) S.but = null; b = true; }
    if (b) image();
  }
  // affichage fermé (feuille refermée) : on s'arrête, monter() relancera
  if (r.width) raf = requestAnimationFrame(tour);
}
export async function monter(el, id) {
  if (!el) return; const sc = el.querySelector('.g3s'), ct = el.querySelector('.g3c');
  let M; try { M = await charge(); if (!el.isConnected) return; preparer(M); } catch { if (el.isConnected) { sc.innerHTML = `<p class="g3w">${navigator.onLine ? 'La démonstration 3D ne peut pas s’afficher sur cet appareil.' : 'Connecte-toi une première fois pour voir ce geste, il restera ensuite disponible hors ligne.'}</p>`; } return; }
  const e = M.EX.find(x => x.id === id), prev = S && S.e === e ? S : null;
  S = { el, sc, e, t: prev?.t ?? 0, az: prev?.az ?? e.cam.az, vel: prev?.vel ?? e.cam.el, jeu: prev?.jeu ?? !calme(), lent: prev?.lent ?? e.lent < 1, but: null, c: -1, w: 0, h: 0, n: performance.now(), sale: true };
  if (!prev && calme()) S.t = e.debut;
  if (st.ex !== e) st.charge(e);
  toile.setAttribute('aria-label', 'Personnage 3D qui montre le geste, à faire tourner du doigt'); sc.replaceChildren(toile);
  ct.innerHTML = `<div class="g3f">${e.etapes.map(x => `<button aria-label="Aller à l’étape ${x[1]}"><i><u></u></i></button>`).join('')}</div><p class="g3t"></p>
    <div class="g3b"><button class="g3p"></button><button class="g3l" aria-pressed="${S.lent}">Ralenti</button><div class="seg" role="group" aria-label="Angle de vue">${VUES.map(([k, n]) => `<button data-v="${k}" aria-pressed="${k === 'q' && !prev}">${n}</button>`).join('')}</div></div>
    <p class="g3m">${e.fort.map(m => `<span class="on">${M.NOMS[m]}</span>`).join('')}${e.aide.map(m => `<span>${M.NOMS[m]}</span>`).join('')}</p>`;
  S.tx = ct.querySelector('.g3t'); S.fr = [...ct.querySelectorAll('.g3f u')]; bouton();
  ct.querySelectorAll('.g3f button').forEach((b, i) => { b.onclick = () => { S.t = (e.etapes[i][3] ?? e.etapes[i][0]) + 1e-3; S.jeu = false; bouton(); image(); }; });
  ct.querySelector('.g3p').onclick = () => { S.jeu = !S.jeu; bouton(); };
  ct.querySelector('.g3l').onclick = v => { S.lent = !S.lent; v.currentTarget.setAttribute('aria-pressed', S.lent); };
  ct.querySelectorAll('[data-v]').forEach(b => { b.onclick = () => { const k = b.dataset.v, s = Math.sign(e.cam.az) || 1; let a = { q: e.cam.az, f: 0, p: 90 * s, d: 180 }[k]; while (a - S.az > 180) a -= 360; while (a - S.az < -180) a += 360; S.but = [a, k === 'q' ? e.cam.el : 6]; vue(k); if (calme()) { [S.az, S.vel] = S.but; S.but = null; S.sale = true; } }; });
  if (!raf) raf = requestAnimationFrame(tour);
}
// Garde le moteur pour le hors-ligne, un peu après l'ouverture : le service worker range ce qui passe dans son cache
export const precharger = () => { if (navigator.serviceWorker?.controller && !navigator.connection?.saveData) for (const f of ['corps', 'moteur']) fetch(new URL(`../demo3d/${f}.js`, import.meta.url)).then(r => r.arrayBuffer()).catch(() => {}); };
