// Voix pendant la séance : la synthèse vocale du téléphone lit les étapes. Rien n'est enregistré ni envoyé par l'appli.
const V = () => globalThis.speechSynthesis, one = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
export const time = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = s % 60; return [h && one(h, 'heure').replace(/^1 /, 'une '), m && one(m, 'minute').replace(/^1 /, 'une '), r && (m || h ? String(r) : one(r, 'seconde'))].filter(Boolean).join(' '); };
// Une étape de séance, dite comme à l'oral : « Course, 400 mètres »
export const step = x => { const n = x.u === 't' ? time(x.v) : x.u === 'd' ? x.v >= 1000 && x.v % 500 === 0 ? `${String(x.v / 1000).replace('.', ',')} kilomètre${x.v >= 2000 ? 's' : ''}` : `${x.v} mètres` : `${x.v} ${x.w || 'répétitions'}`; return `${x.n}, ${n}${x.g ? `, ${words(x.g)}` : ''}`; };
// Une allure se dit avec des morceaux déjà enregistrés : « 1 kilomètre : 4 minutes 30 »
export const words = t => String(t).replace(/\s*\+\s*/g, ', ').replace(/(\d)\s*[×x]\s*(\d)/g, '$1 fois $2').replace(/\bkg\b/g, 'kilos').replace(/\breps\b/g, 'répétitions').replace(/(\d+):(\d\d) \/(km|100 m)\b/g, (_, m, s, u) => `${u === 'km' ? '1 kilomètre' : '100 mètres'} : ${one(+m, 'minute')}${+s ? ` ${+s}` : ''}`).replace(/(\d)\s*s\b/g, '$1 secondes').replace(/(\d)\s*(?:à|-)\s*(\d)/g, '$1 à $2');
export const can = () => !!V() && 'SpeechSynthesisUtterance' in globalThis;
export function say(txt, vol = 1) {
  if (!can()) return; try { const s = V(), u = new SpeechSynthesisUtterance(txt), l = s.getVoices().filter(v => /^fr/i.test(v.lang)); u.lang = 'fr-FR'; u.voice = l.find(v => v.localService && /FR/.test(v.lang)) || l.find(v => v.localService) || l[0] || null; u.rate = 1.05; u.volume = Math.min(1, vol); if (s.speaking || s.pending) s.cancel(); s.speak(u); } catch {}
}
export const hush = () => { try { V()?.cancel(); } catch {} };
