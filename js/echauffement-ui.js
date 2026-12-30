// Écran de l'échauffement : une ligne au début d'une séance, puis les gestes, joués par la séance guidée (seances.js).
// Pendant ce temps S.run porte ech: 1 et la vraie séance attend dans S.run.suite. Rien n'est noté : ni séance, ni séries, ni muscles.
import * as EC from './echauffement.js';
import * as SQ from './seances.js';

export function echUI(x) {
  const { S, exo, head, btn, open, close, ic, ico, esc, clock, save, render, route, say } = x;
  const cfg = () => EC.lireCfg(S().set.ech);
  const calc = v => EC.choisir(v.items ? EC.besoinMuscu(v.items, exo) : EC.besoinSport(v), { exo, gear: S().set.equip ? x.gear : null, gene: S().gene, vus: cfg().v });
  // eo : la proposition de cette séance a déjà été suivie ou laissée
  const froid = v => v.items ? !v.main && !v.go && !v.hold && !v.pace && !v.auto && !v.restEnd && !v.items.some(i => [...i.sets, ...(i.p || [])].some(s => s.ok || s.re)) : !v.ech && !v.done && !v.pausedAt && v.n === 0;
  let aff = 0; // début de la séance où la proposition a vraiment été montrée : seule celle-là compte comme laissée de côté
  const offre = v => {
    if (!v || v.eo || !froid(v)) return ''; const r = calc(v); if (!r) return ''; const t = `${!v.items && EC.estEch(v.b[0]) ? 'Me guider' : 'M’échauffer'}, ${r.min} min`; aff = v.start;
    return cfg().n >= EC.DISCRET ? `<button class="lk ecp" data-a="ecGo">${t}</button>` : `<button class="eco" data-a="ecGo">${ic('play')}<span><b>${t}</b>${r.but ? `, ${esc(r.but)}` : ''}</span></button>`;
  };
  // En muscu, une seule ligne à la fois, à l'endroit des séries légères : leg les propose déjà. Quand les deux existent, la ligne ouvre le choix
  const ligne = (v, leg) => {
    const r = !v.eo && froid(v) && cfg().n < EC.DISCRET && calc(v); if (!r) return leg.length ? x.leger(leg) : ''; aff = v.start;
    return leg.length ? `<button class="adv" data-a="ecOpen"><span>M’échauffer</span>${ic('right')}</button>` : `<button class="adv" data-a="ecGo"><span class="ec1">M’échauffer, ${r.min} min${r.but ? ` : ${esc(r.but)}` : ''}</span>${ic('play')}</button>`;
  };
  const choix = () => { const v = S().live, r = v && calc(v), l = v ? x.legers() : []; if (!r) return head('M’échauffer') + btn('close', 'Fermer', 'soft');
    return head('M’échauffer') + `<ul class="rows ecc"><li><button data-a="ecGo">${ic('play')}<b>${r.min} minutes de gestes guidés</b><span>${r.but ? `${esc(r.but[0].toUpperCase() + r.but.slice(1))}, chaque` : 'Chaque'} geste montré en 3D</span></button></li>${l.length ? `<li><button data-a="ecLeg">${ic('plus')}<b>Séries légères</b><span>${x.legTxt(l)}, avant tes séries</span></button></li>` : ''}</ul>${l.length ? '<p class="sub">Pour faire les deux, commence par les gestes.</p>' : ''}`; };
  // Ligne laissée de côté trois fois : l'échauffement reste dans les actions de l'exercice
  const menu = v => { const r = cfg().n >= EC.DISCRET && !v.eo && froid(v) && calc(v); return r ? btn('ecGo', `M’échauffer, ${r.min} min`, 'soft') : ''; };
  let cote = '';
  function lancer() {
    const s = S(), v = s.live || s.run; if (!v || v.ech) return; const r = calc(v); close(); if (!r) return render(); const now = Date.now(); x.audio();
    s.set.ech = { n: 0, v: [...new Set([...r.st.map(g => g.x), ...cfg().v])].slice(0, 14) }; v.eo = 1;
    s.run = SQ.begin({ id: v.wo || v.tpl || 'ech', sp: v.items ? 'muscu' : v.sp, name: v.name, b: [{ r: 1, st: r.st }] }, now, { ech: 1, ...(v.ev && { ev: v.ev }), suite: v, av: v.items ? 0 : (now - v.from) / 1000 });
    s.live = null; cote = ''; save(); if (route()[0] === 'live') location.replace('#guide'); else { render(); scrollTo(0, 0); } x.runSay(s.run);
  }
  // Dernier geste fini, ou « Passer tout » : la séance reprend sa place
  function fin() {
    const s = S(), r = s.run, now = Date.now(), v = r?.suite; if (!r?.ech) return; if (r.pausedAt) SQ.pause(r, now);
    const bout = r.done || now, t = now - bout < 6e5 ? bout : now, ici = route()[0] === 'guide'; x.garde();
    if (v?.items) { v.start = t; s.live = v; s.run = null; } else s.run = v?.b ? EC.reprendre(v, r.av || 0, (bout - r.start - r.lost) / 1000, r.lost + t - bout, t) : null;
    save(); x.ring(); if (ici) { if (s.live) location.replace('#live'); else { render(); scrollTo(0, 0); } } else render();
    if (s.live) x.setSay(s.live); else if (s.run) x.runSay(s.run);
  }
  const c2 = (v, y) => !!y.c && ((v.pausedAt || Date.now()) - v.from) / 1000 >= y.v / 2, coteTxt = (v, y) => y.c ? c2(v, y) ? 'Deuxième côté' : 'Premier côté' : '';
  // À chaque battement : le changement de côté, et les propositions laissées de côté
  function tic() {
    const s = S(), r = s.run, v = s.live || r;
    if (r?.ech) { const y = r.b[0].st[r.n], k = `${r.n}${r.from}`; if (r.pausedAt || !y || !c2(r, y) || cote === k) return; cote = k; if ((Date.now() - r.from) / 1000 - y.v / 2 < 2) { say('Change de côté.'); x.beep([660, 660]); } const el = document.querySelector('#ecs'); if (el) el.textContent = coteTxt(r, y); return; }
    if (v && v.eo === undefined && (v.items ? v.items.some(i => i.sets.some(z => z.ok)) || v.go : v.n > 0)) { v.eo = 0; if (aff === v.start && calc(v)) { const c = cfg(); s.set.ech = { ...c, n: c.n + 1 }; } save(); }
  }
  function vue(v) {
    const st = v.b[0].st, y = st[v.n], e = exo(y.x), nx = st[v.n + 1], left = Math.max(0, Math.ceil(y.v - ((v.pausedAt || Date.now()) - v.from) / 1000)); x.demo(y.x);
    return `<header class="top live">${ico('go', 'down', 'Réduire', 'data-to="aujourdhui"')}<h1>Échauffement<small>${v.n + 1} sur ${st.length}</small></h1>${x.voiceB()}<button class="lk" data-a="ecFin">Passer tout</button></header>
      ${x.boite(y.x)}<section class="ecv"><div><b class="ct" id="rt">${clock(left)}</b><p id="ecs">${coteTxt(v, y)}</p></div><i class="cb"><u id="rb" style="width:${left / y.v * 100}%"></u></i><h2>${esc(y.n)}</h2><p class="sub">${esc(e.cue)}</p></section>
      <div class="cc">${ico('runPrev', 'prev', 'Geste précédent')}<button class="cp" data-a="runPause" aria-label="${v.pausedAt ? 'Reprendre' : 'Mettre en pause'}">${ic(v.pausedAt ? 'play' : 'pause')}</button>${ico('runNext', 'nextp', 'Passer ce geste')}</div>
      <p class="sub cr">${v.pausedAt ? 'En pause' : nx ? `Ensuite : ${esc(nx.n)}` : 'Dernier geste, puis ta séance'}</p>`;
  }
  return { acts: { ecGo: lancer, ecFin: fin, ecOpen: () => open(choix), ecLeg: () => { const c = cfg(); S().live.eo = 1; S().set.ech = { ...c, n: c.n + 1 }; /* qui ne prend que les séries légères les retrouve en un appui */ close(); x.ajoute(); } }, offre, ligne, menu, vue, tic, fin };
}
