// ทำให้ติดตั้ง Portal ลงมือถือได้ และเปิดหน้าเว็บได้แม้เน็ตหลุด
// - หน้าเว็บ, js, css: ดึงของใหม่จากเน็ตก่อนเสมอ เน็ตหลุดจึงใช้ของที่เก็บไว้ (แก้เว็บแล้วเห็นทันที)
// - ฟอนต์ ไอคอน โลโก้: ใช้ของที่เก็บไว้ก่อน
// - การล็อกอินและข้อมูลในแอป (script.google.com) ไม่ผ่านไฟล์นี้และไม่ถูกเก็บ
const CACHE = 'oma-portal-v2';
const SHELL = ['/', '/css/shell.css', '/css/settings.css', '/css/phone.css', '/js/main.js', '/js/skeleton.js', '/js/auth.js', '/js/settings.js', '/js/lang.js', '/js/pwa.js',
  '/vendor/tailwind.css', '/vendor/bootstrap-icons/bootstrap-icons.css', '/icons/icon-192.png', '/icons/favicon.svg'];
const KEEP = ['fonts.googleapis.com', 'fonts.gstatic.com', 'img1.pic.in.th'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))));
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('oma-portal-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

async function save(key, res) {
  if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); await (await caches.open(CACHE)).put(key, copy); }
  return res;
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), mine = u.origin === location.origin;
  if (r.method !== 'GET' || !(mine || KEEP.includes(u.hostname))) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(x => { e.waitUntil(save('/', x.clone())); return x; }).catch(async () => await caches.match('/') || Response.error()));
  } else if (mine && !/^\/(vendor|icons)\//.test(u.pathname)) {
    e.respondWith(fetch(r).then(x => { e.waitUntil(save(r, x.clone())); return x; }).catch(async () => await caches.match(r) || Response.error()));
  } else {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(x => { e.waitUntil(save(r, x.clone())); return x; })));
  }
});
