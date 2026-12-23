const CACHE_NAME = "ipas-netzero-v20261224p1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css?v=20261223m1",
  "./favicon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./manifest.json",
  "./site_mindmap.html",
  "./study_guide_notes.html",
  "./formula_notes.html",
  "./full_guide_reader.html",
  "./sprint_practice.html",
  "./concept_pk_cards.html",
  "./regulation_quick_ref.html",
  "./errata_guide.html",
  "./ghg_inventory_steps.html",
  "./cfp_full_steps.html"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML pages so updates show up immediately when online
  if (req.headers.get("accept")?.includes("text/html") || url.pathname.endsWith(".html") || url.pathname.endsWith("/")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
    );
    return;
  }

  // Stale-while-revalidate for JS data files, CSS, SVG, PNG (makes huge JS files instant on repeat visits)
  event.respondWith(
    caches.match(req).then((cached) => {
      const fetchPromise = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
