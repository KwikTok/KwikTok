"use strict";
const CACHE = "kwiktok-v22";
const ASSETS = ["./", "index.html", "styles.css", "app.js", "manifest.json", "icons/icon.svg", "icons/logo-wordmark.svg",
  "child-safety-standards.html", "privacy-policy.html", "terms.html",
  "guidelines.html", "delete-account.html", "contact.html"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
    return res;
  }).catch(() => caches.match(e.request)));
});
