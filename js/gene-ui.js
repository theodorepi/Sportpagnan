// Écrans de la gêne : la signaler, adapter une séance, demander des nouvelles. Les calculs sont dans gene.js.
// Rien ne change sans l'accord de la personne, et la séance d'origine n'est jamais modifiée.
import * as GN from './gene.js';

export function geneUI(x) {
  const { S, head, btn, ic, esc, pl, seg, open, close, redraw, toast, toastIn, undoable, save, render, uid, exo, go } = x;
  let G = null, D = null; // G : gêne en cours de saisie. D : séance à adapter { main, fin, op ligne ouverte, live, ok(séance, circuit de fin) }
  const all = () => S().gene, opt = () => ({ recent: x.recent(), gear: x.gear }), cap = s => s[0].toUpperCase() + s.slice(1), hits = e => all().length ? GN.hits(e, all()) : [];
  const NIV = { 1: 'On évite seulement ce qui force dessus.', 2: 'On évite tout ce qui la sollicite.' }, nm = g => GN.ZONES[g.z][0];

  // Signaler ou mettre à jour
  const form = () => head(G.id ? esc(nm(G)) : 'Où ça te gêne ?') + (G.id ? '' : `<div class="wrap gz">${Object.entries(GN.ZONES).map(([k, [n]]) => `<button data-a="gnZ" data-v="${k}" aria-pressed="${G.z === k}">${n}</button>`).join('')}</div>`) +
    `<div class="fld">Gêne${seg('gnN', String(G.n), GN.LEVELS)}</div><p class="sub">${NIV[G.n]}</p>${G.id && GN.long(G, x.today()) || G.n === 2 ? `<div class="alrt">${ic('info')}<p>${GN.PRO}</p></div>` : `<p class="sub">Si ça fait vraiment mal ou si ça dure, vois un médecin ou un kiné.</p>`}<p class="sub" id="zn"></p>
    <div class="bar">${G.id ? btn('gnEnd', 'C’est passé', 'soft') : ''}${btn('gnOk', G.id ? 'Toujours là' : 'Enregistrer', 'main')}</div>`;

  // Adapter : une ligne par exercice concerné, le meilleur remplaçant déjà choisi
  const what = p => p.to === '=' ? [p.e.name, 'Gardé tel quel'] : p.to === '-' ? [p.e.name, 'Passé cette fois'] : [exo(p.to).name, `à la place de ${esc(p.e.name)}`];
  const line = (p, k) => { const [a, b] = what(p), on = D.op === k, o = (v, t) => `<button data-a="gnTo" data-k="${k}" data-v="${v}" aria-pressed="${p.to === v}">${t}</button>`;
    return `<li><button data-a="gnOp" data-k="${k}" aria-expanded="${on}"><b class="${p.to === '-' ? 'gx' : ''}">${esc(a)}</b><span>${b}</span>${ic(on ? 'up' : 'down')}</button>${on ? `<div class="wrap gt">${p.opts.map(e => o(e.id, esc(e.name))).join('')}${o('=', 'Garder l’exercice')}${o('-', 'Le passer')}</div>` : ''}</li>`; };
  const list = () => [...D.main, ...D.fin];
  const sheet = () => { const l = list(), z = GN.zones(l.flatMap(p => p.h)), left = D.n - D.main.filter(p => p.to === '-').length; // un circuit de fin ne se lance pas sans séance avant
    return head(D.live ? 'Adapter la suite' : 'Adapter la séance') + `<p class="sub">${l.length > 1 ? `${l.length} exercices sollicitent` : 'Un exercice sollicite'} ${z}. Touche une ligne pour changer. ${D.live ? 'Ce que tu as déjà fait reste noté.' : 'Ta séance d’origine ne bouge pas.'}</p><ul class="rows">${l.map(line).join('')}</ul>
    ${left ? '' : `<p class="sub">Il ne reste aucun exercice. Garde-en un, ou choisis une autre séance.</p>`}<div class="bar">${btn('gnAsIs', D.live ? 'Ne rien changer' : 'Sans adapter', 'soft')}${left ? btn('gnGo', D.live ? 'Adapter' : `${ic('play')}Commencer`, 'go') : btn('choose', 'Autre séance', 'go')}</div>`; };
  const keep = () => { list().forEach(p => all().filter(g => p.h.some(h => h.id === g.id)).forEach(g => { (g.c ||= {})[p.e.id] = p.to; })); };

  // Avant de commencer. Renvoie true si la question est posée ; ok reçoit les exercices choisis.
  function ask(items, fin, ok) {
    if (!all().length || !items.length) return false;
    const main = GN.plan(items, all(), exo, x.exos(), opt()), used = main.map(p => p.to).filter(t => t.length > 1);
    const f = fin?.length ? GN.plan(fin, all(), exo, x.exos(), { ...opt(), has: [...items.map(i => i.ex), ...used] }) : [];
    if (![...main, ...f].some(p => p.to !== '=')) return false; // rien à adapter, ou tout a déjà été gardé
    D = { main, fin: f, op: -1, n: items.length, ok: yes => yes ? ok(GN.apply(items, main, exo, x.fit), fin && GN.apply(fin, f, exo, x.fit)) : ok(items, fin) }; open(sheet); return true;
  }
  // Pendant la séance : seulement ce qui reste à faire
  function live() {
    const v = S().live, idx = v.items.map((i, n) => n).filter(n => v.items[n].sets.some(s => !s.ok && !s.re)), main = GN.plan(idx.map(n => v.items[n]), all(), exo, x.exos(), { ...opt(), has: v.items.map(i => i.ex) }).map(p => ({ ...p, n: idx[p.n] }));
    if (!main.length) { close(); return toast('Noté. Le reste de ta séance ne force pas dessus.'); }
    D = { main, fin: [], op: -1, n: Infinity, live: true, ok: yes => { close(); if (yes) x.swap(main); } }; open(sheet);
  }

  const acts = {
    gnNew: () => { G = { z: '', n: 1 }; open(form); }, gnLive: () => { G = { z: '', n: 1, live: true }; open(form); },
    gnEd: d => { const g = all().find(i => i.id === d.id); if (g) { G = { ...g }; open(form); } },
    gnZ: d => { G.z = d.v; redraw(); }, gnN: d => { G.n = +d.v; redraw(); },
    gnOk: () => {
      if (!G.z) return toastIn('Choisis d’abord une zone.');
      const k = x.today(), old = all().find(g => g.id === G.id) || all().find(g => g.z === G.z);
      if (old) { if (old.n !== G.n) delete old.c; Object.assign(old, { n: G.n, ok: k }); } else all().push({ id: uid(), z: G.z, n: G.n, d: k });
      save(); if (G.live) return live(); close(); render(); toast(G.id ? 'C’est noté.' : 'C’est noté. L’appli te proposera d’adapter tes séances.');
    },
    gnEnd: () => { const id = G.id; close(); undoable('Tant mieux. Tes séances reviennent à la normale.', () => { S().gene = all().filter(g => g.id !== id); }); },
    gnOp: d => { D.op = D.op === +d.k ? -1 : +d.k; redraw(); }, gnTo: d => { list()[+d.k].to = d.v; D.op = -1; redraw(); },
    gnGo: () => { keep(); D.ok(true); save(); }, gnAsIs: () => D.ok(false),
  };
  return {
    acts, ask,
    // Profil et réglages : la liste des gênes, ou un simple lien
    box: () => all().length ? `<section class="pan"><h2>Gênes</h2><ul>${all().map(g => `<li class="ag"><button data-a="gnEd" data-id="${g.id}"><span><b>${nm(g)}</b><span>${g.n === 2 ? 'Nette' : 'Légère'}, depuis le ${x.date(g.d)}</span></span>${ic('right')}</button></li>`).join('')}</ul>${btn('gnNew', 'En ajouter une', 'soft')}</section>` : btn('gnNew', 'Signaler une gêne ou une douleur', 'soft'),
    // Accueil : signaler une gêne, ou retrouver celle qui est notée
    link: () => { const l = all(); return l.length === 1 ? `<button class="lk" data-a="gnEd" data-id="${l[0].id}">Gêne : ${nm(l[0]).toLowerCase()}</button>` : l.length ? `<button class="lk" data-a="go" data-to="profil">${l.length} gênes</button>` : '<button class="lk" data-a="gnNew">Une gêne ?</button>'; },
    // Des nouvelles une fois par semaine
    note: k => { const g = GN.due(all(), k); return g && { ic: `<i class="sp fat">${ic('body')}</i>`, t: `${cap(GN.ZONES[g.z][1])} te gêne encore ?`, s: GN.long(g, k) ? 'Ça dure : pense à voir un médecin ou un kiné' : 'Réponds pour garder tes séances adaptées', a: 'gnEd', d: `data-id="${g.id}"` }; },
    mark: e => { const h = hits(e); return h.length ? ` · <i class="gn"><span class="vh">sollicite </span>${h.map(g => nm(g).toLowerCase()).join(' et ')}</i>` : ''; },
    // Fiche d'un exercice
    line: e => { const h = hits(e); if (!h.length) return ''; const o = GN.options(e, all(), x.exos(), { ...opt(), n: 3 }); return `<p class="sub"><span class="gn">Sollicite ${GN.zones(h)}.</span>${o.length ? ` À la place : ${o.map(i => `<button class="lk in" data-a="go" data-to="exo-${i.id}">${esc(i.name)}</button>`).join(', ')}.` : ''}</p>`; },
    // En tête du choix d'un remplaçant
    best: (id, has = []) => all().length && hits(exo(id)).length ? GN.options(exo(id), all(), x.exos(), { ...opt(), has }) : [], forTxt: () => GN.zones(all()),
    // Séance d'un autre sport : on prévient, sans remplacer
    sport: (sp, mine, name) => { const h = all().length ? GN.spHits(sp, all()) : []; if (!h.length) return ''; const o = [...new Set([...mine, 'velo', 'natation', 'marche'])].filter(i => i !== sp && GN.spKnown(i) && !GN.spHits(i, all()).length).slice(0, 2); return `<p class="sub"><span class="gn">Sollicite ${GN.zones(h)}.</span>${o.length ? ` Plus doux pour cette zone : ${o.map(name).join(' ou ')}.` : ''}</p>`; },
  };
}
