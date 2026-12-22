// 기구표 메이커는 https://dir.grooveplay.net/ 로 이전했습니다.
// 이 서비스워커는 예전에 설치된 캐시를 지우고 스스로 등록을 해제합니다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(clients => clients.forEach(c => c.navigate(c.url)))
      .catch(() => {})
  );
});
