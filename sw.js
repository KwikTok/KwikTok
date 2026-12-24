"use strict";
const CACHE = "kwiktok-v93";
const ASSETS = ["./", "index.html", "styles.css?v=93", "app.js?v=93", "manifest.json?v=93",
  "icons/icon.svg?v=93", "icons/icon-180.png?v=93", "icons/icon-192.png?v=93", "icons/icon-512.png?v=93", "icons/logo-wordmark.svg?v=93",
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
  const url = new URL(e.request.url);
  // Never cache API/auth or large media: avoids stale private data + quota blowups.
  if (url.hostname.endsWith("supabase.co") || /\.(mp4|webm|mov|mp3|m4a)$/i.test(url.pathname)) return;
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((res) => {
    if (res.ok) { const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); }
    return res;
  }).catch(() => caches.match(e.request).then((hit) => hit || caches.match("index.html"))));
});
