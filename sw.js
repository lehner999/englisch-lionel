/* Offline-Unterstützung für English Quest 1 (Lionel).
   WICHTIG: Der Lernstand liegt im eigenen Speicher "lionel-englisch-state" (plus localStorage und IndexedDB)
   und wird hier NIE gelöscht. Beim Aufräumen werden nur alte Caches "lionel-quest-…" entfernt.
   Der Name beginnt bewusst NICHT mit "english-quest-", weil Emilians App auf derselben Domain
   diese Caches aufräumt. */
const APP = 'lionel-quest-v6';
const FILES = ['./', './index.html', './app.js', './data-units.js', './data-grammar.js', './data-more.js', './data-practice.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('lionel-quest-') && k !== APP).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('lionel-englisch-state.json')) return;
  // App-Dateien: zuerst Netz (damit Updates ankommen), ohne Netz die gespeicherte Kopie
  if (url.origin === location.origin) {
    // cache:'no-cache' umgeht den Browser-Zwischenspeicher von GitHub Pages (bis 10 Minuten), damit Updates sofort ankommen
    e.respondWith(fetch(req, {cache: 'no-cache'}).then(r => { if (r.ok) { const c = r.clone(); caches.open(APP).then(x => x.put(req.mode === 'navigate' ? './index.html' : req, c)); } return r; })
      .catch(() => caches.match(req.mode === 'navigate' ? './index.html' : req, {ignoreSearch: true})));
    return;
  }
  // Schriften: aus dem Speicher, im Hintergrund auffrischen
  if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.open(APP).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
