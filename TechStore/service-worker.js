// Имя кэша. Меняй версию (v1 -> v2), когда обновляешь файлы сайта,
// чтобы у пользователей подтянулась новая версия.
const CACHE_NAME = 'techstore-cache-v1';

// Список файлов, которые сохраняем для работы приложения офлайн.
const FILES_TO_CACHE = [
  'index.html',
  'catalog.html',
  'about.html',
  'contacts.html',
  'css/style.css',
  'manifest.json',
  'images/icon-192.png',
  'images/icon-512.png',
  'todo/index.html',
  'todo/style.css',
  'todo/script.js'
];

// Событие install: срабатывает один раз при первой установке service worker.
// Здесь мы заранее загружаем и сохраняем в кэш все нужные файлы.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Событие activate: срабатывает после install.
// Здесь удаляем старые версии кэша, если они остались от предыдущих версий сайта.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Событие fetch: срабатывает при каждом запросе страницы/файла.
// Сначала пробуем взять файл из кэша (работает офлайн),
// если в кэше его нет — идём в сеть.
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
