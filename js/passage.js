// Passage d'un écran à l'autre : sens de la navigation, position dans la page, animation.
// Sans l'API View Transitions, ou si les animations sont réduites, l'écran change tout de suite.
const D = document, H = D.documentElement, N = window.navigation, calme = matchMedia('(prefers-reduced-motion:reduce)');
const nom = h => h.replace(/^#/, '') || 'aujourdhui';
let type = '', ua = false, vt = null, clic = null, rang = 0, y = history.state?.y || 0, carteDe = '', lents = 0;
const pos = new Map(), ouverts = new Set();
// La position est rendue par l'appli : sinon le navigateur déplace l'ancien écran juste avant l'animation
history.scrollRestoration = 'manual';

// ---------- Historique : Navigation API, sinon un numéro d'ordre gardé dans history.state
const piste = []; let long = history.length;
if (!N) { rang = history.state?.i || 0; piste[rang] = nom(location.hash); history.replaceState({ ...history.state, i: rang }, ''); } else rang = N.currentEntry?.index ?? 0;
N?.addEventListener('navigate', e => { if (e.hashChange) type = e.navigationType; });
addEventListener('popstate', e => { ua = !!e.hasUAVisualTransition; });
const cle = () => N ? N.currentEntry?.key : rang;
let ici = cle();
function sens() {
  const de = rang; let s;
  if (N) { rang = N.currentEntry.index; s = type === 'traverse' ? rang < de ? 'recule' : 'avance' : type; }
  else {
    const i = history.state?.i;
    if (i !== undefined) { rang = i; s = i < de ? 'recule' : 'avance'; }
    else { s = history.length === long && long < 50 && piste.length === de + 1 ? 'replace' : 'push'; if (s === 'push') piste.length = ++rang; history.replaceState({ i: rang }, ''); }
    piste[rang] = nom(location.hash); long = history.length;
  }
  ici = cle(); y = s === 'recule' || s === 'avance' ? pos.get(ici) ?? history.state?.y ?? 0 : 0; return s;
}
// Travail lourd (3D) : il attend la fin de l'animation
export const apres = f => { if (vt) vt.finished.catch(() => {}).then(f); else f(); };
export const hauteur = () => y;
export const reculable = () => N ? N.canGoBack : rang > 0; // y a-t-il un écran de l'appli derrière celui-ci
export const garde = () => { pos.set(ici, scrollY); history.replaceState({ ...history.state, y: scrollY }, ''); };
// Revenir à un écran : on remonte l'historique s'il y est déjà, pour que la touche retour d'Android ne ramène pas en avant
export function revient(h, proche) {
  const l = N ? N.entries().map(e => { const u = new URL(e.url); return u.pathname === location.pathname ? nom(u.hash) : null; }) : piste, i = N ? N.currentEntry.index : rang;
  const k = l.lastIndexOf(h, i - 1); if (i > 0 && k >= 0 && (!proche || k === i - 1)) { history.go(k - i); return true; }
  if (!proche) location.replace('#' + h); return false;
}

// ---------- Carte d'où part un écran : la carte touchée, ou au retour celle qui mène à l'écran quitté
D.addEventListener('click', e => { const el = e.target.closest?.('main [data-a]'); clic = el && { el, t: Date.now() }; }, true);
// Pendant l'animation, le navigateur donne tous les appuis à la page entière : on finit l'animation et on rend l'appui au bouton visé
let coupe = false;
D.addEventListener('pointerdown', () => { coupe = !!vt; vt?.skipTransition(); }, true);
D.addEventListener('click', e => {
  if (e.target !== H || !(vt || coupe)) return; const { clientX: x, clientY: z } = e; coupe = false; e.stopPropagation(); vt?.skipTransition();
  const rend = n => { const el = D.elementFromPoint(x, z); if (el && el !== H) { el.closest('input,textarea')?.focus(); el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: x, clientY: z })); /* une icône SVG n'a pas de click() */ } else if (n) requestAnimationFrame(() => rend(n - 1)); }; rend(4);
}, true);
const carte = el => {
  const c = el && (el.closest('.cd,.now1,.ag') || el); if (!c?.isConnected) return null;
  const r = c.getBoundingClientRect(); return r.width > innerWidth * .4 && r.height > 40 && r.height < innerHeight * .75 && r.bottom > 20 && r.top < innerHeight - 90 ? c : null;
};
const lien = h => [...D.querySelectorAll('main [data-a=go]')].filter(b => b.dataset.to === h).map(carte).find(Boolean);
const mesure = (c, m) => {
  const a = c.getBoundingClientRect(), b = m.getBoundingClientRect(), px = v => v + 'px';
  return { c: [px(a.left), px(a.top), px(a.width), px(a.height), getComputedStyle(c).borderRadius.split(' ')[0]], m: [px(b.left), '0px', px(b.width), px(innerHeight), '0px'], d: b.top / b.width * 100 + '%' };
};
const pose = (p, l) => ['x', 'y', 'w', 'h', 'r'].forEach((k, i) => H.style.setProperty(`--${p}${k}`, l[i]));
const nomme = (el, n) => { if (el) el.style.viewTransitionName = n; };

// Un écran redessiné pendant que sa carte se referme : la carte est neuve, on lui rend son nom
export const suite = () => { if (carteDe) nomme(lien(carteDe), 'carte'); };

const ONGLETS = ['aujourdhui', 'planning', 'seances', 'programmes', 'exos', 'progres'];
export function passe(avant, dessine) {
  const s = sens(), de = nom(avant), vers = nom(location.hash), direct = ua || calme.matches || !D.startViewTransition || D.hidden || lents > 2, m = D.querySelector('main'); ua = false;
  const parti = clic && Date.now() - clic.t < 900 ? clic.el : null; clic = null;
  let sorte = s === 'replace' || (ONGLETS.includes(vers) && (s === 'push' || ONGLETS.includes(de))) ? 'fondu' : s === 'recule' ? 'retour' : 'entre';
  if (direct) return dessine();
  let c = null, geo = null;
  if (sorte === 'entre') { c = s === 'push' ? carte(parti) : lien(vers); if (c) { sorte = 'ouvre'; geo = mesure(c, m).c; nomme(c, 'carte'); ouverts.add(vers); } else ouverts.delete(vers); }
  else if (sorte === 'retour' && ouverts.has(de)) { sorte = 'ferme'; geo = mesure(m, m); nomme(m, 'carte'); }
  vt?.skipTransition(); carteDe = ''; H.dataset.vt = sorte;
  const t0 = performance.now(), t = vt = D.startViewTransition(() => {
    // Téléphone trop lent pour préparer l'animation : après trois fois, on s'en passe
    if (performance.now() - t0 > 160) lents++; else lents = 0;
    dessine();
    if (sorte === 'ouvre') { const g = mesure(m, m); nomme(m, 'carte'); pose('a', geo); pose('b', g.m); H.style.setProperty('--dy', g.d); }
    if (sorte === 'ferme') {
      nomme(m, ''); const k = lien(de);
      if (k) { carteDe = de; nomme(k, 'carte'); pose('a', geo.m); pose('b', mesure(k, m).c); H.style.setProperty('--dy', geo.d); } else H.dataset.vt = 'retour';
    }
  });
  t.ready.catch(() => {});
  t.finished.catch(() => {}).then(() => { if (vt !== t) return; vt = null; nomme(m, ''); if (carteDe) nomme(lien(carteDe), ''); carteDe = ''; delete H.dataset.vt; });
}
