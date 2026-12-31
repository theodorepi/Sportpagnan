// Profil et réglages : une page courte (#reglages), et une page par intention (#reglages-seance, -materiel, -donnees, -aide, -toi).
// x : ce que l'appli prête (voir reglagesUI dans app.js), pour garder ce module à part
import { addDays, dkey, nf } from './logic.js';

const pl = (n, w) => `${nf(n, 0)} ${n < 2 ? w : w + 's'}`;
// Où en est la sauvegarde, en clair. at : moment de la dernière (0 : jamais), total : activités notées, n : celles d'après la dernière, autre : séances, mesures ou plans créés sans rien avoir encore noté de fait, nuage : elle est sur Google Drive, ok : le navigateur garde bien les données.
// go : la sauvegarde mérite d'être faite maintenant
export function etatSave({ at = 0, total = 0, n = 0, autre = false, photos = 0, ok = true, nuage = false, now = Date.now() }) {
  if (!ok) return { t: 'Tes données ne sont pas gardées', s: 'Ce navigateur bloque l’enregistrement. Fais une sauvegarde avant de fermer l’appli.', go: true };
  if (!at) return total ? { t: 'Pas encore de sauvegarde', s: `${total > 1 ? `Tes ${pl(total, 'activité')} ne sont` : 'Ton activité n’est'} que sur ce téléphone.${photos ? ` ${photos > 1 ? 'Tes photos aussi' : 'Ta photo aussi'}.` : ''}`, go: true } : autre ? { t: 'Pas encore de sauvegarde', s: 'Ce que tu as préparé n’est que sur ce téléphone.', go: false } : { t: 'Rien à sauvegarder pour l’instant', s: 'Ce que tu noteras restera sur ce téléphone.', go: false };
  const d = dkey(at), k = dkey(now), j = Math.round((Date.UTC(...ymd(k)) - Date.UTC(...ymd(d))) / 864e5);
  const quand = j <= 0 ? 'aujourd’hui' : j === 1 ? 'hier' : j < 15 ? `il y a ${j} jours` : `le ${new Date(at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', ...(d.slice(0, 4) !== k.slice(0, 4) && { year: 'numeric' }) }).replace(/^1 /, '1er ')}`;
  return { t: `Sauvegardé ${quand}`, s: n ? `${pl(n, 'activité')} depuis.` : j > 0 ? 'Aucune activité depuis ce jour-là.' : nuage ? 'Sur ton Google Drive.' : 'Garde le fichier ailleurs que sur ce téléphone.', go: n >= 5 || (n > 0 && d < addDays(k, -30)) };
}
const ymd = k => { const [a, m, d] = k.split('-').map(Number); return [a, m - 1, d]; };

const TITRES = { toi: 'Toi', seance: 'Pendant la séance', materiel: 'Matériel et charges', donnees: 'Tes données', aide: 'Aide et version' };
const DISQUES = [25, 20, 15, 10, 5, 2.5, 2, 1.25, 1, .5];
export function reglagesUI(x) {
  const { S, btn, ic, esc, seg, chips, chip, top, sw } = x;
  const save = () => etatSave({ ...x.save(), ok: x.durable() });
  const fichier = '<input type="file" id="imp" class="vh" accept=".json,.txt,application/json,text/plain" data-c="import">', rest = (n = 'Restaurer') => `<label class="btn soft" for="imp">${n}</label>`;
  const demo = () => `<section class="rgc"><h2>Tu es dans la démo</h2><p class="sub">Tout est inventé. Tes vraies données sont à part, et rien de ce que tu fais ici ne les change.</p>${btn('demoFin', 'Quitter la démo', 'main')}</section>`;
  // Réglages des charges : ici, et pendant la séance en touchant la barre dessinée
  const pas = () => `<div class="fld">Les charges changent par pas de${seg('stepkg', String(S().set.step), [['1', '1 kg'], ['1.25', '1,25 kg'], ['2.5', '2,5 kg'], ['5', '5 kg']])}</div>`;
  const disques = () => `<div class="fld">Disques disponibles (kg)<div class="wrap">${DISQUES.map(p => `<button data-a="plate" data-v="${p}" aria-pressed="${S().set.plates.includes(p)}">${nf(p, 2)}</button>`).join('')}</div></div>`;

  // Première page
  const front = () => {
    const s = S(), t = s.set, { n, min, since } = x.stats(), e = save(), sp = [{ id: 'muscu', name: 'Muscu' }, ...x.sports().filter(p => p.id !== 'muscu')];
    const sons = [t.sound && 'sons', t.vib && 'vibrations', t.voice && 'voix'].filter(Boolean), l = sons.join(', ');
    const doors = [
      ['seance', 'vol', 'Pendant la séance', l ? l[0].toUpperCase() + l.slice(1) : 'Tout est coupé'],
      ['materiel', 'poids', 'Matériel et charges', `${t.bar ? `Barre de ${nf(t.bar, 2)} kg` : 'Sans barre'}${t.equip ? ', matériel choisi' : ''}`],
      ['donnees', 'dl', 'Tes données', x.DEMO ? 'Import de sorties' : 'Copies, restauration, import'],
      ['aide', 'info', 'Aide et version', 'Mode d’emploi, démo, mises à jour'],
    ];
    return top('Profil et réglages', '', 'hist') +
      `<button class="rgi" data-a="go" data-to="reglages-toi"><i class="ava">${x.ava()}</i><span><b>${t.me ? esc(t.me) : 'Ton profil'}</b><span>${n ? `${pl(n, 'activité')} et ${min < 600 ? x.dur(min) : `${nf(min / 60, 0)}\u00a0h`} depuis ${since}` : 'Prénom, cardio, gênes'}</span></span>${ic('right')}</button>${s.gene.length ? x.gene() : ''}
      <section class="rgs"><div class="ph2"><h2>Tes sports</h2><button class="lk" data-a="spEdit">Modifier</button></div><button data-a="spEdit" aria-label="Modifier mes sports : ${esc(sp.map(p => p.name).join(', '))}">${sp.slice(0, sp.length > 9 ? 8 : 9).map(p => `<span>${chip(p.id)}${esc(p.name)}</span>`).join('')}${sp.length > 9 ? `<span class="plus"><i>+ ${sp.length - 8}</i>autres sports</span>` : ''}</button></section>
      ${n ? '' : install()}${x.DEMO ? '' : `<section class="rgc rgsv"><div><h2>${e.t}</h2><p class="sub">${e.s}</p></div>${n || x.save().autre || !x.durable() ? btn('export', 'Sauvegarder', e.go ? 'main' : 'soft') : rest('Restaurer une sauvegarde') + fichier}</section>`}
      ${n ? install() : ''}<ul class="doors rgd">${doors.map(([k, i, n, v]) => `<li><button class="door" data-a="go" data-to="reglages-${k}">${ic(i)}<b>${n}</b><span>${v}</span></button></li>`).join('')}</ul>`;
  };
  const install = () => x.canInstall() ? `<section class="rgc"><h2>Installe l’appli</h2><p class="sub">Elle s’ouvre alors depuis l’écran d’accueil, même sans réseau.</p>${btn('install', 'Installer', 'main')}</section>`
    : x.iosTab() ? `<section class="rgc"><h2>Installe l’appli</h2><p class="sub">${x.stats().n ? 'Fais d’abord une sauvegarde : l’appli installée démarre vide, et tu la restaures dedans.' : 'Fais-le avant de noter tes séances : l’appli installée démarre vide.'}</p><a class="btn soft" href="aide.html#installer">Voir comment faire</a></section>` : '';

  const PAGES = {
    toi: () => `<section><label class="fld">Ton prénom<input id="sme" data-i="sme" value="${esc(S().set.me)}" autocomplete="given-name"></label><label class="fld">Ta fréquence cardiaque maximale<input id="fcm" inputmode="numeric" data-i="fcm" value="${S().set.fcm || ''}" placeholder="${x.fcTop() ? `${x.fcTop()}, relevée dans tes sorties` : 'Par exemple 190'}" autocomplete="off"></label><p class="sub">Elle sert à calculer tes zones. Laisse vide si tu ne la connais pas.</p></section>
      ${S().gene.length ? x.gene() : `<section><h2>Gêne ou douleur</h2><p class="sub">Signale-la : l’appli évite ce qui force dessus.</p>${x.gene()}</section>`}`,
    seance: () => `<section>${sw('Sons du repos et des circuits', 'sound')}${sw('Vibrations du repos et des circuits', 'vib')}${sw('Voix pendant la séance', 'voice', 'voiceS')}${x.volume()}${sw('Demander la marge après chaque série', 'rir')}${sw('Me rappeler de boire toutes les 20 minutes environ', 'eauR')}<button class="lk" data-a="go" data-to="eau">Mon objectif d’eau par jour</button></section>
      <section><h2>Écran verrouillé</h2><div class="fld">Continuer la séance${seg('bgM', S().set.bg, x.MODES)}</div><p class="sub">${x.bgTxt()}</p>${S().set.bg === 'off' ? '' : btn('bgT', 'Tester sur ce téléphone', 'soft')}</section>`,
    materiel: () => `<section><h2>Ton matériel</h2><p class="sub">${S().set.equip ? 'Seuls les exercices faisables avec ton matériel sont proposés.' : 'Tous les exercices sont proposés.'}</p>${btn('gear', 'Choisir mon matériel', 'soft')}</section>
      <section><h2>Barre et disques</h2><div class="fld">Poids de ta barre${chips('setBar', String(S().set.bar), x.BARS)}</div>${disques()}${pas()}<p class="sub">Pendant une séance, touche la barre dessinée pour les changer.</p></section>`,
    donnees: () => {
      const e = save(), ph = x.save().photos, imp = `<section><h2>Un historique ailleurs ?</h2><p class="sub">Strava, Garmin ou une autre montre.</p>${btn('sorImp', 'Importer des sorties', 'soft')}</section>`;
      if (x.DEMO) return demo() + imp;
      return `<section><h2>${e.t}</h2><p class="sub">${e.s}${ph ? ` ${ph > 1 ? `Tes ${nf(ph, 0)} photos de séances vont` : 'Ta photo de séance va'} dans la sauvegarde.` : ''}${x.suivi()}</p><div class="two">${btn('export', 'Sauvegarder', x.stats().n ? 'main' : 'soft')}${rest()}</div>${fichier}${x.drive()}${x.agenda()}</section>
      <section><h2>Copies sur ce téléphone</h2><p class="sub">Faites toutes seules, chaque jour où tu t’en sers.</p>${btn('copies', 'Voir les copies', 'soft')}</section>${imp}${x.oldDemo() ? `<section>${btn('demoOff', 'Effacer les données d’exemple', 'soft')}</section>` : ''}`;
    },
    aide: () => `<section><div class="two"><a class="btn soft" href="aide.html">Mode d’emploi</a>${btn('appSh', 'Partager l’appli', 'soft')}</div>${x.cloche()}</section>
      ${x.DEMO ? demo() : `<section><h2>Mode démo</h2><p class="sub">Parcours l’appli remplie d’un an de sport inventé. Tes données restent à part, et tu les retrouves en quittant.</p>${btn('demo', 'Voir la démo', 'soft')}</section>`}
      <section><h2>Version</h2><p class="sub">${x.version()}</p>${btn('majFind', 'Chercher une mise à jour', 'soft')}</section><p class="sub"><a href="legal.html">Mentions légales et confidentialité</a></p>`,
  };
  return { view: id => Object.hasOwn(PAGES, id || '') ? top(TITRES[id], '', 'hist~reglages') + PAGES[id]() : front(), pas, disques };
}
