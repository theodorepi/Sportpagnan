// Écran de l'échauffement : une ligne au début d'une séance, puis les gestes, joués par la séance guidée (seances.js).
// Pendant ce temps S.run porte ech: 1 et la vraie séance attend dans S.run.suite. Rien n'est noté : ni séance, ni séries, ni muscles.
import * as EC from './echauffement.js';
import * as SQ from './seances.js';

export function echUI(x) {
  const { S, exo, ic, ico, esc, clock, save, render, route, say } = x;
  const cfg = () => EC.lireCfg(S().set.ech);
  const calc = v => EC.choisir(v.items ? EC.besoinMuscu(v.items, exo) : EC.besoinSport(v), { exo, gear: S().set.equip ? x.gear : null, gene: S().gene, vus: cfg().v });
  // eo : la proposition de cette séance a déjà été suivie ou laissée
  const froid = v => v.items ? !v.main && !v.go && !v.hold && !v.pace && !v.auto && !v.restEnd && !v.items.some(i => i.sets.some(s => s.ok)) : !v.ech && !v.done && !v.pausedAt && v.n === 0;
  const offre = v => {
    if (!v || v.eo || !froid(v)) return ''; const r = calc(v); if (!r) return ''; const t = `${!v.items && EC.estEch(v.b[0]) ? 'Me guider' : 'M’échauffer'}, ${r.min} min`;
    return cfg().n >= EC.DISCRET ? `<button class="lk ecp" data-a="ecGo">${t}</button>` : `<button class="eco" data-a="ecGo">${ic('play')}<span><b>${t}</b>${r.but ? `, ${esc(r.but)}` : ''}</span></button>`;
  };
  let cote = '';
  function lancer() {
    const s = S(), v = s.live || s.run; if (!v || v.ech) return; const r = calc(v); if (!r) return render(); const now = Date.now(); x.audio();
    s.set.ech = { n: 0, v: [...new Set([...r.st.map(g => g.x), ...cfg().v])].slice(0, 14) }; v.eo = 1;
    s.run = SQ.begin({ id: v.wo || v.tpl || 'ech', sp: v.items ? 'muscu' : v.sp, name: v.name, b: [{ r: 1, st: r.st }] }, now, { ech: 1, ...(v.ev && { ev: v.ev }), suite: v, av: v.items ? 0 : (now - v.from) / 1000 });
    s.live = null; cote = ''; save(); if (route()[0] === 'live') location.replace('#guide'); else { render(); scrollTo(0, 0); } x.runSay(s.run);
  }
  // Dernier geste fini, ou « Passer tout » : la séance reprend sa place
  function fin() {
    const s = S(), r = s.run, now = Date.now(), v = r?.suite; if (!r?.ech) return; if (r.pausedAt) SQ.pause(r, now);
    const bout = r.done || now, t = now - bout < 6e5 ? bout : now, ici = route()[0] === 'guide'; x.garde();
    if (v?.items) { v.start = t; s.live = v; s.run = null; } else s.run = v?.b ? EC.reprendre(v, r.av || 0, (bout - r.start - r.lost) / 1000, r.lost + t - bout, t) : null;
    save(); x.ring(); if (ici) { if (s.live) location.replace(`#live${route()[1] === 'geant' ? '-geant' : ''}`); else { render(); scrollTo(0, 0); } } else render();
    if (s.live) x.setSay(s.live); else if (s.run) x.runSay(s.run);
  }
  const c2 = (v, y) => !!y.c && ((v.pausedAt || Date.now()) - v.from) / 1000 >= y.v / 2, coteTxt = (v, y) => y.c ? c2(v, y) ? 'Deuxième côté' : 'Premier côté' : '';
  // À chaque battement : le changement de côté, et les propositions laissées de côté
  function tic() {
    const s = S(), r = s.run, v = s.live || r;
    if (r?.ech) { const y = r.b[0].st[r.n], k = `${r.n}${r.from}`; if (r.pausedAt || !y || !c2(r, y) || cote === k) return; cote = k; if ((Date.now() - r.from) / 1000 - y.v / 2 < 2) { say('Change de côté.'); x.beep([660, 660]); } const el = document.querySelector('#ecs'); if (el) el.textContent = coteTxt(r, y); return; }
    if (v && v.eo === undefined && (v.items ? v.items.some(i => i.sets.some(z => z.ok)) || v.go : v.n > 0)) { v.eo = 0; if (calc(v)) { const c = cfg(); s.set.ech = { ...c, n: c.n + 1 }; } save(); }
  }
  function vue(v) {
    const st = v.b[0].st, y = st[v.n], e = exo(y.x), nx = st[v.n + 1], left = Math.max(0, Math.ceil(y.v - ((v.pausedAt || Date.now()) - v.from) / 1000)); x.demo(y.x);
    return `<header class="top live">${ico('go', 'down', 'Réduire', 'data-to="aujourdhui"')}<h1>Échauffement<small>${v.n + 1} sur ${st.length}</small></h1>${x.voiceB()}<button class="lk" data-a="ecFin">Passer tout</button></header>
      ${x.boite(y.x)}<section class="ecv"><div><b class="ct" id="rt">${clock(left)}</b><p id="ecs">${coteTxt(v, y)}</p></div><i class="cb"><u id="rb" style="width:${left / y.v * 100}%"></u></i><h2>${esc(e.name)}</h2><p class="sub">${esc(e.cue)}</p></section>
      <div class="cc">${ico('runPrev', 'prev', 'Geste précédent')}<button class="cp" data-a="runPause" aria-label="${v.pausedAt ? 'Reprendre' : 'Mettre en pause'}">${ic(v.pausedAt ? 'play' : 'pause')}</button>${ico('runNext', 'nextp', 'Passer ce geste')}</div>
      <p class="sub cr">${v.pausedAt ? 'En pause' : nx ? `Ensuite : ${esc(nx.n)}` : 'Dernier geste, puis ta séance'}</p>`;
  }
  return { acts: { ecGo: lancer, ecFin: fin }, offre, vue, tic, fin };
}
