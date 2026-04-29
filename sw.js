// Kirigo Service Worker — handles background push notifications
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

// Listen for push events (real push from server)
self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : {};
  e.waitUntil(
    self.registration.showNotification(data.title || 'KIRIGO', {
      body: data.body || 'Your wish has been granted. The price has been paid.',
      icon: 'icon-192.png',
      badge: 'icon-192.png',
      vibrate: [200, 100, 200, 100, 200],
      tag: 'kirigo-wish',
      renotify: true,
      requireInteraction: true,
      data: { url: self.location.origin }
    })
  );
});

// Listen for messages from the main thread (local trigger)
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'NOTIFY') {
    e.waitUntil(
      self.registration.showNotification(e.data.title || 'KIRIGO', {
        body: e.data.body || 'Your wish has been granted. The price has been paid.',
        icon: 'icon-192.png',
        badge: 'icon-192.png',
        vibrate: [300, 100, 300, 100, 300],
        tag: 'kirigo-wish',
        renotify: true,
        requireInteraction: true,
        silent: false,
      })
    );
  }
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window' }).then(list => {
      if (list.length) return list[0].focus();
      return clients.openWindow('/');
    })
  );
});
