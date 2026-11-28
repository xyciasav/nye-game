self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Game state is live and stays on the server; never serve stale app files.
self.addEventListener('fetch',()=>{});
