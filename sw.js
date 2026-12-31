// Menyimpan tampilan aplikasi di perangkat supaya langsung terbuka. Data sekolah tidak lewat sini.
const VERSI = 'rktai-c65c425c87', FILE = ["./", "app.css", "app.js", "aset/chart.min.js", "aset/font/inter.woff2", "aset/font/fa-solid-900.woff2", "aset/font/fa-brands-400.woff2", "aset/font/fa-regular-400.woff2", "manifest.webmanifest", "aset/ikon-192.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('rktai-') && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (u.pathname.endsWith('/config.js')) { // alamat server: pakai salinan bila sudah terisi, lalu perbarui di latar belakang
    e.respondWith(caches.open(VERSI).then(async c => {
      const baru = fetch(r, { cache: 'no-cache' }).then(x => { if (x.ok) c.put(r, x.clone()); return x; });
      const ada = await c.match(r);
      if (ada && /\/exec['"]/.test(await ada.clone().text())) { e.waitUntil(baru.catch(() => {})); return ada; }
      return baru;
    }));
    return;
  }
  e.respondWith(caches.open(VERSI).then(c => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })).then(x => x || fetch(r)));
});
