self.addEventListener('install', event => { event.waitUntil(
    caches.open('couturier-cache-v1').then(cache => { return cache.addAll([
    '/',
    '/index.html', '/style.css', '/app.js', '/manifest.json', '/images/chemise.jpg', '/images/robe.jpg'
    ]); })
    ); });
    self.addEventListener('fetch', event => { event.respondWith(
    caches.match(event.request).then(response => { return response || fetch(event.request);
    }) );
    });
// Enregistrement du service worker
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('service-worker.js') .then(() => console.log('Service Worker enregistré')) .catch(err => console.error('Erreur SW:', err)); }


const CACHE_NAME = 'mon-site-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/catalogue.html',
  '/panier.html',
  '/style.css',
  '/script.js',
  '/images/placeholder.jpg'  // Remplace par tes vraies images
];

// Installation du service worker et mise en cache des fichiers
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Activation du service worker
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (!cacheWhitelist.includes(cacheName)) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Récupération des fichiers depuis le cache (mode hors ligne)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Si une réponse est dans le cache, la renvoyer
        if (response) {
          return response;
        }
        // Sinon, récupérer depuis le réseau
        return fetch(event.request);
      })
  );
});
