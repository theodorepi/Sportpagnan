// Installer l'appli : reconnaître le téléphone et le navigateur, puis montrer les étapes qui leur correspondent.
// Les libellés des menus changent d'une version à l'autre : chaque étape dit quoi faire si le bouton n'est pas là.

// ---------- Règles, sans accès à l'écran
// Page ouverte à l'intérieur d'une autre appli (Instagram, Messenger…) : l'installation y est impossible. Sur iPhone, ces fenêtres ne se disent pas « Safari »
const DEDANS = /FBAN|FBAV|FB_IAB|Instagram|Messenger|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp|Twitter|GSA\/|; wv\)/;
// seule : déjà installée. invite : le navigateur sait installer en un appui. Vide : rien à proposer ici (ordinateur sans bouton d'installation)
export function voie({ ua = '', ios, seule, demo, invite }) {
  if (seule || demo) return '';
  if (invite) return 'bouton';
  if (DEDANS.test(ua) || (ios && !/Safari\//.test(ua))) return 'dedans';
  if (ios) return /CriOS/.test(ua) ? 'ios-chrome' : /FxiOS|EdgiOS|OPiOS|OPT\/|DuckDuckGo/.test(ua) ? 'ios-autre' : +(ua.match(/Version\/(\d+)/)?.[1] || 0) >= 26 ? 'safari' : 'safari-avant';
  return !/Android/.test(ua) ? '' : /SamsungBrowser/.test(ua) ? 'samsung' : /Firefox/.test(ua) ? 'firefox' : 'chrome';
}
// [icône, geste, et si ça ne se passe pas comme prévu]
const ECRAN = ['addsq', 'Fais défiler la liste et choisis <b>Sur l’écran d’accueil</b>.', 'Pas dans la liste ? Touche « En voir plus », ou « Modifier les actions » tout en bas.'];
const AJOUTER = ['check', 'Touche <b>Ajouter</b>, en haut à droite.'];
export const ETAPES = {
  safari: [['dots', 'Touche le bouton <b>⋯</b> à côté de l’adresse du site, puis <b>Partager</b>.', 'Pas de ⋯ ? Touche directement Partager, le carré avec une flèche vers le haut.'], ECRAN, ['check', 'Laisse <b>Ouvrir comme app web</b> activé, puis touche <b>Ajouter</b>.']],
  'safari-avant': [['share', 'Touche <b>Partager</b>, le carré avec une flèche vers le haut.', 'En bas de l’écran sur iPhone, en haut sur iPad. S’il est caché, remonte un peu la page.'], ECRAN, AJOUTER],
  'ios-chrome': [['share', 'Touche <b>Partager</b>, à droite de l’adresse du site.'], ECRAN, AJOUTER],
  'ios-autre': [['share', 'Ouvre le menu de ton navigateur, puis touche <b>Partager</b>.', 'Si tu ne trouves pas, ouvre cette page dans Safari.'], ECRAN, AJOUTER],
  chrome: [['dotsv', 'Touche le menu <b>⋮</b>, en haut à droite.', 'Si tu y vois « Ouvrir dans Chrome », commence par là.'], ['dl', 'Choisis <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>.', 'Les mots changent un peu selon la version.'], ['check', 'Touche <b>Installer</b>.']],
  samsung: [['menu', 'Touche le menu <b>☰</b>, en bas à droite.', 'Une icône d’installation à côté de l’adresse ? Touche-la, c’est plus rapide.'], ['addsq', 'Choisis <b>Ajouter la page à</b>, puis <b>Écran d’accueil</b>.'], ['check', 'Confirme avec <b>Ajouter</b> ou <b>Installer</b>.']],
  firefox: [['dotsv', 'Touche le menu <b>⋮</b>, à côté de l’adresse.'], ['addsq', 'Choisis <b>Installer</b> ou <b>Ajouter à l’écran d’accueil</b>.'], ['check', 'Confirme avec <b>Ajouter</b>.']],
};

// ---------- Écrans. x : ce que l'appli prête (voir app.js)
export function installerUI(x) {
  const { S, btn, ic, ico, head } = x;
  const seule = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
  let posee = false; // installée à l'instant, depuis cet onglet
  const v = () => posee ? '' : voie({ ua: navigator.userAgent, ios: x.ios, seule: seule(), demo: x.demo, invite: x.invite() });
  // Ces navigateurs gardent leurs données à part de l'appli installée : tout l'iPhone, et les pages ouvertes dans une autre appli
  const apart = k => x.ios || k === 'dedans';
  const liste = l => `<ol class="ins">${l.map(([i, t, s]) => `<li>${ic(i)}<span>${t}${s ? `<small>${s}</small>` : ''}</span></li>`).join('')}</ol>`;
  const sheet = () => {
    const k = v(), h = head('Installer l’appli'); if (!k) return h + '<p>Sportpagnan est déjà installée, ou ce navigateur ne sait pas le faire. Ouvre cette page sur ton téléphone, dans Chrome ou Safari.</p>';
    if (k === 'bouton') return h + `<p>Elle se pose à côté de tes autres applis et s’ouvre sans réseau.</p><div class="bar">${btn('install', 'Installer', 'main')}</div>`;
    const nav = x.ios ? 'Safari' : 'Chrome', garde = apart(k) && x.rempli();
    const l = k === 'dedans' ? [['dots', `Touche le menu <b>${x.ios ? '⋯' : '⋮'}</b> de cette fenêtre, puis <b>Ouvrir dans ${nav}</b> ou <b>Ouvrir dans le navigateur</b>.`, `Pas dans le menu ? Copie le lien ci-dessous et colle-le dans ${nav}.`], ['dl', `Une fois dans ${nav}, touche de nouveau <b>Installer</b>.`]] : ETAPES[k];
    const fin = k === 'dedans' ? [] : [['home', 'Ouvre <b>Sportpagnan</b> depuis ton écran d’accueil.', garde ? 'Puis touche « J’ai déjà une sauvegarde » pour tout retrouver.' : x.ios ? 'C’est là que tu noteras tes séances.' : '']];
    return h + `${k === 'dedans' ? '<p>Tu es dans la fenêtre d’une autre appli, d’où l’installation ne marche pas.</p>' : '<p>Gratuit, sans compte ni magasin d’applications. Ça prend une minute.</p>'}${garde ? `<div class="insv"><p><b>D’abord, sauvegarde.</b> ${k === 'dedans' ? `${nav} ne verra pas` : 'L’appli installée démarre vide, sans'} ce que tu as noté ici. Rouvre ensuite cette page d’aide.</p>${btn('export', 'Sauvegarder', 'soft')}</div>` : ''}${liste([...l, ...fin])}${k === 'dedans' ? `<p class="sub" id="zn"></p><div class="bar">${btn('insCopie', `${ic('copy')}Copier le lien`, 'main')}</div>` : ''}`;
  };
  // Sur le tout premier écran et l'accueil encore vide. Sur iPhone, mieux vaut installer avant de commencer
  const carte = fermer => {
    const k = v(); if (!k || (fermer && S().set.insX)) return '';
    return `<section class="insc"><img src="icons/icon-192.png" width="48" height="48" alt=""><p><b>Installe l’appli</b><span>${apart(k) ? 'À faire en premier, en une minute.' : 'S’ouvre même sans réseau.'}</span></p>${btn('insGo', 'Installer', 'go')}${fermer ? ico('insX', 'x', 'Ne plus proposer ici') : ''}</section>`;
  };
  return { voie: v, apart: () => apart(v()), sheet, carte, fait: () => { posee = true; }, montre: () => !!document.querySelector('.insc'), acts: {
    insGo: () => x.invite() ? x.lancer() : x.open(sheet),
    insX: () => x.undoable('Tu pourras l’installer depuis les réglages.', () => { S().set.insX = 1; }),
    insCopie: async () => { try { await navigator.clipboard.writeText(location.href); x.toastIn('Lien copié.'); } catch { x.toastIn(`Le lien : ${location.href}`); } },
  } };
}
