// Écran « Propose-moi une séance ». Une proposition est affichée tout de suite : le temps et le matériel se corrigent, rien n'est à remplir.
import { TEMPS, propose, tempsDe } from './propose.js';

export function proposeUI(x) {
  const { S, head, btn, seg, esc, chip, ic, open, redraw, dur, save, today } = x;
  let r = null, n = 0;
  // Dernier choix gardé dans les réglages ; sinon le temps habituel, et pour une toute première séance 30 minutes sans matériel
  const cfg = () => { const c = S().set.prop || {}; return { min: TEMPS.includes(c.min) ? c.min : x.acts().length ? tempsDe(x.acts()) : 30, sans: typeof c.sans === 'boolean' ? c.sans : !x.acts().length }; };
  const calc = () => { const c = cfg(), s = S(); n = 0; r = propose({ today: today(), acts: x.acts(), tpls: s.tpls, seqs: s.seqs, sports: x.sports(), plan: s.plan, events: s.events, mat: s.mat, gene: s.gene, exo: x.exo, exos: x.exos(), recent: x.recent(), sans: c.sans, min: c.min, item: x.item, pace: x.pace, gear: e => c.sans ? e.equip.every(q => q === 'mur') : x.gear(e) }); };
  const sheet = () => {
    const c = cfg(), p = r.list[n];
    const rows = p && (p.q ? x.seqRows(p.q) : p.t.items.map(i => [x.exo(i.ex).name, x.itemTxt(p.t, i)])), plus = rows ? rows.length - 4 : 0;
    return head('Propose-moi une séance') + `<div class="fld"><span class="vh">Temps</span>${seg('ppMin', String(c.min), TEMPS.map(m => [String(m), m < 60 ? `${m} min` : dur(m).replace(' h 00', ' h')]))}${seg('ppMat', c.sans ? '1' : '', [['', 'Avec matériel'], ['1', 'Sans matériel']])}</div>` +
      (p ? `<div class="ppo" aria-live="polite"><div class="pph">${chip(p.sp)}<div><h3>${esc(p.name)}</h3><p class="sub">${esc(p.nom)}, ${p.k === 'mes' || p.t && !p.t.circ ? 'environ ' : ''}${dur(p.min)}</p></div></div>
        <ul class="ppw">${p.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
        <ul class="xo">${rows.slice(0, plus > 1 ? 4 : 5).map(([a, b]) => `<li><span>${esc(a)}</span><span>${esc(b)}</span></li>`).join('')}</ul>${plus > 1 ? `<p class="sub">et ${plus} autres</p>` : ''}</div>`
        : `<div class="ppo"><h3>Rien ne convient</h3><p>${r.tete ? esc(r.tete) : 'Essaie avec un autre temps ou plus de matériel.'}</p></div>`) +
      `<button class="lk qt" data-a="choose">Choisir moi-même</button>${p ? `<div class="bar">${r.list.length > 1 ? btn('ppNext', 'Une autre', 'soft') : ''}${btn('ppGo', `${ic('play')}Commencer`, 'go')}</div>` : ''}`;
  };
  const set = o => { S().set.prop = { ...cfg(), ...o }; save(); calc(); redraw(); };
  return { acts: {
    ppOpen: () => { calc(); open(sheet); },
    ppMin: d => set({ min: +d.v }), ppMat: d => set({ sans: d.v === '1' }),
    ppNext: () => { n = (n + 1) % r.list.length; redraw(); },
    ppGo: () => { const p = r.list[n]; p.q ? x.runSeq(p) : x.runTpl(p); },
  } };
}
