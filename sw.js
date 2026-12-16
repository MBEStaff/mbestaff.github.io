// MBE Staff Hub service worker v2 (17/12/2026): lets phones and computers install the hub as an app.
// Always goes to the network, so staff never see an old page. Nothing is cached.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px system-ui;padding:24px;color:#1E2761"><h1>No internet</h1><p>The staff hub needs a connection. Try again when you have signal.</p><p>Emergency: call 000.</p>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
