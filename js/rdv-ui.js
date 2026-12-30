// Écrans de « S'entraîner ensemble » : inviter, répondre, lire une réponse. Les règles et les contrôles sont dans rdv.js.
import * as R from './rdv.js';

export function rdvUI(x) {
  const { S, head, btn, ic, esc, top, empty, open, close, toast, toastIn, save, render, uid, fdate, today, item, packed } = x;
  let G = null, W = null, name = ''; // G : invitation en préparation { id, h, pl }. W : lien ouvert. name : prénom en cours de saisie
  const opened = {}, not = new Set(); // liens décompressés ; invitations refusées depuis l'ouverture de l'appli
  const all = () => [...S().plan, ...S().events], find = id => all().find(z => z.id === id && (!z.tpl || item(z))), byRv = id => all().find(z => z.rv?.id === id && item(z));
  const nm = n => esc(n || 'Un ami'), cap = s => s[0].toUpperCase() + s.slice(1), L = l => esc(R.list(l));
  const day = d => fdate(d, { weekday: 'long', day: 'numeric', month: 'long', ...(Math.abs(Date.parse(d) - Date.parse(today())) > 15e9 && { year: 'numeric' }) }), at = (d, h) => `${day(d)}${h ? ` à ${h}` : ''}`;
  const isDone = z => !!(z.log || z.feel || z.ok), past = z => R.over(z.date, z.h, item(z).min);
  const meFld = () => S().set.me ? '' : `<label class="fld">Ton prénom, montré à ton ami<input id="rvn" data-i="rvN" maxlength="30" value="${esc(name)}" autocomplete="given-name"></label>`;
  // Le prénom saisi ici devient celui du profil, comme pour un défi
  const meOk = say => { const n = R.clean(name, 30); if (S().set.me) return true; if (!n) { say('Indique ton prénom.'); document.querySelector('#rvn')?.focus(); return false; } S().set.me = n; return true; };

  // ---------- Sur la séance
  const who = (z, done) => { const { yes } = R.people(z, done); return yes.length ? `Avec\u00a0${R.list(yes)}` : ''; };
  // Une ligne dans la fiche de la séance dès que quelqu'un a répondu. Avant, un simple bouton
  const line = z => { const p = R.people(z), g = z.rv?.p, rest = [p.old.length && !g && `${L(p.old)} à prévenir du changement`, p.no.length && `${L(p.no)} ne ${p.no.length > 1 ? 'peuvent' : 'peut'} pas`].filter(Boolean);
    if (!p.yes.length && !p.old.length && !p.no.length) return '';
    const b = p.yes.length ? `Avec ${L(p.yes)}` : g ? `${nm(z.rv.n)} t’attend ${at(z.rv.d, z.rv.h)}` : cap(rest.shift()), sub = [z.rv.pl && esc(z.rv.pl), ...rest].filter(Boolean).join(' · ');
    return `<ul class="ags rvl"><li class="ag"><button data-a="rvOpen" data-id="${z.id}"><i class="sp nt">${ic('user')}</i><span><b>${b}</b>${sub ? `<span>${sub}</span>` : ''}</span>${ic('right')}</button></li></ul>`; };
  const invBtn = z => z.kind === 'match' || line(z) || !item(z) || item(z).vide || isDone(z) || past(z) ? '' : btn('rvOpen', `${ic('user')}Inviter un ami`, 'soft', `data-id="${z.id}"`);
  const warn = z => { const p = R.people(z), l = [...p.yes, ...p.old]; return l.length && !isDone(z) && !past(z) ? ` Préviens ${L(l)}.` : ''; };

  // ---------- Inviter
  const sheet = () => { const z = find(G.id); if (!z) return head('Séance retirée'); const p = R.people(z), row = (l, t) => l.map(n => `<li><b>${nm(n)}</b><span>${t}</span></li>`).join(''), any = p.yes.length + p.old.length + p.no.length;
    return head('S’entraîner ensemble') + `<p><b>${esc(item(z).name)}</b><br><span class="sub">${cap(day(z.date))}</span></p>${any ? `<ul class="rvp">${row(p.yes, 'Vient')}${row(p.old, 'À prévenir du changement')}${row(p.no, 'Ne peut pas')}</ul>` : ''}
      <label class="fld">Heure<input type="time" id="rvh" data-i="rvH" value="${esc(G.h)}"></label><label class="fld">Lieu, facultatif<input id="rvpl" data-i="rvP" maxlength="80" value="${esc(G.pl)}" autocomplete="off"></label>${meFld()}
      <p class="sub">${any ? 'Le même lien marche pour tout le monde.' : 'Ton ami reçoit un lien avec la séance. Il te renvoie sa réponse : ouvre-la, et son prénom s’affiche ici.'}</p><p class="sub" id="zn"></p>
      <div class="bar">${btn('rvSend', `${ic('share')}${p.old.length ? 'Envoyer le nouvel horaire' : any ? 'Inviter quelqu’un d’autre' : 'Envoyer l’invitation'}`, 'main')}</div>`; };
  async function sendInv(z) {
    const s = S().set, v = z.rv ||= { id: 'r' + uid(), r: [] }, t = item(z); save();
    const o = R.invite({ id: v.id, d: z.date, h: z.h, p: x.me(), n: s.me, pl: v.pl, at: Date.now(), mn: Math.round(t.min), ...x.src(z) }); save();
    x.send('On s’entraîne ensemble ?', `On s’entraîne ensemble ? ${t.name}, ${at(z.date, z.h)}.`, `${x.home()}#rdv-${await packed(o, true)}`);
  }
  // ---------- Chez l'invité
  const mine = () => { const z = find(G.id), v = z.rv, ok = R.people(z).yes.length, late = past(z);
    return head(ok ? `Avec ${nm(v.n)}` : 'Rendez-vous') + `<p><b>${cap(at(v.d, v.h))}</b>${v.pl ? `<br>${esc(v.pl)}` : ''}</p>${ok ? '' : `<p class="sub">Tu as déplacé ta séance au ${at(z.date, z.h)}. ${nm(v.n)} ne le sait pas.</p>`}
      <div class="stack">${late ? '' : ok ? btn('rvYes2', `${ic('share')}Envoyer ma réponse`, 'main', `data-id="${z.id}"`) : btn('rvBack', 'Revenir au rendez-vous', 'main', `data-id="${z.id}"`)}${late ? '' : btn('rvQuit', 'Je ne peux plus venir', 'soft', `data-id="${z.id}"`)}</div>`; };
  // L'identifiant est gardé avant l'envoi : sinon la réponse suivante semblerait venir de quelqu'un d'autre
  const reply = (o, y) => { x.me(); save(); return x.send('Ma réponse', `${y ? 'J’y serai' : 'Je ne peux pas venir'} ${at(o.d, o.h)}.`, `${x.home()}#rdv-${packed(R.answer({ id: o.id, d: o.d, h: o.h, p: x.me(), n: S().set.me || R.clean(name, 30), y, at: Date.now() }))}`); };

  // ---------- Page ouverte par un lien
  const card = (o, w) => `<section class="rvc"><p class="kk">${o.chip}${esc(o.sport)}</p><h2>${esc(o.name)}</h2><div class="rvd"><b>${o.h || ''}</b><p>${cap(day(o.d))}${o.pl ? `<span>${esc(o.pl)}</span>` : ''}</p></div>${w ? `<p class="rvw">${w}</p>` : ''}</section>`;
  const cardOf = (z, solo) => card({ ...x.show(z), d: z.date, h: z.h, pl: z.rv?.pl }, solo ? '' : esc(who(z, isDone(z))));
  const see = (z, cls = 'main') => btn(z.tpl ? z.log ? 'go' : 'plan' : 'ev', 'Voir la séance', cls, `data-id="${z.id}" data-to="bilan-${z.log}"`), home = () => btn('go', 'Aller à l’accueil', 'main', 'data-to="aujourdhui"');
  function view(code = '') {
    if (code.startsWith('z1') && opened[code] === undefined) { x.unzip(code).then(c => { opened[code] = c; if (location.hash.slice(5) === code) render(); }); return top('Lecture du lien'); }
    const r = W = x.read(opened[code] ?? code);
    if (r?.k === 'y') return vReply(r); if (r?.k === 'r') return vInvite(r);
    return empty('Lien illisible', 'Il est incomplet ou vient d’une version plus récente. Demande à ton ami de te le renvoyer, ou mets l’appli à jour.', home());
  }
  function vReply(r) {
    const n = nm(r.n), z = byRv(r.id), w = at(r.d, r.h);
    if (r.p === S().set.pid) return empty('C’est ta réponse', 'Envoie ce lien à ton ami : c’est lui qui doit l’ouvrir.', home());
    if (!z || z.rv.p) return empty('Séance introuvable', `${n} ${r.y ? 'vient' : 'ne peut pas venir'} ${w}, mais cette séance n’est pas dans ton calendrier ici.`, home()) + x.ios();
    if (R.merge(z.rv, r)) save();
    const a = z.rv.r.find(q => q.p === r.p) || r, p = R.people(z, isDone(z)), same = a.d === z.date && (isDone(z) || a.h === z.h), late = isDone(z) || past(z), m = nm(a.n);
    return top(!a.y ? `${m} ne peut pas` : same ? late ? `${m} a dit oui` : `${m} sera là` : `${m} doit reconfirmer`) + cardOf(z, a.y && same && p.yes.length < 2) +
      (a.y && !same ? `<p>${m} a dit oui pour ${at(a.d, a.h)}. Ta séance a changé depuis${late ? '.' : ' : envoie-lui le nouvel horaire.'}</p>` : p.old.length && !late ? `<p class="sub">${L(p.old)} à prévenir du changement.</p>` : '') +
      `<div class="bar">${a.y && !same && !late && z.h ? see(z, 'soft') + btn('rvAgain', `${ic('share')}Envoyer`, 'main', `data-id="${z.id}"`) : see(z)}</div>`;
  }
  function vInvite(r) {
    const n = nm(r.n), z = byRv(r.id), v = z?.rv;
    if (r.p === S().set.pid) return top('Ton invitation') + (z ? cardOf(z) : card({ ...x.preview(r), ...r })) + `<p>Ton ami doit ouvrir ce lien sur son téléphone.</p><div class="bar">${z ? see(z) : home()}</div>`;
    const same = v && ((v.d === r.d && v.h === r.h) || r.at < v.at), late = R.over(r.d, r.h, r.mn);
    // Déjà accepté. Un lieu corrigé depuis est repris
    if (same) { if (r.at > v.at) { if (r.pl) v.pl = r.pl; else delete v.pl; v.at = r.at; save(); }
      const c = R.people(z, isDone(z)).yes.length, end = isDone(z) || R.over(v.d, v.h, r.mn); return top(end ? 'C’est passé' : c ? 'C’est noté' : 'Séance déplacée') + cardOf(z) + (end ? '' : c ? `<p>La séance est dans ton calendrier. ${n} saura que tu viens en ouvrant ta réponse.</p><div class="stack">${btn('rvYes2', `${ic('share')}Envoyer ma réponse`, 'soft', `data-id="${z.id}"`)}${x.agenda(z)}</div><button class="lk" data-a="rvQuit" data-id="${z.id}">Je ne peux plus venir</button>` : `<p>${n} t’attend ${at(v.d, v.h)}, mais tu as déplacé ta séance.</p><div class="stack">${btn('rvBack', 'Revenir au rendez-vous', 'soft', `data-id="${z.id}"`)}</div>`) + x.ios() + `<div class="bar">${see(z)}</div>`; }
    const no = !v && !late && not.has(r.id + r.at), c = card({ ...x.preview(r), ...r }, no ? '' : `Avec ${esc(r.n || 'un ami')}`), rows = x.rows(r);
    if (late) return top('C’est passé') + c + `<p>Ce rendez-vous était ${at(r.d, r.h)}.${r.s ? ' Tu peux quand même garder la séance.' : ''}</p>${rows}<div class="bar">${btn('go', 'Fermer', r.s ? 'soft' : 'main', 'data-to="aujourdhui"')}${r.s ? btn('rvKeep', 'Garder la séance', 'main') : ''}</div>`;
    if (no) return top('Tu ne viens pas') + c + `<p>${n} le saura en ouvrant ta réponse.</p>${x.ios()}<div class="bar">${btn('rvYes', 'J’y serai', 'soft')}${btn('rvNo', `${ic('share')}Envoyer`, 'main')}</div>`;
    return top(v ? 'Nouvel horaire' : 'On s’entraîne ensemble ?') + c + (v ? `<p>Avant, c’était ${at(v.d, v.h)}.</p>` : x.busy(r.d)) + meFld() +
      (S().sports || v ? '' : '<p class="sub">Pas de compte à créer : la séance se garde dans ce navigateur.</p>') + rows + x.ios() + `<div class="bar">${btn('rvNo', v ? 'Je ne peux plus' : 'Je ne peux pas', 'soft')}${btn('rvYes', 'J’y serai', 'main')}</div>`;
  }

  return {
    who, line, btn: invBtn, warn, view,
    I: { rvH: el => { G.h = R.okHour(el.value) ? el.value : ''; }, rvP: el => { G.pl = el.value; }, rvN: el => { name = el.value; } },
    acts: {
      rvOpen: d => { const z = find(d.id); if (!z) return; G = { id: z.id, h: R.okHour(z.h) ? z.h : '', pl: z.rv?.pl || '' }; open(z.rv?.p ? mine : sheet); },
      rvSend: () => { const z = find(G.id); if (!z) return close(); if (!G.h) { toastIn('Choisis l’heure.'); return document.querySelector('#rvh').focus(); } if (R.over(z.date, G.h, 0)) return toastIn('Cette heure est déjà passée.'); if (item(z).vide) return toastIn('Cette séance est vide.'); if (!meOk(toastIn)) return;
        if (z.h !== G.h) { z.h = G.h; if (!z.tpl) z.own = true; } const v = z.rv ||= { id: 'r' + uid(), r: [] }, pl = R.clean(G.pl, 80); if (pl) v.pl = pl; else delete v.pl; if (!z.tpl) z.own = true; close(); sendInv(z); },
      rvAgain: d => sendInv(find(d.id)),
      rvYes: () => { const r = W; if (!meOk(toast)) return; const z = byRv(r.id), v = { id: r.id, p: r.p, n: r.n, ...(r.pl && { pl: r.pl }), d: r.d, h: r.h, at: r.at };
        if (z) { z.date = r.d; z.h = r.h; z.rv = v; if (!z.tpl) z.own = true; } else x.take(r, v);
        not.delete(r.id + r.at); save(); render(); scrollTo(0, 0); reply(r, 1); },
      rvNo: () => { const r = W, z = byRv(r.id); if (z) { delete z.rv; toast('La séance reste à ton calendrier.'); } not.add(r.id + r.at); save(); render(); scrollTo(0, 0); reply(r, 0); },
      rvYes2: d => { const v = find(d.id).rv; close(); reply(v, 1); },
      rvQuit: d => { const z = find(d.id), v = z.rv; delete z.rv; if (W?.id === v.id) not.add(W.id + W.at); save(); close(); render(); toast('La séance reste à ton calendrier.'); reply(v, 0); },
      rvBack: d => { const z = find(d.id); z.date = z.rv.d; z.h = z.rv.h; if (!z.tpl) z.own = true; save(); close(); render(); toast('Séance remise au rendez-vous.'); },
      rvKeep: () => x.keep(W.s),
    },
  };
}
