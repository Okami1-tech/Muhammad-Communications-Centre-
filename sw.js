
/*
 * KIOSK TRACKER
 * Progressive Web App Service Worker
 */

"use strict";

const CACHE_NAME = "kiosk-tracker-v1";

const APP_SHELL = [
  "/",
  "/index.html",
  "/config.js",
  "/Mcc.jpg"
];

// Install and cache the application shell.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const resource of APP_SHELL) {
        try {
          await cache.add(resource);
        } catch (error) {
          console.warn(
            "Could not cache resource:",
            resource,
            error
          );
        }
      }
    })
  );

  self.skipWaiting();
});

// Remove outdated application caches.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (cacheNames) => {
      await Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );

      await self.clients.claim();
    })
  );
});

// Network-first for application navigation.
// Cache-first for local static resources.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET") {
    return;
  }

  // Never cache authentication, API or Supabase requests.
  if (
    url.pathname.startsWith("/api/") ||
    url.hostname.endsWith(".supabase.co") ||
    url.pathname.includes("/auth/")
  ) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();

            caches.open(CACHE_NAME).then((cache) => {
              cache.put("/index.html", copy);
            });
          }

          return response;
        })
        .catch(async () => {
          return (
            await caches.match("/index.html")
          ) || Response.error();
        })
    );

    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;

        return fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();

            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, copy);
            });
          }

          return response;
        });
      })
    );
  }
});
