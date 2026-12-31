// Écrans de la pause : « Un imprévu ? », la ligne du calendrier et l'accueil calme. Les calculs sont dans pause.js.
import * as PZ from './pause.js';
import { addDays, kdate, monday } from './logic.js';

export function pauseUI(x) {
  const { S, head, btn, seg, esc, chip, open, close, redraw, undoable, today, fdate, cap } = x;
  let U = null; // pause en préparation : { id, from, to, q choix rapide, keep, old }
  const wd = d => fdate(d, { weekday: 'long', day: 'numeric', ...(d.slice(0, 7) !== today().slice(0, 7) && { month: 'long' }) }), sh = d => fdate(d, { weekday: 'short', day: 'numeric', month: 'short' });
  // À moins d'une semaine, le jour suffit
  const near = d => d === addDays(today(), 1) ? 'demain' : d > today() && d < addDays(today(), 7) ? fdate(d, { weekday: 'long' }) : `le ${fdate(d, { day: 'numeric', month: 'long' })}`;
  const until = p => p.to === today() ? 'aujourd’hui' : p.to < addDays(today(), 7) && p.to > today() ? `jusqu’à ${near(p.to)}` : `jusqu’au ${wd(p.to)}`;
  const ctx = () => ({ today: today(), fixe: x.fixe, done: x.done, busy: e => !!(S().live && S().live.plan === e.id || S().run && (S().run.ev === e.id || S().run.suite?.plan === e.id)) || !!e.tpl && !x.tpl(e.tpl), club: e => !e.tpl && e.kind === 'entr' && x.club(e), back: x.back, twin: x.twin, log: x.log });
  const now = () => PZ.on(S().paus, today());

  // Aperçu : une ligne par séance ou par programme, avec ce qui lui arrive
  const row = (id, n, t) => `<li>${chip(id)}<span><b>${esc(n)}</b><span>${t}</span></span></li>`;
  const group = l => { const m = new Map(); l.forEach(e => { const k = x.sp(e) + x.name(e); m.has(k) ? m.get(k).push(e) : m.set(k, [e]); }); return [...m.values()]; };
  const list = ds => ds.length > 3 ? `${ds.length} fois, du ${sh(ds[0])} au ${sh(ds.at(-1))}` : ds.map(sh).join(', ');
  function preview() {
    const c = ctx(), a = S(), b = PZ.copy(a), p = PZ.declare(b, { id: U.id, from: U.from, to: U.to, keep: U.keep }, c), d = PZ.compare(a, b, p, c), t = today();
    const iso = [...d.out, ...d.mv.map(m => m.x)].some(e => PZ.alone(e, c)) || p.keep, club = d.out.filter(c.club), rest = d.out.filter(e => !c.club(e)), nx = addDays(p.to, 1);
    const rows = [...d.prog.map(({ o, next, end, was, skip }) => row(x.sp(next || skip[0]), x.pgName(o), [skip.length && `${skip.length > 1 ? `${skip.length} séances sautées` : 'Une séance sautée'}, ${list(skip.map(e => e.date)).replace(/^\d+ fois, /, '')}`, next && `${skip.length && end === was ? 'La suite ne bouge pas' : `Reprend ${sh(next.date)} : ${esc(x.name(next))}`}`, next && end !== was && `Fini le ${sh(end)} au lieu du ${sh(was)}`].filter(Boolean).join('. ').replaceAll('.. ', '. '))),
      ...group(club).map(l => row(x.sp(l[0]), x.name(l[0]), `Absent ${list(l.map(e => e.date))}`)), ...group(rest).map(l => row(x.sp(l[0]), x.name(l[0]), `${l.length > 1 ? 'Retirées' : 'Retirée'}, ${list(l.map(e => e.date))}`)),
      ...d.mv.map(m => row(x.sp(m.x), x.name(m.x), `${cap(sh(m.from))}, passe au ${sh(m.x.date)}`)), ...group(d.back).map(l => row(x.sp(l[0]), x.name(l[0]), `${l.length > 1 ? 'Reviennent' : 'Revient'}, ${list(l.map(e => e.date))}`)), ...d.stay.map(e => row(x.sp(e), x.name(e), `${cap(sh(e.date))}, reste prévu. À toi de décider`))];
    const wide = p.from < U.from || p.to > U.to;
    return `<p class="pzt">${nx > t ? `Reprise ${nx < addDays(t, 7) ? near(nx) : wd(nx)}` : p.from === p.to ? `Pause le ${wd(p.from)}` : `Du ${fdate(p.from, { day: 'numeric', ...(p.from.slice(0, 7) !== p.to.slice(0, 7) && { month: 'long' }) })} au ${fdate(p.to, { day: 'numeric', month: 'long' })}`}</p>${wide ? `<p class="sub">Réunie avec ta pause d’à côté : du ${sh(p.from)} au ${sh(p.to)}.</p>` : ''}
      ${rows.length ? `<ul class="pzl">${rows.join('')}</ul>` : U.old && U.from === U.old.from && U.to === U.old.to ? '' : `<p class="sub">${U.old ? 'Rien ne change dans ton calendrier.' : 'Rien de prévu ces jours-là, ton calendrier ne change pas.'}</p>`}${iso ? `<button class="lk" data-a="pzKeep">${U.keep ? 'Retirer plutôt les séances décalées' : rest.every(e => PZ.alone(e, c)) ? 'Décaler plutôt les séances retirées' : 'Décaler plutôt celles prévues une seule fois'}</button>` : ''}`;
  }
  const bad = () => !U.from || !U.to || U.from > U.to || U.to > addDays(U.from, 366);
  const field = (f, n) => `<label class="fld">${n}<input type="date" id="pz-${f}" data-c="pz" data-f="${f}" value="${U[f]}"></label>`;
  const sheet = () => { const last = lastWk(); return head(U.old ? 'Ta pause' : 'Un imprévu ?') + (U.old ? '' : `<p class="sub">Tu t’arrêtes combien de temps ?</p><div class="wrap pzq">${[['1', 'Aujourd’hui'], ['3', '3 jours'], ['7', '1 semaine'], ...(last ? [['-', 'La semaine dernière']] : []), ['d', 'Dates']].map(([v, n]) => `<button data-a="pzQ" data-v="${v}" aria-pressed="${U.q === v}">${n}</button>`).join('')}</div>`) +
    `${U.q === 'd' ? `<div class="two">${field('from', 'Du')}${field('to', 'Au')}</div>` : ''}${bad() ? '<p class="sub">Le dernier jour doit venir après le premier, à moins d’un an.</p>' : preview()}
    <div class="bar">${U.old ? btn('pzDel', U.old.from < today() ? 'Retirer la pause' : 'Tout remettre', 'soft') : ''}${btn('pzOk', U.old ? 'Enregistrer' : U.to < today() ? 'Noter la pause' : 'Mettre en pause', 'main', bad() ? 'disabled' : '')}</div>`; };
  // « La semaine dernière » n'est proposée que s'il y reste des séances prévues et pas faites
  const lastWk = () => { const a = addDays(monday(today()), -7), b = addDays(a, 6), c = ctx(); return !PZ.on(S().paus, a) && [...S().plan, ...S().events].some(e => e.date >= a && e.date <= b && e.kind !== 'match' && !c.done(e) && !c.busy(e)) && [a, b]; };
  const quick = v => { U.q = v; if (v === 'd') return; const l = v === '-' && lastWk(); [U.from, U.to] = l || [today(), addDays(today(), v - 1)]; };
  const set = (msg, n) => undoable(msg, () => PZ.declare(S(), n, ctx()));
  // Rendez-vous que la pause retire ou déplace : l'ami attendrait pour rien
  const rdv = n => { const a = S(), b = PZ.copy(a); PZ.declare(b, { ...n }, ctx()); const d = new Map([...b.plan, ...b.events].map(e => [e.id, e.date])); return [...new Set([...a.plan, ...a.events].filter(e => e.rv && d.get(e.id) !== e.date).map(x.warn))].join(''); };
  // Rien de noté ni de prévu : une pause ne servirait à rien
  const link = () => now() || !S().plan.length && !S().events.length ? '' : '<button class="lk" data-a="pzNew">Un imprévu ?</button>';
  const acts = {
    pzNew: () => { const p = now(); if (p) return acts.pzEd({ id: p.id }); U = { id: x.uid(), from: '', to: '', q: '', keep: 0 }; quick('1'); open(sheet); },
    pzEd: d => { const p = S().paus.find(z => z.id === d.id); if (!p) return; U = { id: p.id, from: p.from, to: p.to, q: 'd', keep: p.keep ? 1 : 0, old: { from: p.from, to: p.to } }; open(sheet); },
    pzQ: d => { quick(d.v); redraw(); }, pzKeep: () => { U.keep = U.keep ? 0 : 1; redraw(); },
    pzOk: () => { if (bad()) return; const n = { id: U.id, from: U.from, to: U.to, keep: U.keep }; close(); set(n.to < today() ? 'Pause notée.' : `En pause ${until(n)}.${rdv(n)}`, n); },
    pzDel: () => { const { id, old } = U; close(); set(old.from < today() ? 'Pause retirée.' : 'Tout est remis en place.', { id }); },
    // Reprise aujourd'hui : la pause s'arrête hier, ou disparaît si elle commençait aujourd'hui
    pzStop: () => { const p = now(); if (p) set('C’est reparti.', p.from === today() ? { id: p.id } : { id: p.id, from: p.from, to: addDays(today(), -1), keep: p.keep }); },
  };
  return {
    acts, chg: { pz: (el, d) => { U[d.f] = el.value; if (d.f === 'from' && U.to && U.from > U.to) U.to = U.from; redraw(); } },
    on: d => PZ.on(S().paus, d), now, spare: w => PZ.spare(S().paus)(w), count: (a, b) => PZ.count(S().paus, a, b), refit: () => PZ.refit(S(), ctx()), forget: id => PZ.forget(S(), id),
    link,
    // Accueil : le lien ne se montre que s'il a une chance de servir, réponse « Fatigué » du jour ou deux séances prévues manquées depuis quatre jours
    beside: (b, reste) => {
      const t = today(), c = ctx(), a = addDays(t, -4), manq = () => [...S().plan, ...S().events].filter(e => e.date >= a && e.date < t && !PZ.on(S().paus, e.date) && !c.done(e) && !c.busy(e)).length;
      return reste && !now() && (S().mat.some(m => m.d === t && m.g === 1) || manq() > 1) ? `<div class="lks vues">${b}<span></span>${link()}</div>` : b;
    },
    // Accueil pendant la pause : la date de reprise, et rien à faire
    home: reste => { const p = now(), nx = addDays(p.to, 1), t = near(nx); return `<section class="now1 pzh"><p class="kk">En pause</p><h2 class="lg">Reprise ${t}</h2>${reste ? '' : '<p>Rien à faire d’ici là.</p>'}<div class="ha">${btn('pzStop', 'Je reprends plus tôt', 'ghost')}${btn('pzEd', 'Changer', 'ghost', `data-id="${p.id}"`)}</div></section>`; },
    // Calendrier : les jours de pause sans rien se suivent sur une seule ligne
    row: (d, n) => { const p = PZ.on(S().paus, d), k = today(), out = p.ev.filter(e => e.date >= d && e.date < addDays(d, n) && ctx().club(e)), ab = group(out).map(l => `${x.name(l[0]).replace(/^Entraînement /, '')} ${l.map(e => sh(e.date).split(' ').slice(0, 2).join(' ')).join(' et ')}`).join(', '); return `<li class="off pz ${d === k ? 'now' : ''}"><div class="dt"><span>${fdate(d, { weekday: 'short' }).replace('.', '')}</span><b>${kdate(d).getDate()}</b></div><button data-a="pzEd" data-id="${p.id}"><b>Pause</b><span>${p.from === p.to ? 'Ce jour-là' : d === p.to ? 'Dernier jour' : cap(p.to >= k ? until(p) : `du ${sh(p.from)} au ${sh(p.to)}`)}${ab ? ` · Absent : ${esc(ab)}` : ''}</span></button></li>`; },
    mark: d => { const p = PZ.on(S().paus, d); return p ? `<button class="lk pzm" data-a="pzEd" data-id="${p.id}">Pause</button>` : ''; },
  };
}
