// Uso sin conexión: primero la red (para tener siempre las últimas preguntas)
// y, si no hay conexión, la última copia guardada.
const CACHE = "test-enp-v14";
const ARCHIVOS = [
  "./", "index.html", "css/styles.css", "js/app.js",
  "data/registro.js", "data/tema-02-argos.js", "data/tema-03-objetos.js", "data/tema-04-orion.js",
  "data/psv1-ud1-cultura.js", "data/psv1-ud2-juveniles.js", "data/psv1-ud3-sectas.js", "data/psv1-ud5-victimologia.js",
  "data/dhpn1-ud1-etica.js", "data/dhpn1-ud2-ddhh.js", "data/dhpn1-ud3-codigo.js",
  "data/chs1-ud1-comunicacion.js", "data/chs1-ud2-estres.js", "data/chs1-ud3-conflicto.js",
  "data/mti1-ud1-estructura.js", "data/mti1-ud2-informacion.js", "data/mti1-ud4-vigilancias.js",
  "data/nade1-ud1-estructura.js", "data/nade1-ud2-derechos.js", "data/nade1-ud3-lopsc.js",
  "data/pp1-ud1-parte-general.js", "data/pp1-ud2-eximentes.js", "data/pp1-ud3-proceso.js",
  "data/pp1-ud4-detencion.js", "data/pp1-ud5-libertad.js", "data/pp1-ud6-investigacion.js",
  "data/pc1-ud1-fundamentos.js", "data/pc1-ud2-dactiloscopia.js",
  "data/tpi1-ud1-autoproteccion.js", "data/tpi1-ud2-unidades.js", "data/tpi1-ud3-cimacc.js",
  "data/tpi1-ud4-patrullaje.js", "data/tpi1-ud5-identificacion.js", "data/tpi1-ud6-intervencion.js",
  "data/tpi1-ud7-custodia.js",
  "data/taf1-ud1-seguridad.js", "data/taf1-ud2-disparo.js", "data/taf1-ud5-pistola.js",
  "data/taf1-ud6-escopeta.js", "data/taf1-ud8-interrupciones.js", "data/taf1-ud11-estres.js",
  "fonts/atkinson-next.woff2", "fonts/bricolage.woff2",
  "img/icono.svg", "img/icono-180.png", "img/icono-192.png", "manifest.webmanifest"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok) { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
  );
});
