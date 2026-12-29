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
const TYPES = [
  [null, /ellip|weight|poids|muscul|strength|force|workout|entra[iî]nement$|crossfit|stair|escalier/], ['ski', /ski|snowboard/], ['rameur', /row|aviron|rameur/],
  ['natation', /swim|natation|nage/], ['velo', /ride|v[eé]lo|cycl|bik|vtt|gravel/], ['running', /run|course|trail|jog|tapis/], ['rando', /hik|rando/], ['marche', /walk|marche/],
  ['escalade', /climb|escalad/], ['yoga', /yoga|pilates/], ['danse', /danc|danse/], ['ping', /table/], ['badminton', /badmin/], ['padel', /padel/], ['tennis', /tennis/],
  ['foot', /soccer|foot/], ['basket', /basket/], ['hand', /handball/], ['rugby', /rugby/], ['hockey', /hockey/], ['beach', /beach/], ['volley', /volley/],
];
// Sports voisins : reconnus seulement si l'on suit ce sport, sinon l'activité va dans le sport de base comme avant
const FINS = [['trail', /trail/], ['vtt', /mountain ?bik|vtt/], ['ht', /virtual ?ride|indoor ?(ride|cycl)|home.?trainer|v[eé]lo d.int[eé]rieur|v[eé]lo virtuel/], ['elliptique', /ellip/], ['crossfit', /crossfit/], ['hiit', /hiit|high.intensity/], ['squash', /squash/], ['pickle', /pickle/], ['golf', /golf/]];
let liked = []; export const like = l => { liked = l || []; };
export const baseOf = id => ({ trail: 'running', vtt: 'velo', ht: 'velo' })[id] || id;
export const sportOf = t => { const x = String(t).toLowerCase().trim(); return FINS.find(([id, re]) => liked.includes(id) && re.test(x))?.[0] || TYPES.find(([, re]) => re.test(x))?.[0] || null; };
// Numéros de sport du format FIT
export const FIT = { 1: 'running', 2: 'velo', 5: 'natation', 6: 'basket', 7: 'foot', 8: 'tennis', 11: 'marche', 12: 'ski', 13: 'ski', 14: 'ski', 15: 'rameur', 17: 'rando', 21: 'velo', 31: 'escalade' };
