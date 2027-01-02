/* FILM PASS – pokladna: service worker.
   Cachuje jen obal aplikace (HTML, styly, ikonky, loga) pro rychlý start.
   Data razítek jdou VŽDY online přímo z backendu – žádné offline razítko
   nevzniká; požadavky na backend se nikdy necachují. */
"use strict";
const CACHE = "filmpass-pokladna-v1";
const SHELL = [
  "./",
  "./index.html",
  "./config.js",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-maskable.svg",
  "https://marianstycha.github.io/karlovarska-kina/assets/logo-drahomira.png",
  "https://marianstycha.github.io/karlovarska-kina/assets/logo-cas.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.allSettled(SHELL.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return; // zápisy (razítka, přihlášení) nikdy přes cache
  const url = new URL(req.url);
  // Backend (data razítek, přihlášení) – vždy živě ze sítě, žádná cache.
  if (url.hostname.endsWith("lovable.cloud")) return;
  // Navigace: nejdřív síť (ať je aplikace čerstvá), při výpadku cache.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  // Statické soubory (obal, fonty, knihovna jsQR, loga): cache-first.
  event.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && (res.status === 200 || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
