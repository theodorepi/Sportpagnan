// Sports proposés. k : « club » (entraînements et rencontres), « dist » (sorties avec distance et durée), « temps » (durée seule).
// g : nom d'une rencontre ou d'une course ; pace : min/km, km/h ou min/100 m ; m : distance saisie en mètres ; up : dénivelé.
export const SPORTS = [
  { id: 'volley', f: 'col', name: 'Volley', k: 'club', g: 'Match', min: 120 },
  { id: 'beach', f: 'col', name: 'Beach-volley', k: 'club', g: 'Tournoi', min: 120 },
  { id: 'foot', f: 'col', name: 'Foot', k: 'club', g: 'Match', min: 90 },
  { id: 'basket', f: 'col', name: 'Basket', k: 'club', g: 'Match', min: 90 },
  { id: 'hand', f: 'col', name: 'Handball', k: 'club', g: 'Match', min: 90 },
  { id: 'rugby', f: 'col', name: 'Rugby', k: 'club', g: 'Match', min: 90 },
  { id: 'hockey', f: 'col', name: 'Hockey', k: 'club', g: 'Match', min: 90 },
  { id: 'tennis', f: 'raq', name: 'Tennis', k: 'club', g: 'Match', min: 90 },
  { id: 'padel', f: 'raq', name: 'Padel', k: 'club', g: 'Match', min: 90 },
  { id: 'badminton', f: 'raq', name: 'Badminton', k: 'club', g: 'Match', min: 90 },
  { id: 'ping', f: 'raq', name: 'Tennis de table', k: 'club', g: 'Match', min: 90 },
  { id: 'martial', f: 'com', name: 'Arts martiaux', k: 'club', g: 'Compétition', min: 90 },
  { id: 'boxe', f: 'com', name: 'Boxe', k: 'club', g: 'Combat', min: 90 },
  { id: 'running', f: 'end', name: 'Running', k: 'dist', g: 'Course', pace: 'km', up: true, min: 45 },
  { id: 'velo', f: 'end', name: 'Vélo', k: 'dist', g: 'Course', pace: 'h', up: true, min: 90 },
  { id: 'natation', f: 'end', name: 'Natation', k: 'dist', g: 'Compétition', pace: '100', m: true, min: 45 },
  { id: 'rando', f: 'end', name: 'Randonnée', k: 'dist', g: 'Épreuve', pace: 'h', up: true, min: 180 },
  { id: 'marche', f: 'end', name: 'Marche', k: 'dist', g: 'Épreuve', pace: 'h', up: true, min: 45 },
  { id: 'rameur', f: 'end', name: 'Rameur et aviron', k: 'dist', g: 'Course', pace: 'h', min: 30 },
  { id: 'ski', f: 'end', name: 'Ski', k: 'dist', g: 'Course', pace: 'h', up: true, min: 180 },
  { id: 'escalade', f: 'aut', mark: 'Meilleure cotation', nb: 'Réussis', name: 'Escalade', k: 'temps', g: 'Compétition', min: 90 },
  { id: 'yoga', f: 'aut', name: 'Yoga et pilates', k: 'temps', g: 'Compétition', min: 60 },
  { id: 'danse', f: 'aut', name: 'Danse', k: 'temps', g: 'Concours', min: 60 },
  { id: 'crossfit', f: 'sal', name: 'CrossFit', k: 'temps', g: 'Compétition', min: 60, mark: 'Résultat du WOD', hint: '12:40 ou 8 tours' },
  { id: 'hyrox', f: 'sal', name: 'Hyrox', k: 'temps', g: 'Course', min: 75, mark: 'Temps', hint: '1:18:30' },
  { id: 'hiit', f: 'sal', name: 'HIIT', k: 'temps', g: 'Compétition', min: 30 },
  { id: 'corde', f: 'sal', name: 'Corde à sauter', k: 'temps', g: 'Compétition', min: 20, mark: 'Plus longue série', hint: '120 sauts' },
  { id: 'elliptique', f: 'sal', name: 'Elliptique', k: 'temps', g: 'Compétition', min: 40 },
  { id: 'trail', f: 'end', name: 'Trail', k: 'dist', g: 'Course', pace: 'km', up: true, min: 75 },
  { id: 'triathlon', f: 'end', name: 'Triathlon', k: 'dist', g: 'Course', pace: 'h', min: 90 },
  { id: 'vtt', f: 'end', name: 'VTT', k: 'dist', g: 'Course', pace: 'h', up: true, min: 90 },
  { id: 'ht', f: 'end', name: 'Home-trainer', k: 'dist', g: 'Course', pace: 'h', min: 60 },
  { id: 'judo', f: 'com', name: 'Judo', k: 'club', g: 'Compétition', min: 90 },
  { id: 'jjb', f: 'com', name: 'Jiu-jitsu brésilien', k: 'club', g: 'Compétition', min: 90 },
  { id: 'mma', f: 'com', name: 'MMA', k: 'club', g: 'Combat', min: 90 },
  { id: 'muay', f: 'com', name: 'Muay-thaï', k: 'club', g: 'Combat', min: 90 },
  { id: 'karate', f: 'com', name: 'Karaté', k: 'club', g: 'Compétition', min: 90 },
  { id: 'lutte', f: 'com', name: 'Lutte', k: 'club', g: 'Compétition', min: 90 },
  { id: 'squash', f: 'raq', name: 'Squash', k: 'club', g: 'Match', min: 60 },
  { id: 'pickle', f: 'raq', name: 'Pickleball', k: 'club', g: 'Match', min: 90 },
  { id: 'golf', f: 'pre', name: 'Golf', k: 'temps', g: 'Compétition', min: 120, mark: 'Score', hint: '92 ou +20' },
  { id: 'arc', f: 'pre', name: 'Tir à l’arc', k: 'temps', g: 'Compétition', min: 90, mark: 'Score', hint: '265 sur 300' },
  { id: 'petanque', f: 'pre', name: 'Pétanque', k: 'club', g: 'Partie', min: 90 },
  { id: 'escrime', f: 'pre', name: 'Escrime', k: 'club', g: 'Compétition', min: 90 },
  { id: 'gym', f: 'pre', name: 'Gymnastique', k: 'temps', g: 'Compétition', min: 90, mark: 'Note', hint: '12,4' },
  { id: 'athle', f: 'pre', name: 'Athlétisme', k: 'temps', g: 'Compétition', min: 90, mark: 'Performance', hint: '100 m en 12,4 s' },
  { id: 'equitation', f: 'pre', name: 'Équitation', k: 'temps', g: 'Concours', min: 60 },
];
// f : famille, pour s'y retrouver dans la liste ; mark et nb : résultat propre au sport ; hint : exemple
export const FAMS = { end: 'Endurance', col: 'Collectifs', raq: 'Raquettes', com: 'Combat', sal: 'Salle et cardio', pre: 'Précision et technique', aut: 'Autres' };

// Type d'activité écrit par Strava, Garmin ou une montre, en français ou en anglais. L'ordre compte : « ski de randonnée » est du ski.
const GYM = /weight|poids|muscul|strength|force|renforcement/;
const TYPES = [
  [null, GYM], ['crossfit', /crossfit/], ['hyrox', /hyrox/], ['hiit', /hiit|(high|haute).intensit/], ['elliptique', /ellip/], [null, /stair|escalier|floor.?climb|[eé]tages|american.?foot|am[eé]ricain|disc.?golf/],
  ['mma', /\bmma\b|mixed.?martial|martiaux mixtes/], ['muay', /muay|tha[iï]/], ['jjb', /jiu|\bjjb\b|\bbjj\b/], ['judo', /judo/], ['karate', /karat/], ['lutte', /wrestl|\blutte\b/], ['boxe', /box(e|ing)\b/], ['martial', /martial|combat|taekwondo|a[iï]kido/],
  ['equitation', /horse|[eé]quitation|cheval/], ['triathlon', /triathl/], ['corde', /jump.?rope|\bcorde\b/], ['arc', /archery|tir [aà] l.arc/], ['escrime', /fencing|escrime/], ['gym', /gymnast/], ['athle', /athl[eé]tisme|track.?and.?field/], ['petanque', /p[eé]tanque/],
  ['ski', /ski|snowboard/], ['rameur', /row|aviron|rameur/],
  ['natation', /swim|natation|nage/], ['velo', /ride|v[eé]lo|cycl|bik|vtt|gravel/], ['running', /run|course|trail|jog|tapis/], ['rando', /hik|rando/], ['marche', /walk|marche/],
  ['escalade', /climb|escalad/], ['yoga', /yoga|pilates/], ['danse', /danc|danse/], ['pickle', /pickle/], ['squash', /squash/], ['golf', /golf/], ['ping', /table/], ['badminton', /badmin/], ['padel', /padel/], ['tennis', /tennis/],
  ['foot', /soccer|foot/], ['basket', /basket/], ['hand', /handball/], ['rugby', /rugby/], ['hockey', /hockey/], ['beach', /beach/], ['volley', /volley/],
];
// Sports voisins : reconnus seulement si l'on suit ce sport, sinon l'activité va dans le sport de base comme avant
const FINS = [['trail', /trail/], ['vtt', /mountain ?bik|vtt/], ['ht', /virtual ?ride|indoor ?(ride|cycl)|home.?trainer|v[eé]lo d.int[eé]rieur|v[eé]lo virtuel/]];
let liked = []; export const like = l => { liked = l || []; };
export const baseOf = id => ({ trail: 'running', vtt: 'velo', ht: 'velo' })[id] || id;
const low = t => String(t ?? '').toLowerCase().trim();
export const sportOf = t => { const x = low(t); return FINS.find(([id, re]) => liked.includes(id) && re.test(x))?.[0] || TYPES.find(([, re]) => re.test(x))?.[0] || null; };
// Sport d'une activité. Type trop vague ou absent de l'appli : ask porte son nom, gs le sport deviné d'après le titre, et c'est à l'utilisateur de choisir. La muscu n'a ni l'un ni l'autre.
const ask = (label, name) => ({ sp: null, ask: String(label || '').trim().slice(0, 40) || 'Autre activité', gs: sportOf(name) });
export const kindOf = (t, name = '') => { const sp = sportOf(t); return sp ? { sp } : GYM.test(low(t)) ? { sp: null } : ask(t, name); };
// Numéros de sport et de sous-sport du format FIT, relevés dans le profil officiel (@garmin/fitsdk)
const FIT = { 1: 'running', 2: 'velo', 5: 'natation', 6: 'basket', 7: 'foot', 8: 'tennis', 11: 'marche', 12: 'ski', 13: 'ski', 14: 'ski', 15: 'rameur', 17: 'rando', 21: 'velo', 25: 'golf', 27: 'equitation', 31: 'escalade', 47: 'boxe', 62: 'hiit', 72: 'rugby', 73: 'hockey', 75: 'volley', 79: 'arc', 80: 'mma', 83: 'danse', 84: 'corde' };
const SUBS = { 14: 'rameur', 15: 'elliptique', 25: 'ski', 43: 'yoga', 44: 'yoga', 68: 'escalade', 69: 'escalade', 70: 'hiit', 73: 'hiit', 74: 'hiit', 75: 'hiit', 78: 'triathlon', 84: 'pickle', 85: 'padel', 94: 'squash', 95: 'badminton', 97: 'ping', 126: 'triathlon' };
const GEAR = { 1: 'running', 5: 'velo', 6: 'velo', 27: 'marche', 45: 'running' }; // sur machine (4), c'est le sous-sport qui compte
const VAGUE = { 10: 'Cardio', 16: 'Alpinisme', 18: 'Multisport', 30: 'Roller', 33: 'Patinage', 35: 'Raquettes à neige', 37: 'Paddle', 38: 'Surf', 41: 'Kayak', 48: 'Montée d’étages', 64: 'Sport de raquette', 67: 'Méditation', 70: 'Sport collectif' };
// name : nom du profil sur la montre, utile quand on a renommé « Autre » en « Boxe ». null pour une transition de triathlon.
export function fitSport(n, sub, name = '') {
  if (n === 3) return null;
  if (sub === 20 && !sportOf(name)) return { sp: null };
  const sp = sub === 20 ? null : SUBS[sub] || (n === 4 ? GEAR[sub] : FIT[n]); if (!sp) return ask(name || VAGUE[n], name);
  const fin = sp === 'running' && sub === 3 ? 'trail' : sp === 'velo' && [8, 9, 47, 123].includes(sub) ? 'vtt' : sp === 'velo' && [5, 6, 58].includes(sub) ? 'ht' : ''; return { sp: liked.includes(fin) ? fin : sp };
}
