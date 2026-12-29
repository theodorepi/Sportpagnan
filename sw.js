// Généré par tools/build-sw.mjs, ne pas modifier à la main.
const V = 'sportpagnan-70e14f0ee07a';
const FILES = ["./","index.html","aide.html","legal.html","style.css","doc.css","manifest.webmanifest","js/app.js","js/ateliers.js","js/bilans.js","js/cardio.js","js/charts.js","js/en.js","js/exos.js","js/logic.js","js/matchs.js","js/partage.js","js/photos.js","js/plans.js","js/programmes.js","js/seances.js","js/sols.js","js/sorties.js","js/sports.js","js/store.js","js/traces.js","js/voix.js","fonts/instrument-sans.woff2","fonts/newsreader.woff2","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","img/accueil.webp","img/ajouter.webp","img/bilan.webp","img/noter.webp","img/partager.webp","img/seance.webp","img/types.webp"];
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
  e.respondWith(caches.open(V).then(async c => (await c.match(e.request.mode === 'navigate' && !/\/(aide|legal)\.html$/.test(u.pathname) ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
