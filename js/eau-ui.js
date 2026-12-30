// Écrans de l'hydratation : la case de l'accueil, la page #eau, les réglages et le rappel pendant la séance. Règles dans eau.js. x : ce que l'appli prête
import * as E from './eau.js';
import { addDays, nf, num } from './logic.js';

const NOM = { b: 'Objectif par jour', v: 'Ton verre', g: 'Ta gourde' };
export function eauUI(x) {
  const { S, btn, ico, ic, head, top, fdate, today, open, close, redraw, save, render, undoable, toastIn, cap } = x;
  let D = null, ml = 0, sel = ''; // réglages en cours, quantité libre en cours, jour affiché s'il n'est pas aujourd'hui
  const cfg = () => S().set.eau, jour = () => sel || today(), $ = s => document.querySelector(s);
  const pct = (v, b) => Math.min(100, Math.round(v / b * 100)), reste = (v, b) => v >= b ? 'Objectif atteint' : `Encore ${E.vol(b - v)}`;
  const boutons = () => `<div class="eab">${[['v', 'Verre'], ['g', 'Gourde']].map(([k, n]) => `<button data-a="eauPlus" data-v="${cfg()[k]}" aria-label="Ajouter ${k === 'v' ? 'un verre' : 'une gourde'} de ${E.vol(cfg()[k])}">${ic('plus')}<span><b>${n}</b><span>${E.vol(cfg()[k])}</span></span></button>`).join('')}</div>`;

  // Accueil : où en est la journée, et un appui par verre ou par gourde. Avant tout réglage, un simple lien
  const accueil = () => {
    if (!E.suivi(S())) return cfg()?.no ? '' : `<button class="lk eal" data-a="eauReg">${ic('eau')}Suivre l’eau que tu bois</button>`;
    const v = E.somme(E.du(S(), today())), b = cfg().b;
    return `<section class="eac"><button data-a="go" data-to="eau"><h2 class="vh">Eau</h2>${ic('eau')}<b>${nf(v / 1000, 2)}<small> / ${E.vol(b)}</small></b><span>${reste(v, b)}</span><i class="eaj"><u style="width:${pct(v, b)}%"></u></i></button>${boutons()}</section>`;
  };

  // La page
  const gourde = p => `<svg class="eag" viewBox="0 0 80 150" aria-hidden="true"><defs><clipPath id="eag"><path d="M30 24h20v8c0 6 16 9 16 24v76a12 12 0 0 1-12 12H26a12 12 0 0 1-12-12V56c0-15 16-18 16-24z"/></clipPath></defs><rect x="27" y="6" width="26" height="14" rx="4"/><g clip-path="url(#eag)"><rect width="80" height="150"/><rect class="n" y="${144 - 1.2 * p}" width="80" height="150"/></g></svg>`;
  const page = () => {
    if (!E.suivi(S())) return top('Hydratation', '', 'aujourdhui') + `<section class="pan"><p>Fixe ton objectif du jour et la taille de ton verre et de ta gourde. Ensuite, un appui suffit à chaque fois que tu bois.</p>${btn('eauReg', 'Choisir mon objectif', 'main')}</section>${savoir()}`;
    const k = jour(), auj = k === today(), o = E.du(S(), k), v = E.somme(o), b = E.but(S(), k, today()), w = E.semaine(S(), today()), mx = Math.max(...w.map(z => Math.max(z.v, z.b))), ok = w.filter(z => z.ok).length;
    return top('Hydratation', ico('eauReg', 'gear', 'Objectif et volumes'), 'aujourdhui') +
      `<section class="eap">${gourde(pct(v, b))}<div><p>${auj ? 'Aujourd’hui' : cap(fdate(k))}</p><b>${E.vol(v)}</b><p>sur ${E.vol(b)}</p><p class="${v >= b ? 'ok' : ''}">${reste(v, b)}</p></div></section>${boutons()}<div class="lks"><button class="lk" data-a="eauLibre">Autre quantité</button>${auj ? '' : '<button class="lk" data-a="eauJour">Revenir à aujourd’hui</button>'}</div>
      ${o ? `<section class="pan"><h2>${auj ? 'Bu aujourd’hui' : 'Bu ce jour-là'}</h2><div class="wrap eax">${o.l.map((n, i) => `<button data-a="eauOte" data-n="${i}" aria-label="Retirer ${E.vol(n)}">${E.vol(n)}${ic('x')}</button>`).join('')}</div></section>` : ''}
      <section class="pan"><h2>7 derniers jours</h2><p class="sub">${ok ? `Objectif atteint ${ok} jour${ok > 1 ? 's' : ''} sur 7.` : 'Touche un jour pour compléter un oubli.'}</p><div class="eas">${w.map(z => `<button data-a="eauJour" data-k="${z.d}" aria-pressed="${z.d === k}" aria-label="${cap(fdate(z.d))}, ${E.vol(z.v)}"><i><u class="${z.ok ? 'ok' : ''}" style="height:${z.v / mx * 100}%"></u></i><span>${fdate(z.d, { weekday: 'narrow' })}</span></button>`).join('')}</div></section>
      <section class="pan"><h2>Pendant une séance</h2>${x.sw('Me rappeler de boire toutes les 20 minutes environ', 'eauR')}<p class="sub">Le rappel attend la fin d’un exercice, d’un tour ou d’un effort. S’il n’y en a pas, il arrive au bout de 30 minutes au plus tard. Il ne marche que pour une séance lancée dans l’appli.</p></section>${savoir()}`;
  };
  const savoir = () => `<details class="mtr"><summary>Combien boire</summary><p>L’Anses conseille au moins 1,5 à 2 litres d’eau par jour à un adulte. La chaleur et le sport augmentent les besoins, et ils changent beaucoup d’une personne à l’autre.</p><p>Pendant l’effort, bois selon ta soif, sans te forcer : boire beaucoup trop peut être dangereux. En cas de maladie du cœur ou des reins, ou de grossesse, demande à ton médecin quelle quantité te convient.</p><p class="sub">Le rythme de 20 minutes est un choix de l’appli.</p><p class="sub">Sources</p><ul>${E.SOURCES.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></details>`;

  // Réglages : un choix rapide, ou la valeur exacte. L'objectif s'écrit en litres, le reste en centilitres
  const div = k => k === 'b' ? 1000 : 10, ecrit = (k, v) => v ? String(Math.round(v / div(k) * 100) / 100).replace('.', ',') : '';
  const champ = k => `<div class="fld"><span id="eaul${k}">${NOM[k]}</span><div class="eaf"><div class="qs">${E.CHOIX[k].map(v => `<button data-a="eauCh" data-k="${k}" data-v="${v}" aria-pressed="${D[k] === v}">${nf(v / div(k), 2)}</button>`).join('')}</div><label><input id="eau${k}" data-i="eauV" data-k="${k}" inputmode="decimal" value="${ecrit(k, D[k])}" aria-labelledby="eaul${k}" autocomplete="off"><span>${k === 'b' ? 'L' : 'cl'}</span></label></div></div>`;
  const reglages = () => head('Ton eau') + ['b', 'v', 'g'].map(champ).join('') + `<p class="sub" id="zn">Repère pour un adulte : au moins 1,5 à 2 L par jour, plus quand il fait chaud ou que tu fais du sport.</p><div class="bar">${E.suivi(S()) ? btn('eauStop', 'Ne plus suivre', 'soft') : btn('eauStop', 'Pas pour moi', 'soft')}${btn('eauOk', 'Enregistrer', 'main')}</div>`;
  const libre = () => head('Quelle quantité ?') + `<div class="qs">${[100, 330, 500, 1500].map(v => `<button data-a="eauPlus" data-v="${v}">${E.vol(v)}</button>`).join('')}</div><label class="fld">En centilitres<input id="eauL" data-i="eauL" inputmode="decimal" placeholder="40" autocomplete="off"></label><p class="sub" id="zn"></p><div class="bar">${btn('eauLibOk', 'Ajouter', 'main')}</div>`;

  // Pendant la séance : une ligne en haut, qui part quand on répond ou quand l'effort reprend
  const bande = v => !E.montre(v) ? '' : `<section class="ear" id="ear" role="status">${ic('eau')}<b>Pense à boire</b>${E.suivi(S()) ? ['v', 'g'].map(k => `<button data-a="eauBu" data-v="${cfg()[k]}" aria-label="${k === 'v' ? 'Un verre' : 'Une gourde'} de ${E.vol(cfg()[k])}">${E.vol(cfg()[k])}</button>`).join('') + ico('eauBu', 'x', 'Fermer le rappel') : '<button data-a="eauBu">C’est fait</button>'}</section>`;
  const enCours = () => S().live || S().run;
  const plus = (n, d) => { const f = () => E.boire(S(), d, n), o = E.but(S(), d, today()), avant = E.somme(E.du(S(), d)); undoable(avant < o && avant + n >= o ? 'Objectif d’eau atteint.' : `${E.vol(n)} d’eau en plus.`, f); };
  const fini = () => { if (sheetOuverte()) close(); }, sheetOuverte = () => $('#sheet')?.open;
  return {
    page, accueil, bande,
    // Ligne de Progrès
    ligne: () => { if (!E.suivi(S())) return 'Ton objectif d’eau du jour'; const n = E.semaine(S(), today()).filter(z => z.ok).length; return `Objectif atteint ${n} jour${n > 1 ? 's' : ''} sur 7`; },
    actif: () => S().set.eauR,
    // Le rappel s'efface tout seul au bout de quelques minutes
    tic: () => { const v = enCours(); if (v?.eauA && !E.montre(v)) { E.cache(v); $('#ear')?.remove(); save(); } },
    quitte: () => { sel = ''; },
    acts: {
      eauReg: () => { D = E.suivi(S()) ? { ...cfg() } : { ...E.BUT }; open(reglages); }, eauCh: d => { D[d.k] = +d.v; redraw(); },
      eauOk: () => { const k = Object.keys(NOM).find(k => !(D[k] >= E.BORNES[k][0] && D[k] <= E.BORNES[k][1])); if (k) return toastIn(`${NOM[k]} : entre ${E.vol(E.BORNES[k][0])} et ${E.vol(E.BORNES[k][1])}.`); E.regle(S(), { b: D.b, v: D.v, g: D.g }, today()); save(); close(); },
      eauStop: () => { close(); if (!E.suivi(S())) { S().set.eau = { no: 1 }; save(); return render(); } undoable('Suivi de l’eau arrêté. Ce que tu as noté est gardé.', () => { S().set.eau = { no: 1 }; }); },
      eauPlus: d => { const k = x.route() === 'eau' ? jour() : today(); fini(); plus(+d.v, k); },
      eauLibre: () => { ml = 0; open(libre); }, eauLibOk: () => { if (!(ml >= 10 && ml <= 3000)) return toastIn('Entre 1 et 300 cl.'); const k = jour(); fini(); plus(ml, k); },
      eauOte: d => undoable('Retiré.', () => E.retire(S(), jour(), +d.n)), eauJour: d => { sel = !d.k || d.k === today() ? '' : d.k; render(); },
      eauBu: d => { const v = enCours(); if (v) { E.cache(v); if (d.v) v.eau = Date.now(); } if (d.v) plus(+d.v, today()); else { save(); render(); } },
    },
    I: { eauV: (el, d) => { D[d.k] = Math.round(num(el.value) * div(d.k)); el.closest('.eaf').querySelectorAll('.qs button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === D[d.k])); }, eauL: el => { ml = Math.round(num(el.value) * 10); } },
  };
}
