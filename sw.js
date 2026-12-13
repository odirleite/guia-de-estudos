/* HU Estuda — Service Worker: app-shell em cache, offline first */
var CACHE_VERSAO = 'hu-estuda-v2';
var CACHE_FONTES = 'hu-estuda-fontes-v1';

var PRECACHE = [
  './',
  './index.html',
  './offline.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/dados-originais.js',
  './js/dados-extras.js',
  './js/dados-triagem.js',
  './js/app.js',
  './assets/icons/favicon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/img/hero-hospital.svg',
  './assets/img/modulo-portugues.svg',
  './assets/img/modulo-logica.svg',
  './assets/img/modulo-legislacao.svg',
  './assets/img/modulo-sus.svg',
  './assets/img/modulo-admin.svg',
  './assets/img/simulado.svg',
  './assets/img/redacao.svg',
];

self.addEventListener('install', function (ev) {
  ev.waitUntil(
    caches.open(CACHE_VERSAO)
      .then(function (cache) { return cache.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (ev) {
  ev.waitUntil(
    caches.keys().then(function (nomes) {
      return Promise.all(nomes.map(function (nome) {
        if (nome !== CACHE_VERSAO && nome !== CACHE_FONTES) return caches.delete(nome);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (ev) {
  if (ev.data && ev.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function staleWhileRevalidate(request) {
  return caches.open(CACHE_VERSAO).then(function (cache) {
    return cache.match(request).then(function (cacheado) {
      var rede = fetch(request).then(function (resposta) {
        if (resposta && (resposta.status === 200 || resposta.type === 'opaque')) {
          cache.put(request, resposta.clone());
        }
        return resposta;
      }).catch(function () { return cacheado; });
      return cacheado || rede;
    });
  });
}

function cacheFirstFontes(request) {
  return caches.open(CACHE_FONTES).then(function (cache) {
    return cache.match(request).then(function (cacheado) {
      if (cacheado) return cacheado;
      return fetch(request).then(function (resposta) {
        cache.put(request, resposta.clone());
        return resposta;
      });
    });
  });
}

self.addEventListener('fetch', function (ev) {
  var req = ev.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // Fontes do Google (com fallback de sistema offline)
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    ev.respondWith(cacheFirstFontes(req));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Navegação: rede primeiro; sem rede, o app em cache (ou offline.html)
  if (req.mode === 'navigate') {
    ev.respondWith(
      fetch(req).then(function (resposta) {
        var copia = resposta.clone();
        caches.open(CACHE_VERSAO).then(function (cache) { cache.put('./index.html', copia); });
        return resposta;
      }).catch(function () {
        return caches.match('./index.html').then(function (r) { return r || caches.match('./offline.html'); });
      })
    );
    return;
  }

  // Estáticos: stale-while-revalidate (rápido no celular, atualiza em segundo plano)
  ev.respondWith(staleWhileRevalidate(req));
});
