// Écrans de la séance à deux : ajouter quelqu'un, passer la main, lui envoyer ses séries, recevoir les siennes. Les règles sont dans a-deux.js.
import * as DX from './a-deux.js';
import { dur, fmtSets } from './logic.js';
import { packFait } from './partage.js';

export function deuxUI(x) {
  const { S, head, btn, ico, ic, esc, pl, nf, exo, open, close, redraw, toast, toastIn, undoable, save, render, uid } = x;
  const de = n => /^[aeiouyàâéèêëîïôûœæ]/i.test(n) ? 'd’' : 'de ';
  let N = null, R = null; // N : prénoms en cours de saisie. R : séance reçue
  const amis = () => [...(S().duos || [])].sort((a, b) => b.t - a.t), faites = d => d.items.reduce((n, i) => n + i.sets.filter(s => !s.k).length, 0);
  const jour = t => x.fdate(x.dkey(t), { day: 'numeric', month: 'long' });
  const sheet = () => { const l = amis();
    return head('Séance à deux') + `<p class="sub">Un seul téléphone, chacun ses charges. À chaque série validée, l’écran passe à l’autre.</p>` +
      (l.length ? `<ul class="rows adl">${l.map(a => `<li><button data-a="adGo" data-id="${a.id}"><b>${esc(a.n)}</b><span>${a.it.length ? `Dernière fois le ${jour(a.t)}` : 'Pas encore de séance'}</span></button>${ico('adDel', 'trash', `Oublier ${esc(a.n)}`, `data-id="${a.id}"`)}</li>`).join('')}</ul>` : '') +
      `<label class="fld">${l.length ? 'Quelqu’un d’autre' : 'Prénom de ton partenaire'}<input id="adn" data-i="adn" data-f="n" maxlength="20" value="${esc(N.n)}" autocomplete="off" enterkeyhint="go"></label>${S().set.me ? '' : `<label class="fld">Et toi ?<input id="adm" data-i="adn" data-f="me" maxlength="20" value="${esc(N.me)}" autocomplete="given-name" placeholder="Ton prénom"></label>`}
      <p class="sub" id="zn"></p><div class="bar">${btn('adGo', 'Commencer à deux', 'main')}</div>`; };
  const tourne = bo => x.tourne(S().live, bo);
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && ['adn', 'adm'].includes(e.target.id)) { e.preventDefault(); acts.adGo({}); } });
  const acts = {
    adNew: () => { N = { n: '', me: '' }; open(sheet); if (!amis().length) document.getElementById('adn')?.focus(); },
    adGo: d => {
      const v = S().live, a = d.id && amis().find(y => y.id === d.id), n = a ? a.n : N.n.trim(); if (!v || v.circ || !v.items.length) return close();
      if (!n) { toastIn('Indique son prénom.'); return document.getElementById('adn').focus(); }
      if (!S().set.me?.trim() && !N.me.trim()) { toastIn('Indique aussi ton prénom : l’écran dit à qui c’est.'); return document.getElementById('adm').focus(); }
      if (N.me.trim()) S().set.me = N.me.trim();
      DX.ajoute(v, a ? a.id : uid(), n); close(); tourne();
    },
    adDel: d => { const a = amis().find(y => y.id === d.id); if (!a) return; close(); undoable(`${esc(a.n)} et ses charges sont oubliés.`, () => { S().duos = S().duos.filter(y => y.id !== a.id); }); },
    adTour: d => { const v = S().live; if (!DX.on(v) || v.duo.w === +d.v) return; DX.voir(v, +d.v); tourne(); },
    adStop: () => { const v = S().live, n = v.duo.n; DX.arrete(v); save(); close(); render(); toast(`Tu continues sans ${esc(n)}.`); },
    adDon: () => { const v = S().live, n = DX.dit(v, 1 - v.duo.w); undoable(`Série donnée à ${esc(n)}.`, () => DX.donne(S().live)); },
    adSend: async d => {
      const a = S().duos.find(y => y.id === d.id); if (!a?.der) return; const l = a.der, t = `${l.name}, ${x.fdate(x.dkey(l.t))}, avec ${DX.moiN() === 'Moi' ? 'moi' : DX.moiN()}\n${DX.texte(l, exo)}\n\nPour l’ajouter à ton Sportpagnan :`, u = `${x.home()}#ajout-${await packFait(l, exo)}`;
      x.sendLink('Ta séance', t, u, `${t} ${u}`, 'Séries et lien copiés. Colle-les dans un message.');
    },
    adPrend: () => { if (!R || S().logs.some(l => l.id === R.l.id)) return; const m = x.custom(R.x), l = { ...R.l, items: R.l.items.map(i => ({ ...i, ex: m[i.ex] || i.ex })) }; S().logs.push(l); x.pret(); save(); location.replace('#bilan-' + l.id); toast('Ajoutée à ton journal.'); },
  };
  return {
    acts, tourne,
    pour: v => DX.dit(v),
    // Proposé tant que rien n'est commencé ; ensuite, dans les actions de l'exercice
    entree: v => DX.on(v) || DX.lance(v) ? '' : `<button class="lk gxe" data-a="adNew">${ic('duo')}À deux</button>`,
    menu: v => DX.on(v) ? btn('adStop', `Continuer sans ${esc(v.duo.n)}`, 'soft') : DX.lance(v) ? btn('adNew', 'Continuer à deux', 'soft') : '' /* le bouton est encore en haut de l’écran */,
    ecart: (id, w, b) => { const n = DX.ecart(S().live, id, w, b, x.plates()); return n ? `<span class="ade">${nf(Math.abs(n), 2)} kg de ${n > 0 ? 'plus' : 'moins'} par côté</span>` : ''; },
    // Pendant une correction
    donne: (v, s) => DX.on(v) && s?.re && !s.k ? btn('adDon', `C’était ${esc(DX.dit(v, 1 - v.duo.w))}`, 'soft') : '',
    reste: (v, ok) => { const n = DX.siens(v).filter(s => s.ok).length; return !n ? '' : ok ? ` ${esc(v.duo.n)} : ${pl(n, 'série validée', 'séries validées')}, à part.` : ` Il en faut au moins une à toi pour enregistrer, celles ${de(v.duo.n)}${esc(v.duo.n)} ne comptent pas dans ton journal.`; },
    carte: l => DX.avec(l.id).map(a => { const kg = DX.poids(a.der, exo); return `<section class="adc"><h2>Les séries ${de(a.n)}${esc(a.n)}</h2><p class="sub">${pl(faites(a.der), 'série')}${kg ? `, ${nf(kg, 0)} kg soulevés` : ''}. À part de ton journal.</p>${btn('adSend', `${ic('share')}Lui envoyer`, 'soft', `data-id="${a.id}"`)}</section>`; }).join(''),
    recue: r => { R = r; const l = r.l, e = id => r.x[id] || exo(id), d = S().logs.some(y => y.id === l.id) || DX.avec(l.id).length;
      const n = faites(l);
      return x.tete('muscu', d ? 'Déjà dans ton journal' : 'On t’envoie tes séries', esc(l.name)) + `<section class="figs f3">${[[dur(l.min), 'Durée'], [nf(l.items.length, 0), l.items.length < 2 ? 'Exercice' : 'Exercices'], [nf(n, 0), n < 2 ? 'Série' : 'Séries']].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</section><p class="sub">${x.cap(x.fdate(x.dkey(l.t)))}.${d ? '' : ' Notées sur le téléphone de ton partenaire, à mettre dans ton journal.'}</p><ul class="res">${l.items.map(i => { const y = e(i.ex); return `<li><b>${esc(y.name)}</b><p>${i.sets.map(s => `<span class="${s.k ? 'w' : ''}">${fmtSets(y.type, [s])}</span>`).join('')}</p></li>`; }).join('')}</ul>` +
        (d ? `<p class="sub">Cette séance vient de ce téléphone, ou elle est déjà dans ton journal.</p><div class="bar">${btn('go', 'Fermer', 'main', 'data-to="aujourdhui"')}</div>` : `${x.iosNote()}<div class="bar">${btn('go', 'Non merci', 'soft', 'data-to="aujourdhui"')}${btn('adPrend', 'Garder', 'go')}</div>`); },
    saisie: (el, d) => { N[d.f] = el.value; },
  };
}
