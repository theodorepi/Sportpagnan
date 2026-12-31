// « M'échauffer, 5 min » : choisit des gestes de js/exos.js pour préparer une séance. Règles fixes, aucun accès à l'écran.
// Que des gestes en mouvement, aucun étirement tenu. Le choix des gestes, leur ordre et leur durée sont ceux de l'appli, voir README.md pour les sources.
import { hits, loadOf } from './gene.js';
import { musclesOf } from './muscles.js';

// Zones à préparer. Les lettres sont celles de gene.js, réduites à ce qu'un geste sait préparer
const NOMS = { e: 'épaules', t: 'haut du dos', p: 'poignets', b: 'tronc', h: 'hanches', i: 'cuisses', g: 'genoux', k: 'chevilles' };
const VERS = { u: 'p', q: 'g', m: 'k' }; // coude, avant de cuisse et mollet se préparent avec l'articulation voisine
const MUSCLE = { fessiers: 'h', 'fléchisseurs': 'h', adducteurs: 'h', ischios: 'i', mollets: 'k', abdos: 'b', obliques: 'b', lombaires: 'b', dorsaux: 't', 'trapèzes': 't', pectoraux: 'e', 'épaules': 'e' };

// Un geste : identifiant, zones préparées (0 à 3), position (d debout, q à quatre pattes, s au sol), options
// torsion : une seule par échauffement, elles se ressemblent.
// mains : debout, mais finit les mains au sol. c : un côté puis l'autre, à mi-temps. dehors : possible sur un terrain ou une piste. saut : seulement avant de sauter ou de sprinter. sport : pas avant la muscu.
const lire = z => Object.fromEntries(z.match(/[a-z]\d/g).map(x => [x[0], +x[1]]));
const G = (id, z, pos, opt = '') => ({ id, z: lire(z), pos, ...Object.fromEntries(opt.split(' ').filter(Boolean).map(o => [o, 1])) });
export const GESTES = {
  // Mettre tout le corps en route
  route: [
    G('squat-au-poids-du-corps', 'g3h2k1', 'd', 'dehors'), G('inchworm', 'i2e2p1b1', 'd', 'mains'), G('fente-laterale-dynamique', 'h3g2k1', 'd', 'dehors'),
    G('pas-chasses-rapides', 'k2h2g1', 'd', 'dehors saut sport'), G('appuis-rapides-sur-place', 'k3g1', 'd', 'dehors saut'),
  ],
  // Gagner en amplitude, sans tenir la position
  mobile: [
    G('rotations-controlees-d-epaule', 'e3', 'd', 'c dehors'), G('dislocations-d-epaules', 'e3t1', 'd'), G('glisses-au-mur', 'e3t1', 'd'),
    G('rotations-thoraciques-a-quatre-pattes', 't3e1', 'q', 'c torsion'), G('passe-sous-le-corps', 't3e1', 'q', 'c torsion'), G('livre-ouvert', 't3e1', 's', 'c torsion'), G('extension-thoracique-au-rouleau', 't3', 's'), G('chat-vache', 't2b2', 'q'),
    G('world-s-greatest-stretch', 'h3t2i1', 'd', 'c dehors'), G('90-90', 'h3', 's'), G('squat-profond-avec-rotation', 'h2k2g1t1', 'd', 'dehors'), G('rotations-controlees-de-hanche', 'h3', 'd', 'c dehors'),
    G('balances-de-jambe-avant-arriere', 'i3h2', 'd', 'c dehors appui'), G('balances-de-jambe-lateraux', 'h3i1', 'd', 'c dehors appui'),
    G('genou-au-mur', 'k3', 'd', 'c'), G('cercles-de-chevilles', 'k2', 'd', 'c dehors'), G('mobilite-des-poignets', 'p3', 'q'),
  ],
  // Réveiller les muscles qui vont tenir et pousser
  actif: [
    G('ecartes-a-l-elastique', 'e2t2', 'd'), G('rotation-externe-a-l-elastique', 'e3', 'd', 'c'), G('pompes-scapulaires', 'e3p1t1', 'q', 'dehors'), G('tractions-scapulaires', 't3e1p1', 'd'),
    G('pont-fessier', 'h2i2', 's'), G('marche-laterale-a-l-elastique', 'h2g2', 'd'), G('dead-bug', 'b3', 's'), G('bird-dog', 'b3h1', 'q'), G('marche-de-l-ours', 'b2e2p2', 'q', 'dehors sport'),
    G('releves-de-pointe-au-mur', 'k2', 'd'),
  ],
  final: [G('pogo-jumps', 'k3', 'd', 'dehors saut')],
};
// Noms du catalogue peu parlants quand on découvre le geste, affichés et dits par la voix
export const CLAIR = { inchworm: 'Planche en marchant sur les mains', 'world-s-greatest-stretch': 'Grande fente, un bras vers le ciel', '90-90': 'Assis, genoux d’un côté à l’autre', 'dead-bug': 'Sur le dos, bras et jambe opposés', 'bird-dog': 'À quatre pattes, bras et jambe opposés', 'glisses-au-mur': 'Bras qui glissent au mur', 'pogo-jumps': 'Petits rebonds de chevilles' };
const tous = Object.values(GESTES).flat();

// Sports où ça vaut la peine : ce que la séance va demander, estimé à la main. + : on y saute ou on y sprinte. * : souvent dehors, donc rien au sol ni au mur.
const SPORTS = Object.fromEntries(`volley+ e3k3h2t2g2 basket+ k3h2g3e1t1 hand+ e3k2h2t2g2 badminton+ k3h3g2e2p1 squash+ k3h3g2e1t1 escrime+ h3k2g3e1
beach+* e3k3h2t2g2 foot+* h3i3k2g2 rugby+* h3e2i2t1k2g2 tennis+* e2h3k2t2p1g2 padel+* e2h2k2t2p1g2 pickle* e1h2k2g2t1 athle+* h3i3k3g2 running+* h3i3k3g2 trail+* h3i3k3g2
boxe e3t2k2h2b1p1 muay h3e2t2k2i1b1 karate h3i2e2t1k2 martial h3e2t2k1b1 judo h3e2t2p2b2 jjb h3t2e2p1b2 lutte h3e2t2b2p1k1 mma h3e2t2b1k1
escalade e3p3t2h2b1 crossfit h3e3t2g2k1p1 hyrox+ h3g2k2e1b1 hiit+ g2h2k2e2p1 gym e3p3h2t2b1i1`.split(/\s+/).flatMap((x, i, l) => i % 2 ? [] : [[x.replace(/[+*]/g, ''), { z: lire(l[i + 1]), saut: x.includes('+'), dehors: x.includes('*') }]]));

// Ce que les exercices vont solliciter, les deux premiers comptant double : ils arrivent à froid. Le coude suit l'épaule, et le tronc compte à moitié : tout exercice debout le sollicite
export function besoinMuscu(items, exo) {
  const l = items.map(i => exo(i.ex)).filter(e => !e.gone); if (!l.length || l.filter(e => ['mob', 'prev'].includes(e.cat)).length * 2 > l.length) return null; // une séance de mobilité n'a pas besoin de ça
  const z = {}, add = (k, v) => { if (k === 'u') return; k = VERS[k] || k; if (NOMS[k]) z[k] = (z[k] || 0) + (k === 'b' ? v / 2 : v); };
  l.forEach((e, n) => { const w = n < 2 ? 2 : 1; for (const [k, v] of Object.entries(loadOf(e))) add(k, v * w); musclesOf(e).fort.forEach(m => { add(MUSCLE[m], w); if (MUSCLE[m] === 'e') add('t', w / 2); }); }); // pousser demande aussi un haut du dos mobile
  return { z, saut: l.some(e => ['Détente', 'Pliométrie', 'Appuis et vitesse'].includes(e.group)), eux: l };
}
// Course : seulement si la séance contient du très vite. Un footing est déjà un échauffement.
export function besoinSport(run) {
  const s = Object.hasOwn(SPORTS, run.sp) && SPORTS[run.sp]; if (!s || /approche/i.test(run.b[0]?.st[0]?.n)) return null; // d'abord marcher jusqu'à la falaise
  const z = run.b.flatMap(b => b.st.map(x => x.z)), max = Math.max(0, ...z);
  return max < (['running', 'trail'].includes(run.sp) ? 4 : 2) ? null : { ...s, sport: true, eux: [] };
}

// o : exo(id), gear(exo) ou null si la personne n'a rien indiqué, gene, vus (gestes des dernières fois, les plus récents d'abord)
export function choisir(b, o) {
  if (!b) return null; const vus = o.vus || [], z = { ...b.z }, eux = new Set(b.eux.flatMap(e => e.equip)), deja = new Set(b.eux.map(e => e.id));
  (o.gene || []).forEach(g => { delete z[VERS[g.z] || g.z]; }); // rien ne vise une zone gênée
  const max = Math.max(1, ...Object.values(z)); for (const k in z) z[k] /= max;
  // Matériel non renseigné : un mur, ou ce que la séance utilise déjà
  const mat = e => o.gear ? o.gear(e) : e.equip.every(q => q === 'mur' || eux.has(q));
  const ok = g => { const e = o.exo(g.id); return !e.gone && !deja.has(g.id) && (g.appui || mat(e)) && !hits(e, o.gene || []).length && (!b.dehors || g.dehors) && (!g.saut || b.saut) && (!g.sport || b.sport); };
  const but0 = { ...z }, utile = g => Object.entries(g.z).some(([k, v]) => v === Math.max(...Object.values(g.z)) && but0[k] > .35); // le premier rôle du geste doit servir à la séance
  const pris = [], prendre = (l, n) => {
    for (; n > 0; n--) {
      const note = g => Object.entries(g.z).reduce((s, [k, v]) => s + (z[k] || 0) * v, .3) * (vus.slice(0, 7).includes(g.id) ? .45 : vus.includes(g.id) ? .75 : 1);
      const g = l.filter(x => ok(x) && !pris.includes(x) && (GESTES.route.includes(x) || utile(x)) && !(x.torsion && pris.some(p => p.torsion))).map(x => [x, note(x)]).sort((x, y) => y[1] - x[1])[0]; if (!g) return;
      pris.push(g[0]); for (const [k, v] of Object.entries(g[0].z)) if (z[k]) z[k] *= 1 - v * .22; // une zone préparée laisse la place aux autres
    }
  };
  const [vif, calme] = [true, false].map(s => GESTES.route.filter(g => !!g.saut === s));
  prendre(calme, 1); prendre(b.saut ? vif : calme, 1); prendre(GESTES.mobile, 3); if (b.saut) prendre(GESTES.final, 1); prendre(GESTES.actif, 7 - pris.length);
  if (pris.length < 7) prendre(GESTES.mobile, 7 - pris.length);
  if (pris.length < 4) return null;
  // On ne descend au sol qu'une fois : debout, puis à quatre pattes, puis au sol, puis debout. Le plus vif à la fin, une fois chaud
  const rang = g => calme.includes(g) ? g.mains ? .5 : 0 : vif.includes(g) ? 4.5 : GESTES.final.includes(g) ? 5 : { q: 1, s: 2, d: 3 }[g.pos] + (g.pos === 'd' && GESTES.actif.includes(g) ? 1 : 0);
  const st = pris.map((g, i) => [g, i]).sort((x, y) => rang(x[0]) - rang(y[0]) || x[1] - y[1]).map(([g]) => ({ n: CLAIR[g.id] || o.exo(g.id).name, u: 't', v: g.saut ? 20 : g.c ? 50 : 40, z: 2, x: g.id, ...(g.c && { c: 1 }) }));
  const but = Object.entries(b.z).filter(([k]) => pris.some(g => g.z[k]) && !(o.gene || []).some(g => (VERS[g.z] || g.z) === k)).sort((x, y) => y[1] - x[1]);
  const haut = Math.max(0, ...but.filter(([k]) => 'etp'.includes(k)).map(x => x[1])), bas = Math.max(0, ...but.filter(([k]) => 'higk'.includes(k)).map(x => x[1])); // full body
  return { st, min: Math.max(1, Math.round(st.reduce((s, x) => s + x.v, 0) / 60)), but: !b.sport && Math.min(haut, bas) > .6 * Math.max(haut, bas) ? 'tout le corps' : but.slice(0, 2).map(([k]) => NOMS[k]).join(' et ') };
}

// Réglage gardé : n fois de suite où la proposition a été laissée de côté, v gestes des deux dernières fois
export const lireCfg = c => ({ n: Number.isInteger(c?.n) && c.n > 0 ? Math.min(99, c.n) : 0, v: Array.isArray(c?.v) ? c.v.filter(x => tous.some(g => g.id === x)).slice(0, 14) : [] });
export const DISCRET = 3;

// Une séance de sport commence souvent par un temps d'échauffement : les gestes sont pris dessus, le reste est gardé
export const estEch = b => b?.r === 1 && b.st[0]?.u === 't' && /échauffement|mise en (route|jambes)|corde/i.test(b.st[0].n);
// run : séance mise de côté. avant : secondes déjà passées sur sa première étape. fait : secondes de gestes. perdu : pauses (ms). t : départ de la suite
export function reprendre(run, avant, fait, perdu, t) {
  run.n = 0; run.laps = []; run.ok = run.ko = 0; run.pausedAt = 0; run.from = t;
  if (!estEch(run.b[0])) { run.start = t; run.lost = 0; return run; } // rien de prévu pour ça : la séance commence après
  run.lost += perdu; const st = run.b[0].st, reste = Math.round(st[0].v - avant - fait);
  if (reste >= 60 || run.b.length + st.length < 3) st[0].v = Math.max(30, reste); else { st.shift(); if (!st.length) run.b.shift(); }
  return run;
}
