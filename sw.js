/* مفيش تخزين مؤقت هنا عن قصد: صور الجسم والبيانات الشخصية ما بتتخزنش. الملف ده بس بيخلّي التطبيق قابل للتثبيت. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{try{for(const k of await caches.keys())await caches.delete(k)}catch(_){}await self.clients.claim()})()));
self.addEventListener('fetch',()=>{});

/* v239 */
