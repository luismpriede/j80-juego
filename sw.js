/*
 * J/80 · Regata del Viento — service worker.
 * Generado por tools/build-pwa.mjs. No editar a mano.
 */
'use strict';

const VERSION = 'j80-c56e59d20444';
const PRECACHE = [
  './index.html',
  './styles.css',
  './engine.js',
  './levels.js',
  './game.js',
  './manifest.webmanifest',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-192.png',
  './assets/icons/icon-maskable-512.png',
  './assets/knots/ballestrinque-1.png',
  './assets/knots/ballestrinque-2.png',
  './assets/knots/ballestrinque-3.png',
  './assets/knots/ballestrinque-4.png',
  './assets/knots/cinta-1.png',
  './assets/knots/cinta-2.png',
  './assets/knots/cinta-3.png',
  './assets/knots/cinta-4.png',
  './assets/knots/guia-1.png',
  './assets/knots/guia-2.png',
  './assets/knots/guia-3.png',
  './assets/knots/guia-4a.png',
  './assets/knots/guia-4b.png',
  './assets/knots/guia-5.png',
  './assets/knots/ocho-1.png',
  './assets/knots/ocho-2.png',
  './assets/knots/ocho-3.png',
  './assets/knots/ocho-4.png',
  './assets/knots/pescador-1.png',
  './assets/knots/pescador-2.png',
  './assets/knots/pescador-3.png',
  './assets/knots/rizo-1.jpeg',
  './assets/knots/rizo-2a.jpeg',
  './assets/knots/rizo-2b.jpeg',
  './assets/knots/rizo-3a.jpeg',
  './assets/knots/rizo-3b.jpeg',
  './assets/knots/simple-0.png',
  './assets/knots/simple-1.png',
  './assets/knots/simple-2.png',
  './assets/knots/simple-3.png',
];

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    (async () => {
      const claves = await caches.keys();
      await Promise.all(claves.filter((clave) => clave !== VERSION).map((clave) => caches.delete(clave)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (evento) => {
  const peticion = evento.request;
  if (peticion.method !== 'GET') return;

  const url = new URL(peticion.url);
  if (url.origin !== self.location.origin) return;

  // Navegación: siempre el index guardado (la app es de una sola página).
  if (peticion.mode === 'navigate') {
    evento.respondWith(
      (async () => {
        const cache = await caches.open(VERSION);
        const guardado = await cache.match('./index.html');
        if (guardado) return guardado;
        try {
          return await fetch(peticion);
        } catch {
          return new Response('Sin conexión', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });
        }
      })()
    );
    return;
  }

  // Resto: caché primero, red después (y se guarda lo nuevo).
  evento.respondWith(
    (async () => {
      const cache = await caches.open(VERSION);
      const guardado = await cache.match(peticion, { ignoreSearch: true });
      if (guardado) return guardado;
      try {
        const respuesta = await fetch(peticion);
        if (respuesta && respuesta.ok) cache.put(peticion, respuesta.clone());
        return respuesta;
      } catch {
        return new Response('', { status: 504 });
      }
    })()
  );
});
