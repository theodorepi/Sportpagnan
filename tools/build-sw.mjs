// Écrit sw.js avec la liste des fichiers et une version tirée de leur contenu. À lancer après chaque modification.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = new URL('..', import.meta.url).pathname;
const dir = d => readdirSync(root + d).filter(f => /\.(js|woff2|png|webp)$/.test(f)).sort().map(f => d + '/' + f);
const files = ['index.html', 'aide.html', 'legal.html', 'style.css', 'doc.css', 'manifest.webmanifest', ...dir('js'), ...dir('fonts'), ...dir('icons'), ...dir('img')];
// Démonstrations 3D : cache à part, repris d'une version à l'autre tant que ces fichiers ne changent pas
const d3 = ['demo3d/corps.js', 'demo3d/moteur.js'], h3 = createHash('sha256'); d3.forEach(f => h3.update(f).update(readFileSync(root + f)));
// Annonces enregistrées : même principe, téléchargées à la première séance avec la voix
const vo = ['voix/annonces.json', 'voix/annonces.bin'], hv = createHash('sha256'); vo.forEach(f => hv.update(f).update(readFileSync(root + f)));
const h = createHash('sha256'); files.forEach(f => h.update(f).update(readFileSync(root + f)));
const v = h.digest('hex').slice(0, 12), was = existsSync(root + 'sw.js') ? readFileSync(root + 'sw.js', 'utf8') : '';
// Date montrée dans les Réglages : elle ne bouge que si le contenu change
const date = was.includes(`sportpagnan-${v}'`) && was.match(/const T = '([^']+)'/)?.[1] || new Date().toISOString().slice(0, 16) + 'Z';
writeFileSync(root + 'sw.js', `// Généré par tools/build-sw.mjs, ne pas modifier à la main.
const V = 'sportpagnan-${v}';
const T = '${date}';
const FILES = ${JSON.stringify(['./', ...files])};
const D = 'gestes3d-${h3.digest('hex').slice(0, 12)}';
const A = 'voix-${hv.digest('hex').slice(0, 12)}';
const H = ${JSON.stringify(Object.fromEntries(['./', ...files].map(f => [f, createHash('sha256').update(readFileSync(root + (f === './' ? 'index.html' : f))).digest('hex').slice(0, 16)])))};
// Une version n'est gardée que si tous ses fichiers sont arrivés entiers : pas de mélange entre deux versions
const sum = async r => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.arrayBuffer()))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
const grab = async (c, f) => {
  // Juste après une mise en ligne, l'hébergeur peut encore servir l'ancien fichier : deuxième essai avec une adresse neuve
  for (const u of [f, f + '?v=' + H[f]]) { const r = await fetch(new Request(u, { cache: 'reload' })), k = r.clone(); if (r.ok && (!self.crypto?.subtle || await sum(r) === H[f])) return c.put(f, k); }
  throw Error('version ' + f);
};
// Les versions d'avant js/copies.js ne savent pas demander la mise à jour : avec elles, on passe tout de suite à la nouvelle
const mute = async () => { for (const k of await caches.keys()) if (/^(sportpagnan|elan)-/.test(k) && k !== V) { const c = await caches.open(k); if (await c.match('js/app.js') && !await c.match('js/copies.js')) return true; } return false; };
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V);
  try { await Promise.all(FILES.map(f => grab(c, f))); } catch (x) { await caches.delete(V); throw x; }
  if (await mute()) self.skipWaiting();
})()));
// La page choisit le bon moment pour passer à la nouvelle version : jamais pendant une séance
self.addEventListener('message', e => { if (e.data === 'maj') self.skipWaiting(); if (e.data === 'version') e.ports[0]?.postMessage({ v: V.slice(-12, -6), t: T }); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('sportpagnan-') && k !== V) || (k.startsWith('gestes3d-') && k !== D) || (k.startsWith('voix-') && k !== A)).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Fichiers ou lien reçus par le menu « Partager » d'Android : mis de côté, puis lus par l'appli
  if (e.request.method === 'POST' && u.href === self.registration.scope + 'partage') return e.respondWith((async () => {
    try {
      const f = await e.request.formData(), c = await caches.open('partage-sportpagnan'), fs = f.getAll('f').filter(x => x.size);
      for (const [i, x] of fs.entries()) await c.put('./partage/' + i, new Response(x, { headers: { 'x-name': encodeURIComponent(x.name || 'fichier') } }));
      if (!fs.length) await c.put('./partage/texte', new Response(['title', 'text', 'url'].map(k => f.get(k) || '').join(' ')));
    } catch {}
    return Response.redirect('./', 303);
  })());
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const own = /\\/demo3d\\/\\w+\\.js$/.test(u.pathname) ? D : /\\/voix\\/annonces\\.\\w+$/.test(u.pathname) ? A : '';
  if (own) return e.respondWith(caches.open(own).then(async c => { const k = await c.match(e.request, { ignoreSearch: true }); if (k) return k; const r = await fetch(e.request, { cache: 'reload' }); if (r.ok) await c.put(e.request, r.clone()); return r; }));
  e.respondWith(caches.open(V).then(async c => (await c.match(e.request.mode === 'navigate' && !/\\/(aide|legal)\\.html$/.test(u.pathname) ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
`);
console.log(files.length, 'fichiers');
