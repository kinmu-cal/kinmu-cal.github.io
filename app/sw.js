// 勤務表のアイコン用。「アプリとして置ける」印のためだけにある。何も覚えない・何も書き換えない。
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
