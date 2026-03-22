// sw.js - Service Worker High-Priority
const CACHE_NAME = 'hs-v3-cache';
const FILES = ['./', './index.html', './engine.js', './enginebundle.js', './manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});