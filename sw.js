"use strict";

var CACHE = "heavy-bag-coach-v3";
var FILES = ["index.html", "manifest.webmanifest", "sw.js"].map(function (name) {
  return new URL(name, self.location).toString();
});

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(FILES);
  }));
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) {
      return key !== CACHE;
    }).map(function (key) {
      return caches.delete(key);
    }));
  }).then(function () {
    return self.clients.claim();
  }));
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request, { ignoreSearch: true }).then(function (hit) {
    if (hit) return hit;
    var url = new URL(event.request.url);
    if (event.request.mode === "navigate" && url.origin === self.location.origin) {
      return caches.match(new URL("index.html", self.location).toString()).then(function (indexHit) {
        return indexHit || fetch(event.request);
      });
    }
    return fetch(event.request);
  }));
});
