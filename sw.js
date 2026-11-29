/* Network-only PWA: no caching of account data, PDFs, API responses or pages. */
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Equipment Care</title><main style="font:16px system-ui;padding:24px"><h1>Equipment Care</h1><p>ไม่มีอินเทอร์เน็ต กรุณาเชื่อมต่อแล้วเปิดแอปใหม่</p><a href="./">ลองอีกครั้ง</a></main></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
