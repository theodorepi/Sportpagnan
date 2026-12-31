// Écrans de « S'entraîner ensemble » : inviter, répondre, lire une réponse. Les règles et les contrôles sont dans rdv.js.
import * as R from './rdv.js'; import { teteUI } from './tete.js';

export function rdvUI(x) {
  const { S, head, btn, ic, esc, top, empty, open, close, toast, toastIn, save, render, uid, fdate, today, item, packed } = x;
  let G = null, W = null, name = ''; // G : invitation en préparation { id, h, pl, a }. W : lien ouvert. name : prénom en cours de saisie
  const tete = teteUI(x), opened = {}, not = new Set(); // liens décompressés ; invitations refusées depuis l'ouverture de l'appli
  const all = () => [...S().plan, ...S().events], find = id => all().find(z => z.id === id && (!z.tpl || item(z))), byRv = id => all().find(z => z.rv?.id === id && item(z));
  const paused = id => S().paus.flatMap(p => [...p.pl, ...p.ev]).find(z => z.rv?.id === id); // retirée par « Un imprévu »
  const nm = n => esc(n || 'Un ami'), cap = s => s[0].toUpperCase() + s.slice(1), L = l => esc(R.list(l));
  const day = d => fdate(d, { weekday: 'long', day: 'numeric', month: 'long', ...(Math.abs(Date.parse(d) - Date.parse(today())) > 15e9 && { year: 'numeric' }) }), at = (d, h) => `${day(d)}${h ? ` à ${h}` : ''}`;
  const isDone = z => !!(z.log || z.feel || z.ok), past = z => R.over(z.date, z.h, item(z).min);
  const meFld = () => S().set.me ? '' : `<label class="fld">Ton prénom, montré à ton ami<input id="rvn" data-i="rvN" maxlength="30" value="${esc(name)}" autocomplete="given-name"></label>`;
  // Le prénom saisi ici devient celui du profil, comme pour un défi
  const meOk = say => { const n = R.clean(name, 30); if (S().set.me) return true; if (!n) { say('Indique ton prénom.'); document.querySelector('#rvn')?.focus(); return false; } S().set.me = n; return true; };

  // ---------- Sur la séance
  const who = (z, done) => { const { yes } = R.people(z, done); return yes.length ? `Avec\u00a0${R.list(yes)}` : ''; };
  // Une ligne dans la fiche de la séance dès que l'invitation est partie. Avant, un simple bouton
  const line = z => { const p = R.people(z), g = z.rv?.p, rest = [p.old.length && !g && `${L(p.old)} à prévenir du changement`, p.no.length && `${L(p.no)} ne ${p.no.length > 1 ? 'peuvent' : 'peut'} pas`].filter(Boolean);
    if (!z.rv) return '';
    const b = p.yes.length ? `Avec ${L(p.yes)}` : g ? `${nm(z.rv.n)} t’attend ${at(z.rv.d, z.rv.h)}` : cap(rest.shift() || 'Invitation envoyée'), sub = [z.rv.pl && esc(z.rv.pl), ...rest].filter(Boolean).join(' · ');
    return `<ul class="ags rvl"><li class="ag"><button data-a="rvOpen" data-id="${z.id}"><i class="sp nt">${ic('user')}</i><span><b>${b}</b>${sub ? `<span>${sub}</span>` : ''}</span>${ic('right')}</button></li></ul>`; };
  const invBtn = z => z.kind === 'match' || line(z) || !item(z) || item(z).vide || isDone(z) || past(z) ? '' : btn('rvOpen', `${ic('user')}Inviter un ami`, 'soft', `data-id="${z.id}"`);
  const warn = z => { const p = R.people(z), l = [...p.yes, ...p.old]; return l.length && !isDone(z) && !past(z) ? ` Préviens ${L(l)}.` : ''; };

  // Qui a répondu, et quoi
  const who2 = p => `<ul class="rvp">${[[p.yes, 'Vient'], [p.old, 'À prévenir du changement'], [p.no, 'Ne peut pas']].map(([l, t]) => l.map(n => `<li><b>${nm(n)}</b><span>${t}</span></li>`).join('')).join('')}</ul>`;

  // ---------- Inviter
  const sheet = () => { const z = find(G.id); if (!z) return head('Séance retirée'); const p = R.people(z), any = z.rv?.s;
    return head('S’entraîner ensemble') + `<p><b>${esc(item(z).name)}</b><br><span class="sub">${cap(day(z.date))}</span></p>${z.rv?.r.length ? who2(p) : ''}
      ${z.rv?.r.length && !R.named(z.rv).left.length ? '' : `<label class="fld">Avec qui, facultatif<input id="rva" data-i="rvA" maxlength="60" value="${esc(G.a)}" placeholder="Son prénom" autocomplete="off"></label>`}<div class="two"><label class="fld">Heure<input type="time" id="rvh" data-i="rvH" value="${esc(G.h)}"></label><label class="fld">Lieu, facultatif<input id="rvpl" data-i="rvP" maxlength="80" value="${esc(G.pl)}" autocomplete="off"></label></div>${meFld()}
      <p class="sub">${any ? 'Le même lien marche pour tout le monde.' : 'La séance va dans son calendrier en un appui. Il te répond comme il veut.'}</p><p class="sub" id="zn"></p>
      <div class="bar">${btn('rvSend', `${ic('share')}${p.old.length ? 'Envoyer le nouvel horaire' : any ? 'Inviter quelqu’un d’autre' : 'Envoyer l’invitation'}`, 'main')}</div>`; };
  async function sendInv(z) {
    const s = S().set, v = z.rv ||= { id: 'r' + uid(), r: [] }, t = item(z);
    v.s = R.sent(z); const o = R.invite({ id: v.id, d: z.date, h: z.h, p: x.me(), n: s.me, pl: v.pl, at: Date.now(), mn: Math.round(t.min), ...x.src(z) }); save();
    x.send('On s’entraîne ensemble ?', `On s’entraîne ensemble ? ${t.name}, ${at(z.date, z.h)}. Rien à installer.`, `${x.home()}#rdv-${await packed(o, true)}`);
  }
  // ---------- Chez l'invité
  const mine = () => { const z = find(G.id), v = z.rv, ok = R.people(z).yes.length, late = past(z);
    return head(ok ? `Avec ${nm(v.n)}` : 'Rendez-vous') + `<p><b>${cap(at(v.d, v.h))}</b>${v.pl ? `<br>${esc(v.pl)}` : ''}</p>${ok ? '' : `<p class="sub">Tu as déplacé ta séance au ${at(z.date, z.h)}. ${nm(v.n)} ne le sait pas.</p>`}
      <div class="stack">${late ? '' : ok ? btn('rvYes2', `${ic('share')}Prévenir ${nm(v.n)}`, 'soft', `data-id="${z.id}"`) : btn('rvBack', 'Revenir au rendez-vous', 'main', `data-id="${z.id}"`)}${late ? '' : btn('rvQuit', 'Je ne peux plus venir', 'soft', `data-id="${z.id}"`)}</div>`; };
  // L'identifiant est gardé avant l'envoi : sinon la réponse suivante semblerait venir de quelqu'un d'autre
  const reply = (o, y) => { x.me(); save(); return x.send('Ma réponse', `${y ? 'J’y serai' : 'Je ne peux pas venir'} ${at(o.d, o.h)}.`, `${x.home()}#rdv-${packed(R.answer({ id: o.id, d: o.d, h: o.h, p: x.me(), n: S().set.me || '', y, at: Date.now() }))}`); };

  // ---------- Page ouverte par un lien
  // Le sol du sport, la nouvelle, puis l'heure en grand. o : { sol, sport, name, d, h, pl }. h1 : titre à la place du nom de la séance
  const face = (o, k, h1) => tete(o.sol, k, h1 || esc(o.name)) + `<p class="sub">${esc([h1 ? o.name : o.name.startsWith(o.sport) ? '' : o.sport, o.dur].filter(Boolean).join(' · '))}</p><div class="rvd">${o.h ? `<b>${o.h}</b>` : ''}<p>${cap(day(o.d))}${o.pl ? `<span>${esc(o.pl)}</span>` : ''}</p></div>`;
  const faceOf = (z, k, h1) => face({ ...x.show(z), d: z.date, h: z.h, pl: z.rv?.pl }, k, h1);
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
    const pz = !z && paused(r.id); if (pz && !pz.rv.p) { if (R.merge(pz.rv, r)) save(); return empty('Séance en pause', `${n} ${r.y ? 'vient' : 'ne peut pas venir'} ${w}, mais ta pause a retiré cette séance de ton calendrier.${r.y ? ` Préviens ${esc(r.n || 'un ami')}.` : ''}`, home()); }
    if (!z || z.rv.p) return empty('Séance introuvable', `${n} ${r.y ? 'vient' : 'ne peut pas venir'} ${w}, mais cette séance n’est pas dans ton calendrier ici.`, home()) + x.ios();
    if (R.merge(z.rv, r)) save();
    const a = R.named(z.rv).r.find(q => q.p === r.p) || r, p = R.people(z, isDone(z)), same = a.d === z.date && (isDone(z) || a.h === z.h), late = isDone(z) || past(z), m = nm(a.n), told = z.rv.s === R.sent(z), again = a.y && !same && !late && z.h && !told, many = p.yes.length + p.old.length + p.no.length > 1;
    return faceOf(z, 'Réponse reçue', !a.y ? `${m} ne peut pas venir` : same || told ? late || !same ? `${m} a dit oui` : `${m} sera là` : `${m} doit reconfirmer`) +
      (a.y && !same ? `<p class="sub">${m} a dit oui pour ${at(a.d, a.h)}.${late ? '' : told ? ' Tu lui as envoyé le nouvel horaire.' : ' Envoie-lui le nouvel horaire.'}</p>` : '') + (many ? who2(p) : '') + x.rowsOf(z) +
      `<div class="bar">${again ? see(z, 'soft') + btn('rvAgain', `${ic('share')}Envoyer`, 'main', `data-id="${z.id}"`) : late ? see(z) : btn('rvOpen', 'Inviter un ami', 'soft', `data-id="${z.id}"`) + see(z)}</div>`;
  }
  function vInvite(r) {
    const n = nm(r.n), z = byRv(r.id), v = z?.rv;
    if (r.p === S().set.pid) return (z ? faceOf(z, 'Ton invitation') : face({ ...x.preview(r), ...r }, 'Ton invitation')) + `<p class="sub">Ton ami doit ouvrir ce lien sur son téléphone.</p><div class="bar">${z ? see(z) : home()}</div>`;
    const same = v && ((v.d === r.d && v.h === r.h) || r.at < v.at), late = R.over(r.d, r.h, r.mn);
    // Déjà accepté. Un lieu corrigé depuis est repris
    if (same) { if (r.at > v.at) { if (r.pl) v.pl = r.pl; else delete v.pl; v.at = r.at; save(); }
      const c = R.people(z, isDone(z)).yes.length, end = isDone(z) || R.over(v.d, v.h, r.mn), id = `data-id="${z.id}"`;
      return faceOf(z, end ? `C’est passé, avec ${n}` : c ? `C’est noté, avec ${n}` : 'Tu as déplacé ta séance') + (end ? x.rowsOf(z) : c ? x.rowsOf(z) + `<div class="stack">${x.agenda(z)}</div><button class="lk" data-a="rvQuit" ${id}>Je ne peux plus venir</button>` : `<p class="sub">${n} t’attend ${at(v.d, v.h)}.</p>`) + x.ios() +
        `<div class="bar">${end ? '' : c ? btn('rvYes2', `${ic('share')}Prévenir`, 'soft', id) : btn('rvBack', 'Revenir au rendez-vous', 'soft', id)}${see(z)}</div>`; }
    const no = !v && !late && not.has(r.id + r.at), f = k => face({ ...x.preview(r), ...r }, k), rows = x.rows(r);
    if (late) return f(`C’est passé, avec ${n}`) + rows + `<div class="bar">${r.s ? btn('rvKeep', 'Garder la séance', 'main') : home()}</div>`;
    if (no) return f('Tu ne viens pas') + `<p class="sub">Préviens ${n} si ce n’est pas déjà fait.</p>${x.ios()}<div class="bar">${btn('rvYes', 'J’y serai', 'soft')}${btn('rvNon', `${ic('share')}Prévenir`, 'main')}</div>`;
    return f(v ? `${n} change l’horaire` : `${n} t’invite`) + (v ? `<p class="sub">Avant, c’était ${at(v.d, v.h)}.</p>` : x.busy(r.d)) + rows + x.ios() + `<div class="bar">${btn('rvNo', v ? 'Je ne peux plus' : 'Je ne peux pas', 'soft')}${btn('rvYes', 'J’y serai', 'main')}</div>`;
  }

  return {
    who, line, btn: invBtn, warn, view,
    I: { rvH: el => { G.h = R.okHour(el.value) ? el.value : ''; }, rvP: el => { G.pl = el.value; }, rvA: el => { G.a = el.value; const z = find(G.id); if (z?.rv?.s) { z.rv.a = R.clean(G.a, 60); save(); } }, rvN: el => { name = el.value; } },
    acts: {
      rvOpen: d => { const z = find(d.id); if (!z) return; G = { id: z.id, h: R.okHour(z.h) ? z.h : '', pl: z.rv?.pl || '', a: z.rv?.a || '' }; open(z.rv?.p ? mine : sheet); },
      rvSend: () => { const z = find(G.id); if (!z) return close(); if (!G.h) { toastIn('Choisis l’heure.'); return document.querySelector('#rvh').focus(); } if (R.over(z.date, G.h, 0)) return toastIn('Cette heure est déjà passée.'); if (item(z).vide) return toastIn('Cette séance est vide.'); if (!meOk(toastIn)) return;
        if (z.h !== G.h) { z.h = G.h; if (!z.tpl) z.own = true; } const v = z.rv ||= { id: 'r' + uid(), r: [] }, pl = R.clean(G.pl, 80); if (pl) v.pl = pl; else delete v.pl; const a = R.clean(G.a, 60); if (a) v.a = a; else delete v.a; if (!z.tpl) z.own = true; close(); sendInv(z); },
      rvAgain: d => sendInv(find(d.id)),
      rvYes: () => { const r = W, z = byRv(r.id), v = { id: r.id, p: r.p, n: r.n, ...(r.pl && { pl: r.pl }), d: r.d, h: r.h, at: r.at };
        if (z) { z.date = r.d; z.h = r.h; z.rv = v; if (!z.tpl) z.own = true; } else { S().sports ||= []; S().paus.forEach(p => { for (const k of ['pl', 'ev']) p[k] = p[k].filter(y => y.rv?.id !== r.id); }); /* la pause ne la remettra pas en double */ x.take(r, v); } // accepter vaut premier lancement
        not.delete(r.id + r.at); save(); render(); scrollTo(0, 0); },
      rvNo: () => { const r = W, z = byRv(r.id); if (z) { delete z.rv; toast('La séance reste à ton calendrier.'); } not.add(r.id + r.at); save(); render(); scrollTo(0, 0); }, rvNon: () => reply(W, 0),
      rvYes2: d => { const v = find(d.id).rv; close(); reply(v, 1); },
      rvQuit: d => { const z = find(d.id), v = z.rv; delete z.rv; if (W?.id === v.id) not.add(W.id + W.at); save(); close(); render(); toast('La séance reste à ton calendrier.'); reply(v, 0); },
      rvBack: d => { const z = find(d.id); z.date = z.rv.d; z.h = z.rv.h; if (!z.tpl) z.own = true; save(); close(); render(); toast('Séance remise au rendez-vous.'); },
      rvKeep: () => { const r = W; if (!r?.s) return; W = null; x.keep(r.s); },
    },
  };
}
