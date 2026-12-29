// Écrit sw.js avec la liste des fichiers et une version tirée de leur contenu. À lancer après chaque modification.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = new URL('..', import.meta.url).pathname;
const dir = d => readdirSync(root + d).filter(f => /\.(js|woff2|png|webp)$/.test(f)).sort().map(f => d + '/' + f);
const files = ['index.html', 'aide.html', 'legal.html', 'style.css', 'doc.css', 'manifest.webmanifest', ...dir('js'), ...dir('fonts'), ...dir('icons'), ...dir('img')];
const h = createHash('sha256'); files.forEach(f => h.update(f).update(readFileSync(root + f)));
writeFileSync(root + 'sw.js', `// Généré par tools/build-sw.mjs, ne pas modifier à la main.
const V = 'sportpagnan-${h.digest('hex').slice(0, 12)}';
const FILES = ${JSON.stringify(['./', ...files])};
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sportpagnan-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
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
  e.respondWith(caches.open(V).then(async c => (await c.match(e.request.mode === 'navigate' && !/\\/(aide|legal)\\.html$/.test(u.pathname) ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
`);
console.log(files.length, 'fichiers');
