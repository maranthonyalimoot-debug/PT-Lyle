const CACHE_NAME   = 'pt-lyle-v2'
const STATIC_CACHE = ['/', '/manifest.json']

// ── Install ──────────────────────────────────────────────────────────
self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_CACHE))
  )
})

// ── Activate ─────────────────────────────────────────────────────────
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  )
  self.clients.claim()
})

// ── Fetch (cache-first for static, network for API) ──────────────────
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  if (event.request.url.includes('/api/')) return  // never cache API calls

  event.respondWith(
    caches.match(event.request).then((cached) => cached ?? fetch(event.request))
  )
})

// ── Push Notifications ───────────────────────────────────────────────
self.addEventListener('push', (event) => {
  const data = event.data?.json() ?? {}
  event.waitUntil(
    self.registration.showNotification(data.title ?? 'PT Lyle', {
      body:    data.body   ?? '',
      icon:    data.icon   ?? '/icon-192.png',
      badge:   data.badge  ?? '/icon-192.png',
      data:    { url: data.url ?? '/' },
      actions: data.actions ?? [],
      vibrate: [200, 100, 200],
    })
  )
})

// ── Notification Click ───────────────────────────────────────────────
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = event.notification.data?.url ?? '/'
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      const existing = list.find((c) => c.url === url && 'focus' in c)
      return existing ? existing.focus() : clients.openWindow(url)
    })
  )
})
