// Écrans d'un lien reçu (#ajout-…, #defi-…), sa place sur l'accueil, et la proposition de garder l'appli sur le téléphone. Règles et textes dans recu.js.
// x : ce que l'appli prête (voir recuUI dans app.js)
import * as RC from './recu.js'; import { teteUI } from './tete.js';

export function recuUI(x) {
  const { S, save, btn, ico, ic, esc, chip, solId, tpl, seq, PG, today } = x;
  let recu = null, vient = '', lie = ''; // lien affiché, défi tout juste relevé, écran où l'installation est proposée
  const la = r => r.k === 'p' ? !!PG(r.id) : r.k === 's' ? !!seq(r.id) : !!tpl(r.id);
  const fait = r => r.k === 'p' ? S().prog.some(o => o.p === r.id) : r.k === 's' ? S().events.some(e => e.wo === r.id) || S().run?.wo === r.id : S().logs.some(l => l.tpl === r.id) || S().live?.tpl === r.id || S().plan.some(p => p.tpl === r.id);
  const liste = () => RC.attend(S().rc, Date.now(), la, fait);

  // ---------- Page de réception
  const tete = teteUI(x);
  const chiffres = l => `<section class="figs f3">${l.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</section>`;
  // o : { r : contenu vérifié, code, sol, titre, fig, corps }
  const page = o => {
    const h = RC.empreinte(o.code), had = RC.deja(S().rc, h, la), pg = o.r.k === 'p'; recu = { r: o.r, h, had };
    return tete(o.sol, had ? pg ? 'Déjà dans tes programmes' : 'Déjà dans tes séances' : pg ? `On t’envoie un programme${o.sport ? ` · ${esc(o.sport)}` : ''}` : 'On t’envoie une séance', esc(o.titre)) + chiffres(o.fig) + o.corps + x.iosNote() + `<div class="bar">${had ? btn('rcVoir', 'Voir', 'soft') : btn('rcGarde', 'Garder', 'soft')}` + (had && pg && fait(had) ? '' : btn('rcGo', pg ? 'Commencer' : `${ic('play')}Commencer`, 'go')) + '</div>';
  };
  // Accepter vaut premier lancement : les sports du lien s'ajoutent aux siens, sans questionnaire
  const sports = ids => { const s = S(); s.sports ||= []; RC.sportsDe(ids).forEach(id => { if (!s.sports.includes(id)) s.sports.push(id); }); };
  const prend = () => {
    if (recu.had) { sports([]); return recu.had; }
    const { r } = recu, [k, id, ids] = x.ajoute(r), o = { k, id, h: recu.h, t: Date.now() }; sports(ids); S().rc = RC.garde(S().rc, o); recu.had = o; save(); return o;
  };
  const lance = o => o.k === 'p' ? x.act('pgNew', { id: o.id }) : x.act(o.k === 's' ? 'runGo' : 'start', { id: o.id });

  // ---------- Accueil
  const boite = (id, k, n, sub, l, b) => `<section class="now1 rcb"><p class="kk">${id ? chip(id, 'xs') : ic('flag')}${k}</p><div class="nw"><div><h2 class="${n.length > 18 ? 'xl' : 'lg'}">${esc(n)}</h2><p>${sub}</p></div></div>${l.length ? `<ul class="xo">${l.slice(0, 3).map(([a, c]) => `<li><span>${esc(a)}</span><span>${esc(c)}</span></li>`).join('')}</ul>${l.length > 3 ? `<p class="mr">${l.length > 4 ? `et ${l.length - 3} autres` : 'et un autre'}</p>` : ''}` : ''}<div class="ha">${b}</div></section>`;
  const carteR = r => { const c = x.contenu(r), to = `data-to="${r.k === 'p' ? 'programme' : r.k === 's' ? 'sport' : 'seance'}-${r.id}"`; return boite(c.sp, r.k === 'p' ? 'Programme reçu' : 'Séance reçue', c.n, c.sub, c.l, btn('rcRe', r.k === 'p' ? 'Commencer' : `${ic('play')}Commencer`, 'go', `data-k="${r.k}" data-id="${r.id}"`) + btn('go', 'Voir', 'ghost', to)); };
  // Un défi en cours : l'appui utile maintenant, puis l'envoi quand il y a un résultat
  const seance = d => { const w = d.wo, o = w && (w.k === 's' ? seq(w.id) : tpl(w.id)); return o && (w.k === 's' ? o.b.some(b => b.st.length) : o.items.length) ? o : null; };
  const lanceur = (d, cls, t = 'Commencer la séance') => { const o = seance(d); return o ? btn(d.wo.k === 's' ? 'runGo' : 'start', `${ic('play')}${t}`, cls, `data-id="${o.id}"`) : ''; };
  const carteD = d => {
    const at = `data-id="${d.id}"`, k = today(), mien = d.r.find(y => y.p === S().set.pid)?.v, tenu = d.m === 'days' && (d.dj || []).includes(k);
    const b = d.f > k ? '' : tenu || (d.m !== 'days' && mien) ? btn('dfSend', `${ic('share')}Envoyer`, 'go', at) : d.m === 'days' ? btn('dfDay', 'Tenu aujourd’hui ?', 'go', `${at} data-k="${k}"`) : lanceur(d, 'go', 'Commencer') || (d.m === 'done' ? btn('dfDone', `${ic('check')}Je l’ai fait`, 'go', at) : d.m === 'free' ? btn('go', 'Noter', 'go', `data-to="defi-${d.id}"`) : btn('add', 'Noter une activité', 'go'));
    return boite(d.sp, d.r.length > 1 ? `Défi avec ${esc(d.r.filter(y => y.p !== S().set.pid).map(y => y.n).slice(0, 2).join(' et '))}` : 'Ton défi', x.nomDefi(d), `${x.regle(d)}<br>${mien ? `${x.valeur(d, mien)}, ${x.reste(d).replace(/^./, c => c.toLowerCase())}` : x.reste(d)}`, [], b + btn('go', 'Voir', 'ghost', `data-to="defi-${d.id}"`));
  };
  const rangs = l => l.length ? `<section class="pan also"><h2 class="vh">Aussi reçu</h2><ul>${l.map(r => { const c = x.contenu(r), a = `data-a="go" data-to="${r.k === 'p' ? 'programme' : r.k === 's' ? 'sport' : 'seance'}-${r.id}"`; return `<li class="ag"><button ${a}>${chip(c.sp)}<span><b>${esc(c.n)}</b><span>${r.k === 'p' ? 'Programme reçu' : 'Séance reçue'}, ${c.court}</span></span></button>${r.k === 'p' ? '' : `<button class="icb playb" data-a="rcRe" data-k="${r.k}" data-id="${r.id}" aria-label="Commencer ${esc(c.n)}">${ic('play')}</button>`}</li>`; }).join('')}</ul></section>` : '';
  // Rien de fait ni de prévu : ce qu'on a reçu passe avant « Ta première séance ». Vide si rien n'attend
  const premier = () => {
    const l = liste(), ds = S().defis.filter(d => !x.fini(d)).reverse(); if (!l.length && !ds.length) return '';
    ds.forEach(x.maj); const reste = l.length ? ds : ds.slice(1);
    return (l.length ? carteR(l[0]) : carteD(ds[0])) + rangs(l.slice(1, 3)) + (reste.length ? `<section class="pan"><h2>Défis</h2><ul class="wl">${reste.slice(0, 3).map(x.rangDefi).join('')}</ul></section>` : '') + x.majBar() +
      `<div class="rcl"><button class="lk" data-a="add">Faire autre chose</button>${S().sports.length ? '' : '<button class="lk" data-a="spEdit">Choisir mes sports</button>'}</div>`;
  };
  // Journée libre d'une appli déjà remplie
  const carte = () => { const l = liste(); return l.length ? carteR(l[0]) + '<button class="lk" data-a="ppOpen">Propose-moi autre chose</button>' : ''; };

  // ---------- Garder l'appli sur le téléphone
  const seule = matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;
  const etapes = `<ol class="how"><li>Touche <b>Sauvegarder</b> et garde le fichier.</li><li>Dans Safari, touche <b>Partager</b>, puis <b>Sur l’écran d’accueil</b>.</li><li>Ouvre l’appli posée là, puis <b>J’ai déjà une sauvegarde</b>.</li></ol>`;
  const garder = ref => {
    const c = { ins: S().set.ins && lie !== ref, seule, demo: x.demo, ios: x.ios, invite: x.invite() }, q = RC.peut(c); if (!q) return '';
    if (lie !== ref) { lie = ref; S().set.ins = 1; save(); }
    return `<section class="pan gdr"><h2>Garde l’appli sous la main</h2>${q === 'bouton' ? '<p>Elle se pose à côté de tes autres applis et s’ouvre sans réseau. Ce que tu as noté y est déjà.</p>' : `<p>Sur iPhone, l’appli installée démarre vide. Pour y retrouver ce que tu as ici :</p>${etapes}`}<div class="ha">${btn('insNon', 'Non merci', 'ghost')}${q === 'bouton' ? btn('install', 'Installer', 'go') : btn('export', 'Sauvegarder', 'go')}</div></section>`;
  };
  addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'dme' && e.target.closest('main')) x.act('dfYes', {}); });
  addEventListener('hashchange', () => { if (lie && !location.hash.endsWith(lie)) lie = ''; if (vient && !location.hash.endsWith(vient)) vient = ''; });

  return { page, tete, sports, premier, carte, rangs: () => rangs(liste().slice(0, 1)), seance, lanceur, garder, iphone: () => x.ios && !seule ? `<section><h2>Sur l’écran d’accueil</h2><p class="sub">L’appli installée démarre vide. Pour y retrouver tes données :</p>${etapes}</section>` : '',
    releve: id => { vient = id; }, attend: () => !!vient && !document.activeElement?.matches?.('input,textarea'), vient: id => vient === id ? garder(id) : '',
    acts: {
      rcGarde: () => { const o = prend(); x.accueil(); x.toast(o.k === 'p' ? 'Programme gardé dans Activité.' : 'Séance gardée dans Activité.'); }, rcVoir: () => { const o = prend(); location.replace(`#${o.k === 'p' ? 'programme' : o.k === 's' ? 'sport' : 'seance'}-${o.id}`); },
      rcGo: () => { const o = prend(); x.accueil(); lance(o); }, rcRe: d => lance(d),
      insNon: () => { lie = ''; x.render(); },
    } };
}
