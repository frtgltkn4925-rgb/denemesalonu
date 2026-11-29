// Deneme Salonu - cevrimdisi kabuk. Sunucu istekleri (Google) asla onbellege alinmaz.
const KABUK = 'ds-kabuk-1.4.0';
const DOSYALAR = ['./', 'index.html', 'manifest.webmanifest', 'ikon.svg', 'ikon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(KABUK).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(a => Promise.all(a.filter(k => k !== KABUK).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Once agdan dene (guncel surum), olmazsa onbellekten ac
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(KABUK).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
