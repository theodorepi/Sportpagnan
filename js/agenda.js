// Séances du planning vers l'agenda du téléphone, une par une : lien Google Agenda prérempli, ou fichier .ics.
// La synchro automatique est dans agenda-sync.js.
// Une séance d'agenda : { id, date, h ('' : toute la journée), min, name, desc, place }
import { addDays } from './logic.js';

export const okH = h => /^([01]\d|2[0-3]):[0-5]\d$/.test(h || '');
export const zone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const flat = s => s.replace(/[-:]/g, '');
export const len = i => Math.max(5, Math.round(i.min || 60));
// Heure écrite telle quelle, sans fuseau : « 18:30 » reste 18:30 des deux côtés d'un changement d'heure
export const local = (date, h, add = 0) => new Date(Date.parse(`${date}T${h}:00Z`) + add * 6e4).toISOString().slice(0, 19);
const utc = d => flat(new Date(d).toISOString().slice(0, 19)) + 'Z';
const start = i => { const [y, m, d] = i.date.split('-'), [a, b] = i.h.split(':'); return +new Date(y, m - 1, d, a, b); };
// Coupe sans casser un caractère composé
const cut = (s, n) => { const l = [...s]; return l.length > n ? l.slice(0, n - 1).join('') + '…' : s; };

// weeks : nombre de semaines d'affilée, 1 pour une seule fois. Google n'accepte pas de rappel dans ce lien.
export function gcal(i, weeks = 1, tz = zone()) {
  const q = new URLSearchParams({ action: 'TEMPLATE', text: cut(i.name, 200), dates: okH(i.h) ? `${flat(local(i.date, i.h))}/${flat(local(i.date, i.h, len(i)))}` : `${flat(i.date)}/${flat(addDays(i.date, 1))}` });
  if (tz) q.set('ctz', tz);
  if (i.desc) q.set('details', cut(i.desc, 1200));
  if (i.place) q.set('location', cut(i.place, 200));
  if (weeks > 1) q.set('recur', `RRULE:FREQ=WEEKLY;COUNT=${weeks}`);
  return 'https://calendar.google.com/calendar/render?' + q;
}

const txt = s => String(s || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
// Une ligne ne dépasse pas 75 octets, la suite commence par une espace
export function fold(s) {
  const e = new TextEncoder(); let out = '', n = 0;
  for (const c of s) { const w = e.encode(c).length; if (n + w > 75) { out += '\r\n '; n = 1; } out += c; n += w; }
  return out;
}
// alarm : minutes avant le début, 0 pour aucun rappel. Sans heure, le rappel sonne la veille à 18 h.
// UID vient de la séance et SEQUENCE monte à chaque fichier : un agenda qui suit la norme remplace au lieu d'ajouter.
export function ics(list, alarm = 0, now = Date.now()) {
  const seq = Math.max(0, Math.floor((now - Date.UTC(2026, 0, 1)) / 1000)), out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sportpagnan//Planning//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const i of list) {
    const t = okH(i.h);
    out.push('BEGIN:VEVENT', `UID:${i.id}@sportpagnan`, `DTSTAMP:${utc(now)}`, `SEQUENCE:${seq}`,
      ...(t ? [`DTSTART:${utc(start(i))}`, `DTEND:${utc(start(i) + len(i) * 6e4)}`] : [`DTSTART;VALUE=DATE:${flat(i.date)}`, `DTEND;VALUE=DATE:${flat(addDays(i.date, 1))}`]),
      `SUMMARY:${txt(i.name)}`, ...(i.desc ? [`DESCRIPTION:${txt(i.desc)}`] : []), ...(i.place ? [`LOCATION:${txt(i.place)}`] : []),
      ...(alarm ? ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${txt(i.name)}`, `TRIGGER:-PT${t ? alarm : 360}M`, 'END:VALARM'] : []), 'END:VEVENT');
  }
  return [...out, 'END:VCALENDAR', ''].map(fold).join('\r\n');
}
export const ALARMS = [['0', 'Sans rappel'], ['30', '30 min avant'], ['60', '1 h avant'], ['120', '2 h avant']];

// ---------- Écran. find(id) rend la séance du planning, item(x) sa forme d'agenda, same(x, date) la même séance à une autre date
export function agendaUI({ find, item, same, esc, head, btn, chips, ic, pl, day, open, draw, save, conf, saveBlob, note, $ }) {
  let G = null; // id, h : heure affichée, rep : toutes les semaines d'affilée
  const run = x => { const l = [x]; for (let n; l.length < 52 && (n = same(x, addDays(x.date, 7 * l.length))); ) l.push(n); return l; };
  const list = () => { const x = find(G.id); return G.rep ? run(x) : [x]; };
  const as = x => ({ ...item(x), h: G.h }), mark = x => `${x.date} ${G.h}`, al = () => conf().agAl ?? 30;
  const link = () => gcal(as(find(G.id)), list().length);
  const moved = () => { const x = find(G.id); return x.ag && x.ag !== mark(x) ? 'Cette séance a changé depuis son dernier ajout. Pense à retirer l’ancienne de ton agenda.' : ''; };
  // L'heure choisie est gardée sur la séance
  const keep = l => l.forEach(x => { if ((x.h || '') !== G.h) { x.h = G.h; if (!x.tpl) x.own = true; } });
  const sheet = () => { const x = find(G.id), n = run(x).length;
    return head('Ajouter à mon agenda') + `<p><b>${esc(item(x).name)}</b><br><span class="sub">${esc(day(x.date))}</span></p>
      <label class="fld">Heure<input type="time" id="agh" data-i="agH" value="${esc(G.h)}"></label>${n > 1 ? `<div class="fld">Répéter${chips('agRep', G.rep ? '1' : '', [['', 'Cette séance'], ['1', `Les ${n} semaines`]])}</div>` : ''}
      <p class="sub" id="agm">${moved()}</p><a class="btn main" id="agl" data-a="agGo" href="${esc(link())}" target="_blank" rel="noopener">${ic('cal')}Ouvrir Google Agenda</a>
      <p class="sub">La séance est déjà remplie, il te reste à enregistrer. Le rappel est celui réglé dans Google Agenda. Sans heure, elle occupe toute la journée.</p>
      <div class="fld">Autre agenda${chips('agAl', String(al()), ALARMS)}</div>
      ${btn('agFile', 'Enregistrer le fichier', 'soft')}<p class="sub" id="zn">Ouvre ensuite ce fichier dans ton agenda. L’appli Google Agenda ne l’accepte pas.</p>`; };
  return {
    open: x => { G = { id: x.id, h: okH(x.h) ? x.h : x.tpl && x.h === undefined ? conf().agH ?? '18:00' : '', rep: false }; open(sheet); },
    A: {
      agRep: d => { G.rep = !!d.v; draw(); }, agAl: d => { conf().agAl = +d.v; save(); draw(); },
      // Le lien s'ouvre tout seul : on note seulement ce qui a été envoyé
      agGo: () => { const l = list(); keep(l); l.forEach(y => { y.ag = mark(y); }); save(); $('#agm').textContent = ''; },
      agFile: async () => { const l = list(); keep(l); save();
        try { await saveBlob(new Blob([ics(l.map(as), al())], { type: 'text/calendar' }), `sportpagnan-${l[0].date}.ics`); note(`${pl(l.length, 'séance')} dans le fichier, enregistré dans les téléchargements. Ouvre-le dans ton agenda.`); } catch { note('Le fichier n’a pas pu être enregistré.'); } },
    },
    I: { agH: el => { G.h = okH(el.value) ? el.value : ''; if (find(G.id).tpl && G.h) conf().agH = G.h; $('#agl').href = link(); $('#agm').textContent = moved(); } },
  };
}
