// Sports proposés. k : « club » (entraînements et rencontres), « dist » (sorties avec distance et durée), « temps » (durée seule).
// g : nom d'une rencontre ou d'une course ; pace : min/km, km/h ou min/100 m ; m : distance saisie en mètres ; up : dénivelé.
export const SPORTS = [
  { id: 'volley', name: 'Volley', k: 'club', g: 'Match', min: 120 },
  { id: 'beach', name: 'Beach-volley', k: 'club', g: 'Tournoi', min: 120 },
  { id: 'foot', name: 'Foot', k: 'club', g: 'Match', min: 90 },
  { id: 'basket', name: 'Basket', k: 'club', g: 'Match', min: 90 },
  { id: 'hand', name: 'Handball', k: 'club', g: 'Match', min: 90 },
  { id: 'rugby', name: 'Rugby', k: 'club', g: 'Match', min: 90 },
  { id: 'hockey', name: 'Hockey', k: 'club', g: 'Match', min: 90 },
  { id: 'tennis', name: 'Tennis', k: 'club', g: 'Match', min: 90 },
  { id: 'padel', name: 'Padel', k: 'club', g: 'Match', min: 90 },
  { id: 'badminton', name: 'Badminton', k: 'club', g: 'Match', min: 90 },
  { id: 'ping', name: 'Tennis de table', k: 'club', g: 'Match', min: 90 },
  { id: 'martial', name: 'Arts martiaux', k: 'club', g: 'Compétition', min: 90 },
  { id: 'boxe', name: 'Boxe', k: 'club', g: 'Combat', min: 90 },
  { id: 'running', name: 'Running', k: 'dist', g: 'Course', pace: 'km', up: true, min: 45 },
  { id: 'velo', name: 'Vélo', k: 'dist', g: 'Course', pace: 'h', up: true, min: 90 },
  { id: 'natation', name: 'Natation', k: 'dist', g: 'Compétition', pace: '100', m: true, min: 45 },
  { id: 'rando', name: 'Randonnée', k: 'dist', pace: 'h', up: true, min: 180 },
  { id: 'marche', name: 'Marche', k: 'dist', pace: 'h', up: true, min: 45 },
  { id: 'rameur', name: 'Rameur et aviron', k: 'dist', pace: 'h', min: 30 },
  { id: 'ski', name: 'Ski', k: 'dist', pace: 'h', up: true, min: 180 },
  { id: 'escalade', name: 'Escalade', k: 'temps', min: 90 },
  { id: 'yoga', name: 'Yoga et pilates', k: 'temps', min: 60 },
  { id: 'danse', name: 'Danse', k: 'temps', min: 60 },
];
export const KINDS = { club: 'En club', dist: 'Au kilomètre', temps: 'Au temps' };

// Type d'activité écrit par Strava, Garmin ou une montre, en français ou en anglais. L'ordre compte : « ski de randonnée » est du ski.
const TYPES = [
  [null, /ellip|weight|poids|muscul|strength|force|workout|entra[iî]nement$|crossfit|stair|escalier/], ['ski', /ski|snowboard/], ['rameur', /row|aviron|rameur/],
  ['natation', /swim|natation|nage/], ['velo', /ride|v[eé]lo|cycl|bik|vtt|gravel/], ['running', /run|course|trail|jog|tapis/], ['rando', /hik|rando/], ['marche', /walk|marche/],
  ['escalade', /climb|escalad/], ['yoga', /yoga|pilates/], ['danse', /danc|danse/], ['ping', /table/], ['badminton', /badmin/], ['padel', /padel/], ['tennis', /tennis/],
  ['foot', /soccer|foot/], ['basket', /basket/], ['hand', /handball/], ['rugby', /rugby/], ['hockey', /hockey/], ['beach', /beach/], ['volley', /volley/],
];
export const sportOf = t => TYPES.find(([, re]) => re.test(String(t).toLowerCase().trim()))?.[0] || null;
// Numéros de sport du format FIT
export const FIT = { 1: 'running', 2: 'velo', 5: 'natation', 6: 'basket', 7: 'foot', 8: 'tennis', 11: 'marche', 12: 'ski', 13: 'ski', 14: 'ski', 15: 'rameur', 17: 'rando', 21: 'velo', 31: 'escalade' };
