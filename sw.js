// Généré par tools/build-sw.mjs, ne pas modifier à la main.
const V = 'sportpagnan-e6f758670cb5';
const FILES = ["./","index.html","aide.html","legal.html","style.css","doc.css","manifest.webmanifest","js/app.js","js/ateliers.js","js/bilans.js","js/cardio.js","js/charts.js","js/compets.js","js/copies.js","js/defis.js","js/drive-ui.js","js/drive.js","js/en.js","js/exos.js","js/fond.js","js/gestes3d.js","js/logic.js","js/matchs.js","js/montre.js","js/partage.js","js/photos.js","js/plans.js","js/programmes.js","js/seances.js","js/sols.js","js/sorties.js","js/sports.js","js/store.js","js/tic.js","js/traces.js","js/voix.js","fonts/instrument-sans.woff2","fonts/newsreader.woff2","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","img/accueil.webp","img/ajouter.webp","img/bilan.webp","img/noter.webp","img/partager.webp","img/seance.webp","img/types.webp"];
const D = 'gestes3d-4d46082e07e9';
const H = {"./":"88723a49dd97b4ef","index.html":"88723a49dd97b4ef","aide.html":"d1b0b7fc0592eed0","legal.html":"b93e72482615b847","style.css":"e10a8eaf8973686d","doc.css":"a79ce5b956c239e2","manifest.webmanifest":"8a769d932b15e2bd","js/app.js":"abb3253b82e9edca","js/ateliers.js":"c61db4ebfc11a846","js/bilans.js":"bb0c7fe8aa12e01e","js/cardio.js":"a8ca6863f031f62c","js/charts.js":"2abcc65418503847","js/compets.js":"447ed0c1ff5a65b5","js/copies.js":"18c441bd4bc9bab0","js/defis.js":"2ba65ec2e78007b5","js/drive-ui.js":"a83a20a00f7670ab","js/drive.js":"2d399cd9f34be1d6","js/en.js":"6e047e3ec85ef38e","js/exos.js":"a69cea4776facff2","js/fond.js":"7317332b831715cf","js/gestes3d.js":"de628d327b39b729","js/logic.js":"64ee2f50cc4f2686","js/matchs.js":"6c69bca8ad0fdeee","js/montre.js":"c6013cce5c53fef9","js/partage.js":"8f98043237154fd9","js/photos.js":"74c2c0807d9ffcca","js/plans.js":"ea55fd83abb02a6b","js/programmes.js":"db0bbbfd29e04cd0","js/seances.js":"5dd5effc6982928b","js/sols.js":"65638cd35c8f28e5","js/sorties.js":"e88b3fcdf122a865","js/sports.js":"b258329a50eeb9e1","js/store.js":"4f65e6075b07a5c8","js/tic.js":"ff185f9dd9175ee1","js/traces.js":"c173e57ba9fb3db3","js/voix.js":"d316303324e52dd9","fonts/instrument-sans.woff2":"b9cbb9d1f8cd2a9e","fonts/newsreader.woff2":"1324affc60532a14","icons/icon-192.png":"83a6cb6cf2a1fef4","icons/icon-512.png":"d1f6c54b711a7586","icons/maskable-512.png":"16ab3aabc7084ef6","img/accueil.webp":"0d626a146751aae2","img/ajouter.webp":"4de60b262e5a9b65","img/bilan.webp":"13e1502cd18c1180","img/noter.webp":"32d836703bda4eeb","img/partager.webp":"9a25f8e65e9cd6f3","img/seance.webp":"98ee56f826e3a9e8","img/types.webp":"e51ee9a242aa3932"};
// Une version n'est gardée que si tous ses fichiers sont arrivés entiers : pas de mélange entre deux versions
const grab = async (c, f) => { const r = await fetch(new Request(f, { cache: 'reload' })), k = r.clone(); if (!r.ok) throw Error(f); if (self.crypto?.subtle) { const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.arrayBuffer()))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join(''); if (h !== H[f]) throw Error('version ' + f); } await c.put(f, k); };
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => Promise.all(FILES.map(f => grab(c, f))))));
// La page choisit le bon moment pour passer à la nouvelle version : jamais pendant une séance
self.addEventListener('message', e => { if (e.data === 'maj') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('sportpagnan-') && k !== V) || (k.startsWith('gestes3d-') && k !== D)).map(k => caches.delete(k)))).then(() => self.clients.claim())));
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
  if (/\/demo3d\/\w+\.js$/.test(u.pathname)) return e.respondWith(caches.open(D).then(async c => { const k = await c.match(e.request, { ignoreSearch: true }); if (k) return k; const r = await fetch(e.request, { cache: 'reload' }); if (r.ok) await c.put(e.request, r.clone()); return r; }));
  e.respondWith(caches.open(V).then(async c => (await c.match(e.request.mode === 'navigate' && !/\/(aide|legal)\.html$/.test(u.pathname) ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
