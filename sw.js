// Generado por scripts/web.py. Cambia de versión con cada publicación y descarta la caché anterior.
const CACHE = "openoposiciones-5f665de355-4ba90a532f-c0f16d3a55";
const PRECACHE = ["./", "index.html", "banco.js?v=f139009121", "explicaciones.js?v=4ba90a532f", "temas.js?v=c0f16d3a55", "privacidad.html", "como-funciona.html", "manifest.webmanifest", "iconos/apple-touch-icon.png", "iconos/apple-touch-icon.png?v=5f665de355", "iconos/favicon-32.png", "iconos/favicon-32.png?v=5f665de355", "iconos/icono-192.png", "iconos/icono-192.png?v=5f665de355", "iconos/icono-512.png", "iconos/icono-512.png?v=5f665de355"];
self.addEventListener("install", e => {
  // lo que lleva versión (?v=) y ya estaba en la caché anterior se copia: solo se descarga lo que ha cambiado
  // La versión de los .js es la huella de su contenido: si no coincide (llegó mal o a medias), se pide otra vez y, si sigue
  // mal, no se actualiza: queda la versión anterior y el navegador lo reintenta más tarde.
  const vale = async (u, r) => {
    if (!u.includes(".js?v=")) return true;
    const h = new Uint8Array(await crypto.subtle.digest("SHA-256", await r.clone().arrayBuffer()));
    return u.endsWith("?v=" + Array.from(h, b => b.toString(16).padStart(2, "0")).join("").slice(0, 10));
  };
  const poner = async (c, u) => {
    const m = u.includes("?v=") && await caches.match(u);
    if (m && await vale(u, m)) return c.put(u, m);
    for (const cache of ["default", "reload"]) { const r = await fetch(u, { cache }); if (r.ok && await vale(u, r)) return c.put(u, r); }
    throw new Error("no ha llegado bien: " + u);
  };
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(PRECACHE.map(u => poner(c, u)))).then(() => self.skipWaiting())
    .catch(async x => { await caches.delete(CACHE); throw x; }));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin || r.url.endsWith(".apkg")) return;
  if (r.mode === "navigate") {
    // la página: red primero (para ver las novedades), caché si no hay conexión
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r)));
});
