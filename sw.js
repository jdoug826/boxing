"use strict";

var CACHE = "heavy-bag-coach-v9";
var FILES = [
  "index.html",
  "manifest.webmanifest",
  "sw.js",
  "cues/manifest.json",
  "cues/01c19192a2411b52.mp3",
  "cues/02bc475b82e96dec.mp3",
  "cues/032afd7bf697ce2f.mp3",
  "cues/03ee7cb975d6df3f.mp3",
  "cues/049423451280ac3d.mp3",
  "cues/062c5b0c7b67df00.mp3",
  "cues/06635bbe71facc82.mp3",
  "cues/07fc9d299e33f1b0.mp3",
  "cues/09f3d15f863dba27.mp3",
  "cues/0a0db4611254bc61.mp3",
  "cues/0b373f73ff297cba.mp3",
  "cues/0c5fef20e384c82e.mp3",
  "cues/0cbde58e205fca25.mp3",
  "cues/0f0077a6e9db4121.mp3",
  "cues/110cd3d2142f9aa6.mp3",
  "cues/14e8800976b84f4a.mp3",
  "cues/1663e30ee5ab8a7b.mp3",
  "cues/17d93daf5ad0f37a.mp3",
  "cues/1d1f77aac9099913.mp3",
  "cues/1e0db1ee2f044043.mp3",
  "cues/1eecb80481d464cb.mp3",
  "cues/206bbc0a4b1f6464.mp3",
  "cues/23d95228033ae6be.mp3",
  "cues/295b20974a248f18.mp3",
  "cues/2eaf6d123bc9769f.mp3",
  "cues/2fda886feb40c0a3.mp3",
  "cues/31784f6a6d6bd6e5.mp3",
  "cues/31d03f6450921125.mp3",
  "cues/3327955142d5cd83.mp3",
  "cues/365bd5772d46935a.mp3",
  "cues/3772a527286d8f96.mp3",
  "cues/38ab638a7afa3c7f.mp3",
  "cues/3aefc7fbff3e8164.mp3",
  "cues/411b1a40fd8956f7.mp3",
  "cues/41e7b87b1e2ddec9.mp3",
  "cues/4652377f63d3651b.mp3",
  "cues/49124c87c8f6072d.mp3",
  "cues/49d2e1849a4f6b41.mp3",
  "cues/4ac188d908b26917.mp3",
  "cues/507c285b248fc9a9.mp3",
  "cues/53ea9a9226c895c1.mp3",
  "cues/53ef8932573b5fb4.mp3",
  "cues/553a1d8eecf9a4be.mp3",
  "cues/5d4295c182925ed7.mp3",
  "cues/5d97a0d6707f088e.mp3",
  "cues/5ef02ab36d40b51b.mp3",
  "cues/5f240192f68d4aea.mp3",
  "cues/68d0df1767b9214a.mp3",
  "cues/69f2f9648045333a.mp3",
  "cues/6b56d31d85a14af7.mp3",
  "cues/6b9f8ff75ecadb16.mp3",
  "cues/6c9cf38f49e22e0b.mp3",
  "cues/6e41d18eef685967.mp3",
  "cues/6f43a2779c1c9b11.mp3",
  "cues/703ef1d0fb44178f.mp3",
  "cues/70600e25156d2b1a.mp3",
  "cues/71d5eca189c61d9a.mp3",
  "cues/73b27409e8a7cd06.mp3",
  "cues/7447aae584edb4e4.mp3",
  "cues/76930df5254a6a72.mp3",
  "cues/76c92820aa7e19d6.mp3",
  "cues/7918198294cfbf96.mp3",
  "cues/7b1fda344b4e50fd.mp3",
  "cues/7c73c55a93dfc17d.mp3",
  "cues/7d053227076d3709.mp3",
  "cues/7d249110b5c348ad.mp3",
  "cues/7d39a0451ba0e190.mp3",
  "cues/8159187d9d5ca6d9.mp3",
  "cues/833315c1f4e091b5.mp3",
  "cues/843a72515668a965.mp3",
  "cues/8779325e2e09b971.mp3",
  "cues/8b2fad1b1b015f8e.mp3",
  "cues/8bd9648e44908c5b.mp3",
  "cues/8cd5a8d49fe0327a.mp3",
  "cues/8d543a509a456080.mp3",
  "cues/8eaa6c99414d24fb.mp3",
  "cues/8f17a657a466b1d8.mp3",
  "cues/8f66d89364b51e4a.mp3",
  "cues/8fc40aef45e123d1.mp3",
  "cues/93951962599b8a62.mp3",
  "cues/947bf49f8d84fc3b.mp3",
  "cues/956dba3637237dfd.mp3",
  "cues/957d728146b06d8b.mp3",
  "cues/96b9b6f136459066.mp3",
  "cues/9feb1cb169acc66c.mp3",
  "cues/a31234452d848ea8.mp3",
  "cues/a38b149d63924fa0.mp3",
  "cues/a60d366eee086e68.mp3",
  "cues/a651965be8c4d0bd.mp3",
  "cues/a75893997ee92de8.mp3",
  "cues/ac8686c974f8d9ff.mp3",
  "cues/adf8d75cb7c370d1.mp3",
  "cues/af24b8ef2b11d1e5.mp3",
  "cues/b055369ad2e98bba.mp3",
  "cues/b32461afcba83fdc.mp3",
  "cues/b6f0e06676436ff9.mp3",
  "cues/b7848a4c4719b2eb.mp3",
  "cues/b7863c90a5bd81ec.mp3",
  "cues/b7c08e70c8991806.mp3",
  "cues/b7e24ef3bfe2d963.mp3",
  "cues/bae84a90bd49eebe.mp3",
  "cues/bb92beddd299dd28.mp3",
  "cues/c29f3ab3c3ac390d.mp3",
  "cues/c54c95c6ac141d23.mp3",
  "cues/c57b10f5b2d17cb8.mp3",
  "cues/c5d4ff8da324b336.mp3",
  "cues/c9345a4e6e175b03.mp3",
  "cues/ca9a540e250b9fc3.mp3",
  "cues/ccd4d5c869990c6c.mp3",
  "cues/cf06066a1e0e3dfc.mp3",
  "cues/d4068bb6ddc2c8ba.mp3",
  "cues/d501d5af33c0d107.mp3",
  "cues/d7036768e4d8936d.mp3",
  "cues/d9e2b4a3e2ac3565.mp3",
  "cues/db88e30677695b7c.mp3",
  "cues/dc91becfbc0e298f.mp3",
  "cues/dfc66d4df9a6ef85.mp3",
  "cues/e018c97c727165b9.mp3",
  "cues/e559daa1e155bc88.mp3",
  "cues/e72fe229d7e6cdcc.mp3",
  "cues/e73b918a4ef9d355.mp3",
  "cues/e74eb1efbe2a80c7.mp3",
  "cues/eb22b19bbfb4a1ef.mp3",
  "cues/ed287b09b7ac7a02.mp3",
  "cues/ef81a5fadf1737ff.mp3",
  "cues/f1b55c26817b28d2.mp3",
  "cues/f1d45a6a8160d32d.mp3",
  "cues/f27008015da4c917.mp3",
  "cues/f65af5322231d217.mp3",
  "cues/f9d01b04d06adac4.mp3",
  "cues/fafc5c6213c51aa9.mp3",
  "cues/fc7c83e7a85c3f0a.mp3",
  "cues/fdedcdb3b848b464.mp3"
].map(function (name) {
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
