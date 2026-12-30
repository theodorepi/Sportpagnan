// Les tout premiers écrans : le choix des sports, « Ta première semaine », et la proposition de continuer. Règles dans premiere.js.
import { addDays, kdate } from './logic.js';
import * as P from './premiere.js';
import { hits, zones } from './gene.js';

// Les sports les plus courants d'abord : trois rangées, le reste à un appui
const COURANTS = ['running', 'marche', 'velo', 'natation', 'foot', 'tennis', 'rando', 'basket', 'volley', 'padel', 'boxe', 'yoga'];
const JOUR = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], LET = JOUR.map(j => j.slice(0, 3));

export function premiereUI(x) {
  const { S, head, btn, seg, esc, chip, ic, open, close, redraw, dur, today, undoable, go, uid, $ } = x;

  // ---------- Choix des sports
  let q = '', tous = false;
  const tuile = on => s => `<button data-a="spTog" data-v="${s.id}" aria-pressed="${on.includes(s.id)}">${chip(s.id)}<span>${esc(s.name)}</span></button>`, pk = (l, on) => `<div class="pk p4">${l.map(tuile(on)).join('')}</div>`;
  const listeSp = on => {
    const all = x.sportsAll(), by = id => all.find(s => s.id === id);
    if (q) { const l = x.chercher(q, all); return l.length ? pk(l, on) : '<p class="sub">Pas dans la liste.</p>' + btn('spNew', 'L’ajouter moi-même', 'soft'); }
    if (tous) return Object.entries(x.fams).map(([k, n]) => `<h2>${n}</h2>${pk(all.filter(s => (s.f || 'aut') === k), on)}`).join('') + btn('spNew', 'Ajouter un autre sport', 'soft');
    return pk([...on.filter(id => !COURANTS.includes(id)), ...COURANTS].map(by).filter(Boolean), on) + `<button class="lk" data-a="wsAll">Voir les ${x.nb} sports</button>`;
  };
  const sports = on => `<label class="find">${ic('search')}<input id="wsq" type="search" data-i="wsq" value="${esc(q)}" placeholder="Chercher un sport" aria-label="Chercher un sport" autocomplete="off"></label><div id="ws-l" class="wsl">${listeSp(on)}</div>`;

  // ---------- La semaine
  let C = null; // { m 'neuf' ou 'suite', n, g, club, from, l, o ligne ouverte, more, ed retouchée à la main }
  // Après 20 h, la première séance est pour demain
  const debut = () => addDays(today(), new Date().getHours() >= 20 ? 1 : 0);
  const jrs = f => [0, 1, 2, 3, 4, 5, 6].filter(d => f(addDays(C.from, d)));
  const base = () => ({ from: C.from, bloc: jrs(x.bloque), n: C.n, g: C.g, sports: x.sports(), club: C.club, gene: S().gene });
  const refaire = () => { C.o = -1; C.l = C.m === 'suite' ? P.suite(S(), C.from, C.more, jrs(x.bloque), jrs(x.pause)) : P.semaine(base()); };
  const neuf = () => { C = { m: 'neuf', n: 3, g: 'rien', club: {}, from: debut() }; refaire(); };
  const min = r => Math.max(1, Math.round(r.k === 't' ? x.mins(r.x) : r.k === 's' ? x.tot(r.x) : r.min)), nom = r => r.k === 'c' ? x.sp(r.sp).name : r.x.name, sol = r => r.k === 't' && r.x.cat === 'mob' ? 'mob' : r.sp;
  const date = d => addDays(C.from, d), wd = d => kdate(date(d)).getDay();
  const low = t => /^[A-Z]{2}/.test(t) ? t : t[0].toLowerCase() + t.slice(1), quoi = r => esc(r.k === 't' ? r.x.items.map(i => x.exo(i.ex).name).join(', ') : r.x.b.map(b => `${b.r > 1 ? `${b.r} fois ` : ''}${b.st.map(s => `${x.qty(s)} ${low(s.n)}`).join(b.r > 1 ? ' et ' : ', ')}`).join(', puis '));
  // Ce qui change d'une semaine à l'autre : les séries, ou l'effort le plus long
  const dose = r => { if (r.k === 't') { const n = Math.max(0, ...r.x.items.map(i => i.sets)); return r.x.circ || !n ? '' : `, ${n} ${n > 1 ? 'séries' : 'série'}`; } const st = r.x.b.flatMap(b => b.st), z = Math.max(...st.map(s => s.z)), m = st.filter(s => s.z === z).reduce((a, b) => b.v > a.v ? b : a), n = r.x.b.find(b => b.st.includes(m)).r; return st.length > 1 ? esc(`, ${low(m.n)} ${n > 1 && !st.some(s => s.n === m.n && s !== m) ? `${n} × ` : ''}${x.qty(m)}`) : ''; };
  const ligne = (r, n) => {
    const d = date(r.d), on = C.o === n, w = `<span><b>${esc(nom(r))}</b><span>${dur(min(r))}${r.k === 'c' ? ', ton entraînement' : C.m === 'suite' ? dose(r) : ''}</span></span>`;
    return `<li class="${on ? 'on' : ''}"><div class="dt"><span>${d === today() ? 'auj.' : JOUR[wd(r.d)].slice(0, 3)}</span><b>${kdate(d).getDate()}</b></div><div class="ag">${r.k === 'c' ? `<div>${chip(sol(r))}${w}</div>` : `<button data-a="psOpen" data-n="${n}" aria-expanded="${on}">${chip(sol(r))}${w}${ic(on ? 'up' : 'edit')}</button>`}</div>
      ${on ? `<div class="psx"><p class="sub">${quoi(r)}</p><div class="wrap jj" role="group" aria-label="Changer de jour">${[0, 1, 2, 3, 4, 5, 6].map(k => `<button data-a="psDay" data-d="${k}" aria-pressed="${k === r.d}" aria-label="${JOUR[wd(k)]}" ${C.l.some(z => z.k === 'c' && z.d === k) ? 'disabled' : ''}>${LET[wd(k)]}</button>`).join('')}</div><div class="two">${btn('psSwap', 'Remplacer', 'soft')}${btn('psDel', 'Retirer', 'soft')}</div></div>` : ''}</li>`;
  };
  // Plusieurs clubs : un seul à la fois, pour garder la semaine sous les yeux
  const jours = l => { const s = l.find(z => z.id === C.sp) || l[0]; return `<div class="fld">${l.length > 1 ? `Tes jours d’entraînement${x.chips('psSp', s.id, l.map(z => [z.id, z.name]))}` : `${esc(s.name)}, tes jours d’entraînement`}<div class="wrap jj">${[1, 2, 3, 4, 5, 6, 0].map(j => `<button data-a="psClub" data-sp="${s.id}" data-d="${j}" aria-pressed="${!!C.club[s.id]?.includes(j)}" aria-label="${JOUR[j]}">${LET[j]}</button>`).join('')}</div></div>`; };
  // La gêne n'abîme pas la séance gardée : au lancement, l'appli propose déjà de remplacer les exercices concernés
  const gene = () => { const h = [...new Set(C.l.flatMap(r => r.k === 't' ? r.x.items.flatMap(i => hits(x.exo(i.ex), S().gene)) : []))]; return h.length ? `<p class="sub">Des exercices sollicitent ${zones(h)}. Au lancement, l’appli te proposera de les remplacer.</p>` : ''; };
  const sheet = () => {
    const s2 = C.m === 'suite', cl = s2 ? [] : P.cours(x.sports());
    return head(s2 ? 'Ta semaine suivante' : 'Ta première semaine') + (s2 ? seg('psMore', C.more ? '1' : '', [['', 'La même'], ['1', 'Un peu plus']])
      : `<div class="fld">Jours de sport par semaine${seg('psN', String(C.n), [2, 3, 4, 5].map(n => [String(n), n]))}</div><div class="fld">Pour la muscu, tu as${seg('psG', C.g, P.LIEUX)}</div>${cl.length ? jours(cl) : ''}`) +
      (C.l.length ? `<ul class="days psl">${C.l.map(ligne).join('')}</ul>` : '<p class="sub">Aucune séance.</p>') +
      `${gene()}${s2 ? '' : '<p class="sub psw">Séances simples, d’après des repères de santé publique, non relues par un coach. Douleur, maladie, grossesse ou longue pause&nbsp;: demande d’abord un avis médical.</p>'}<div class="bar">${btn('psOk', 'Mettre dans mon calendrier', 'main', C.l.length ? '' : 'disabled')}</div>`;
  };
  // Des retouches faites à la main restent quand un réglage change
  const maj = o => {
    const l = C.l, av = C.ed && C.m === 'neuf' && P.semaine(base()); Object.assign(C, o); refaire();
    if (av) C.l = P.garder(l, av, C.l, C.g, jrs(x.bloque)); else C.ed = false; redraw();
  };

  // ---------- L'accueil vide : la semaine déjà composée en vignettes, puis trois séances à lancer tout de suite
  // Le premier sport qui se fait seul, sinon une marche : un sport de club ne se lance pas depuis son salon
  const seule = () => x.sports().flatMap(P.seuls)[0] || P.seq('marche');
  const vite = () => {
    const l = [P.force('rien', 0), P.mobilite()], e = seule();
    const row = (d, n, sub, a) => `<li class="ag"><button ${a}>${chip(d)}<span><b>${esc(n)}</b><span>${esc(sub)}</span></span></button><button class="icb playb" ${a} aria-label="Commencer ${esc(n)}">${ic('play')}</button></li>`;
    const tp = (t, k) => row(k ? 'mob' : 'muscu', t.name, `${dur(x.mins(t))}, sans matériel`, `data-a="psGo" data-v="${k}"`);
    return [tp(l[0], 0), row(e.sp, e.name, `${x.sp(e.sp).name} · ${dur(x.tot(e))}`, 'data-a="psGo" data-v="e"'), tp(l[1], 1)].join('');
  };
  const accueil = () => {
    const c = C, sp = x.sports(), cl = P.cours(sp).length; neuf(); const V = C; C = c; // une feuille ouverte garde ses choix
    return `<section class="now1 frst"><h2 class="lg">Ta première semaine</h2><p>Tu débutes ou tu reprends&nbsp;? Des séances simples, ${cl ? 'placées autour de tes entraînements' : 'avec des jours de repos'}.</p>
      <ol class="psv" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6].map(d => { const r = V.l.find(z => z.d === d); return `<li><span>${LET[kdate(addDays(V.from, d)).getDay()]}</span>${r ? chip(sol(r)) : '<i></i>'}</li>`; }).join('')}</ol>${btn('psNew', 'Préparer ma semaine', 'go')}</section>
    <section class="pan also psq"><h2>Ou une séance tout de suite</h2><ul>${vite()}</ul><div class="lks"><button class="lk" data-a="ppOpen">Propose-moi une séance</button><button class="lk" ${sp.length > 1 ? 'data-a="add"' : sp.length ? `data-a="log" data-v="${sp[0].id}"` : 'data-a="gym"'}>Noter une séance</button></div></section>`;
  };
  // Sur l'accueil ensuite : la suite quand la semaine est finie, ou un simple lien pour qui avait préféré une séance
  const barre = (k, nx) => {
    const s = S(), b = P.bilan(s, k);
    if (b) return `<section class="pan"><h2>Ta semaine suivante</h2><p class="sub">${b.n ? `${b.n} ${b.n < 2 ? 'séance faite' : 'séances faites'} sur ${b.of}. Refais la même, ou un peu plus.` : 'La dernière est passée sans séance. Replace-la quand tu veux.'}</p><div class="psb">${btn('psNext', 'Préparer la suite', 'soft')}${btn('psNo', 'Non merci', 'ghost')}</div></section>`;
    return !s.set.sem && !nx && !s.prog.length && !s.live && !s.run && x.acts().length < 3 ? '<button class="lk" data-a="psNew">Préparer ma semaine</button>' : '';
  };

  return { sports, accueil, barre, trouve: () => { if (q) { q = ''; tous = false; } }, oublie: () => { q = ''; tous = false; }, acts: {
    wsAll: () => { tous = true; x.render(); },
    psNew: () => { const k = JSON.stringify([debut(), S().sports, S().gene]); if (C?.m !== 'neuf' || C.k !== k) { neuf(); C.k = k; } open(sheet); }, psN: d => maj({ n: +d.v }), psG: d => maj({ g: d.v }),
    psSp: d => { C.sp = d.v; redraw(); }, psClub: d => { const l = C.club[d.sp] || [], j = +d.d; maj({ club: { ...C.club, [d.sp]: l.includes(j) ? l.filter(z => z !== j) : [...l, j] } }); },
    psOpen: d => { C.o = C.o === +d.n ? -1 : +d.n; redraw(); $('.psl .on')?.scrollIntoView({ block: 'center' }); }, psDel: () => { C.ed = true; C.l.splice(C.o, 1); C.o = -1; redraw(); },
    psDay: d => { C.ed = true; const r = C.l[C.o]; C.l = P.bouger(C.l, C.o, +d.d); C.o = C.l.indexOf(r); redraw(); },
    // Une autre séance à la même place, en faisant le tour de ce qui convient
    psSwap: () => { C.ed = true; const r = C.l[C.o], l = P.autres({ ...base(), g: C.g }), i = l.findIndex(z => nom(z) === nom(r) && z.sp === r.sp); C.l[C.o] = { ...l[(i + 1) % l.length], d: r.d }; redraw(); },
    psMore: d => maj({ more: d.v === '1' }),
    psNext: () => { const s = S(), f = addDays(s.set.sem.f, 7), t = debut(); C = { m: 'suite', from: f > t ? f : t, g: P.LIEUX.some(l => l[0] === s.set.sem.g) ? s.set.sem.g : 'rien', n: 3, club: {}, more: false }; refaire(); open(sheet); },
    psNo: () => undoable('C’est noté.', () => { S().set.sem = { ...S().set.sem, no: 1 }; }),
    psOk: () => {
      if (!C?.l.length) return; if (C.from < today()) return maj({ from: debut() }); const c = C, f = date(c.l[0].d), un = c.l.some(r => date(r.d) === today()); C = null; close();
      undoable(un ? 'Ta semaine est prête.' : `Ta semaine est prête. Première séance ${f === addDays(today(), 1) ? 'demain' : JOUR[kdate(f).getDay()]}.`, () => {
        const s = S(); P.poser(s, c.l, c.from, uid, min); s.set.sem = { f: c.from, g: c.g };
        // « Propose-moi » repart de la même réponse
        if (c.m === 'neuf') { s.set.prop = { min: 30, sans: c.g === 'rien' }; if (c.g === 'halteres' && !s.set.equip) s.set.equip = ['halteres', 'banc', 'mur']; }
      }); go('aujourdhui'); scrollTo(0, 0);
    },
    psGo: d => { const s = S(); if (d.v === 'e') return x.runSeq({ k: 'type', q: seule() }); const t = d.v === '1' ? P.mobilite() : P.force('rien', 0), o = s.tpls.find(z => z.id === t.id) || t; if (o === t) s.tpls.push(t); x.runTpl({ id: o.id, t: o }); },
  }, saisie: { wsq: el => { q = el.value.trim(); $('#ws-l').innerHTML = listeSp(x.choisis()); } } };
}
