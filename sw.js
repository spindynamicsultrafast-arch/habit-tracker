// network first, cache fallback = works offline, updates when online
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request)
    .then(r => { const c = r.clone(); caches.open('v1').then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request))
));
