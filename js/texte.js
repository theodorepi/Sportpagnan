// Texte agrandi dans les réglages du téléphone. Le navigateur grossit alors le texte sans le dire : on le mesure, et style.css (.gros, .tres, --tx) donne plus de place aux mots.
// Un zoom de page rend l'écran plus étroit au lieu de grossir le texte : même manque de place, mêmes règles. À taille normale, rien n'est posé.
let k = 1;
export const fois = () => k;
// largeur en pixels, g : grossissement du texte
export const crans = (largeur, g) => largeur / g < 240 ? ['gros', 'tres'] : largeur / g < (g > 1 ? 340 : 300) ? ['gros'] : [];
const mesure = () => {
  // Beaucoup de mots : Chrome ne grossit pas un texte trop court
  const p = document.createElement('p'), r = document.createRange(), c = document.createElement('canvas').getContext('2d'), mot = 'Entraînement';
  p.className = 'txm'; p.ariaHidden = 'true'; p.textContent = `${mot} `.repeat(80); document.body.append(p); r.setStart(p.firstChild, 0); r.setEnd(p.firstChild, mot.length);
  const w = r.getBoundingClientRect().width; p.remove(); c.font = '16px sans-serif'; const g = w / c.measureText(mot).width;
  return g > 1.04 && g < 6 ? Math.round(g * 100) / 100 : 1;
};
export function suivre() {
  const h = document.documentElement, pose = () => {
    k = mesure(); const l = crans(innerWidth, k); ['gros', 'tres'].forEach(x => h.classList.toggle(x, l.includes(x)));
    if (k > 1) h.style.setProperty('--tx', k); else h.style.removeProperty('--tx');
  };
  try { pose(); } catch {} let large = innerWidth;
  addEventListener('resize', () => { if (large !== innerWidth) { large = innerWidth; try { pose(); } catch {} } }); // pas à l'ouverture du clavier
  document.addEventListener('visibilitychange', () => { if (!document.hidden) try { pose(); } catch {} });
}
