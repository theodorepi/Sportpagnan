// Mode démo : l'appli remplie de données inventées (demo.js), sans jamais toucher aux vraies.
// Le mode est lu une seule fois, au chargement de la page, et en changer recharge la page : une même page ne voit jamais les deux.
// En démo, tout s'écrit dans sessionStorage. Il survit à un rechargement, et disparaît quand l'appli se ferme : elle rouvre alors sur les vraies données.
const K = 'sportpagnan.demo';
let on = false; try { on = sessionStorage.getItem(K) === '1'; } catch {}
export const DEMO = on;
// Seul accès permis au stockage de l'appli. Peut lever une erreur si le navigateur le refuse, comme localStorage.
export const box = {
  get: k => DEMO ? sessionStorage.getItem(K + '.' + k) : localStorage.getItem(k),
  set: (k, v) => DEMO ? sessionStorage.setItem(K + '.' + k, v) : localStorage.setItem(k, v),
  del: k => DEMO ? sessionStorage.removeItem(K + '.' + k) : localStorage.removeItem(k),
};
const clean = () => Object.keys(sessionStorage).filter(k => k === K || k.startsWith(K + '.')).forEach(k => sessionStorage.removeItem(k));
const load = h => { history.replaceState(null, '', location.pathname + (h ? '#' + h : '')); location.reload(); };
// Rend false si le navigateur ne peut pas garder la démo à part : dans ce cas, on n'y entre pas
export function enter(h = 'aujourdhui') { try { clean(); sessionStorage.setItem(K, '1'); if (sessionStorage.getItem(K) !== '1') return false; } catch { return false; } load(h); return true; }
export function leave(h = 'aujourdhui') { try { clean(); } catch {} load(h); }
