// ⚠️ ใส่ URL Web App ของคุมสิทธิ์ที่คุณจัดทำไว้ในขั้นตอนก่อนหน้านี้
const AUTH_API_ENDPOINT = "https://script.google.com/macros/s/AKfycbwvg_N-ZAqfZVJCyRTTizomDZR3_eH0WMgmxp8gc1YqUtYL6AZte4sRJlEIqwL3zs_PJA/exec";

// เก็บ token ของ session ปัจจุบันไว้ใช้เรียก action ที่ต้องยืนยันตัวตน (เช่น หน้า
// "ตั้งค่าสิทธิ์" — getSettings/saveUser/saveRoles/... ทุกตัวต้องมี token ถึงจะผ่าน
// guardAdmin() ฝั่ง Auth.gs ได้) ไม่เก็บลง localStorage เพราะ token หมดอายุได้เอง
// อยู่แล้ว (30 วัน) และ checkExistingSession() ก็ยิง login ใหม่ให้ทุกครั้งที่เปิดหน้าเว็บ
window.AUTH_TOKEN = '';

// กัน buildPortalUI ถูกเรียกซ้ำสอง — checkExistingSession() (auto ตอนเปิดหน้า) กับ
// executeAuth() (ตอนกดปุ่ม login) เป็นคนละ flow ที่แยกอิสระจากกัน ถ้า auto-login ช้า
// (รอ Auth.gs ตอบ) แล้วผู้ใช้ใจร้อนกดปุ่ม login เองก่อน ทั้งสอง flow จะ resolve เกือบพร้อม
// กันและเรียก buildPortalUI ซ้อนกันทั้งคู่ — mainContainer.innerHTML ถูกล้างแล้วสร้างใหม่
// รอบที่สอง ทำให้ iframe ของ Projects (เมนู default) ถูกทิ้งแล้วโหลดใหม่ทั้งอัน เห็นเป็น
// จอกระพริบขาวแล้วข้อมูลเดิมกลับมา (ของใหม่ที่เพิ่งโหลดซ้ำ ไม่ใช่ค่าเก่าค้าง)
let _portalBuilt = false;

async function postAuth(payload) {
  const response = await fetch(AUTH_API_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify(payload)
  });

  const text = await response.text();
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}: ${text.slice(0, 300)}`);
  }

  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error(`Invalid JSON response from auth server: ${text.slice(0, 300)}`);
  }
}

async function executeAuth() {
  const btn = document.getElementById('btnLogin');
  const email = document.getElementById('inputEmail').value;
  const password = document.getElementById('inputPassword').value;
  
  loginMessage('');
  if(!email || !password) { loginMessage('กรุณากรอกข้อมูลให้ครบถ้วน'); return; }
  
  btn.disabled = true;
  btn.innerHTML = `กำลังตรวจสอบ...`;
  
  try {
    const result = await postAuth({ email, password });
    
    if (result.success) {
      // ✅ เก็บแค่ token (ไม่เก็บรหัสผ่านแล้ว) ไว้ใช้ verify ตอนเปิดหน้าเว็บครั้งถัดไป —
      // ดู checkExistingSession() ด้านล่าง เร็วกว่าล็อกอินใหม่ทั้งชุดมาก
      localStorage.setItem('oma_token', result.token || '');
      window.AUTH_TOKEN = result.token || '';

      const loginWindow = document.getElementById('login-window');
      if (loginWindow) loginWindow.remove(); // ทำลายหน้า Login ทิ้งทันทีเพื่อความปลอดภัย
      document.getElementById('portal-workspace').style.display = 'block';

      // ส่งรายการเมนูที่ได้รับสิทธิ์ไปวาดโครงสร้างหน้าเว็บ
      rememberAccess(result.menus, result.user || result);
      buildPortalUI(result.menus, result.user || result);
    } else {
      loginMessage(result.message);
      btn.disabled = false;
      btn.innerHTML = 'เข้าสู่ระบบ';
    }
  } catch (err) {
    console.error('Auth request failed:', err);
    loginMessage('เชื่อมต่อระบบไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง');
    btn.disabled = false;
    btn.innerHTML = 'เข้าสู่ระบบ';
  }
}

// คัดลอกเฉพาะฟังก์ชันนี้ไปแทนที่ฟังก์ชันเดิมใน js/auth.js ของคุณครับ
function buildPortalUI(menus, user) {
  // กันเรียกซ้ำสอง (ดูคำอธิบาย _portalBuilt ด้านบน) — ถ้าเคย build ไปแล้วรอบหนึ่งใน
  // การโหลดหน้าเว็บครั้งนี้ ไม่ต้อง build ซ้ำอีกไม่ว่าใครจะเรียกมา
  if (_portalBuilt) return;
  _portalBuilt = true;

  const navContainer = document.getElementById('sidebarNavContainer');
  const mainContainer = document.getElementById('main');

  navContainer.innerHTML = '';
  mainContainer.innerHTML = '';
  showWho(user);
  // เปิดหน้าล่าสุดที่ดูอยู่ (กด F5 แล้วไม่เด้งกลับหน้าแรก) หรือหน้าที่ระบุในลิงก์ เช่น #finance
  const startIdx = Math.max(0, menus.findIndex(m => m.id === wantedPage(menus)));
  
  menus.forEach((menu, idx) => {
    const isDefault = idx === startIdx;
    
    // 1. สร้างปุ่มเมนูใน Sidebar ด้านซ้าย
    const navLink = document.createElement('a');
        // ไม่ใส่ href เพื่อไม่ให้แถบสถานะเบราว์เซอร์โชว์ "javascript:void(0)" ตอนชี้เมนู
    // (.nav-item มี cursor:pointer อยู่แล้ว) — role/tabindex/keydown ให้ใช้คีย์บอร์ดได้เหมือนเดิม
    navLink.setAttribute('role', 'button');
    navLink.tabIndex = 0;
    navLink.dataset.page = menu.id;
    navLink.title = menu.label;
    navLink.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); }
    });
    navLink.className = `nav-item ${isDefault ? 'active' : ''}`;
    navLink.innerHTML = `<span class="nav-icon"><i class="bi ${menu.icon}"></i></span><span class="nav-label">${menu.label}</span>`;
    navLink.onclick = function() { switchModule(menu.id, this, menu.label); };
    if (menu.isIframe) ['pointerenter', 'pointerdown', 'focus'].forEach(ev => navLink.addEventListener(ev, () => loadFrame(document.getElementById(menu.id), false)));
    navContainer.appendChild(navLink);
    
    // 2. สร้างเซกชันเนื้อหาหลัก (รองรับระบบ Iframe 100%)
    const section = document.createElement('section');
    section.id = menu.id;
    section.className = `page-section ${isDefault ? 'active' : ''}`;
    // ต่อเข้า DOM ก่อนเติมเนื้อหา — renderSettingsModule เป็น async, ถ้าต่อเข้า DOM
    // หลังเรียก จะมีช่วงสั้นๆ ที่ section ยังลอยอยู่นอกเอกสาร ทำให้ document.getElementById
    // หาลูกของมันไม่เจอถ้ามีโค้ดส่วนอื่นมาแข่งจังหวะกัน
    mainContainer.appendChild(section);

    if (menu.isIframe) {
      // โหลด iframe แบบ lazy: เมนูแรก (isDefault) โหลดทันที ส่วนที่เหลือรอจนกว่าจะถูก
      // คลิกเปิดจริง (ดู switchModule ใน main.js) — ไม่งั้นทุก child app ทั้ง 7 ตัวจะ
      // โหลดพร้อมกันหมดตั้งแต่ล็อกอิน ทำให้เว็บช้าและมี console warning จากแอปที่ไม่ได้เปิดดูด้วย
      //
      // ทุกแท็บ (รวมเมนู default) แสดง spinner แบบเดียวกันทับ iframe ไว้จนกว่าจะโหลดเสร็จ
      // (iframe.onload) แทนที่จะเห็นพื้นที่ว่างสีขาวเปล่าๆ ระหว่างรอ — ให้ทุกแอปลูกมี
      // ลักษณะตอนโหลดเหมือนกันหมด ไม่ว่าตัวแอปเองจะมีหน้าจอ loading ของตัวเองหรือไม่
      section.style.height = '100%';
            // แนบ token ของ session ให้แอปลูกยืนยันสิทธิ์กับ Hub (แอปลูกอ่านจากพารามิเตอร์ portalToken)
      const frameUrl = window.AUTH_TOKEN
        ? menu.src + (menu.src.indexOf('?') === -1 ? '?' : '&') + 'portalToken=' + encodeURIComponent(window.AUTH_TOKEN)
        : menu.src;
      const srcAttr = isDefault ? `src="${frameUrl}"` : `data-src="${frameUrl}"`;
      section.innerHTML = `
        <div class="iframe-shell">
          <div class="iframe-loading">${appSkeletonHTML(menu.id) || skeletonPageHTML()}</div>
          <iframe ${srcAttr} allow="clipboard-write" style="width: 100%; height: 100%; border: none;" onload="if(!this.getAttribute('src'))return;var f=this;setTimeout(function(){frameReady(f)},3000)"></iframe>
        </div>`;
    } else if (menu.id === 'sec-settings' && typeof renderSettingsModule === 'function') {
      // หน้า Authorization — เรนเดอร์จริงจาก js/settings.js (ไม่ใช่ placeholder)
      // โหลดเมื่อเปิดหน้านี้จริงเท่านั้น (ดู switchModule ใน main.js) ไม่ต้องดึงข้อมูลทุกครั้งที่เข้าเว็บ
      if (isDefault) renderSettingsModule(section);
      else section.dataset.lazy = '1';
    } else {
      // ส่วนเผื่อเลือกในอนาคต หากมีหน้าจอภายในหน้าบ้านเอง
      section.innerHTML = `
        <div class="p-6 bg-white rounded-xl border border-gray-200">
          <p class="text-gray-500">กำลังโหลดเนื้อหาสำหรับโมดูล ${menu.label}...</p>
        </div>`;
    }

    if (isDefault) {
      const f = section.querySelector('iframe');
      if (f) { f.dataset.seen = '1'; f.dataset.at = Date.now(); }
      rememberPage(menu.id, menu.label);
    }
  });

  // ผู้ดูแลระบบ: เตรียมข้อมูลหน้าตั้งค่าสิทธิ์ไว้ก่อนกด
  if (menus.some(m => m.id === 'sec-settings')) setTimeout(() => typeof prefetchSettings === 'function' && prefetchSettings(), 2500);
  preloadApps(menus);
}

// ===== [SPEED] โหลดแอปรอไว้ก่อนคลิก =====
// - แอปแรกพร้อมแล้ว จึงโหลดแอปที่เหลือรอไว้เบื้องหลัง "ทีละแอป" (ไม่แย่งความเร็วแอปที่กำลังดู)
//   เรียงตามที่ผู้ใช้คนนี้เปิดบ่อยที่สุดก่อน คลิกแล้วจึงขึ้นทันที
// - ชี้เมาส์/แตะเมนู = เริ่มโหลดเลยไม่รอให้คลิกเสร็จ
// - มือถือ เน็ตช้า หรือเปิดโหมดประหยัดเน็ต: ไม่โหลดรอ แค่ปลุกเซิร์ฟเวอร์ไว้เหมือนเดิม
const PRELOAD_WAIT = 12000, STALE_MS = 30 * 60000;
function loadFrame(section, viewed) {
  const f = section && section.querySelector('iframe');
  if (!f) return;
  // โหลดรอไว้นานเกิน 30 นาทีโดยยังไม่เคยเปิดดู -> โหลดใหม่ ไม่ให้เห็นตัวเลขเก่า
  const stale = viewed && !f.dataset.seen && f.dataset.at && Date.now() - f.dataset.at > STALE_MS;
  if (viewed) {
    f.dataset.seen = '1';
    try { const u = JSON.parse(localStorage.getItem('oma_use') || '{}'); u[section.id] = (u[section.id] || 0) + 1; localStorage.setItem('oma_use', JSON.stringify(u)); } catch (e) { /* ข้าม */ }
  }
  if (!f.dataset.src && !stale) return;
  if (stale) f.previousElementSibling.classList.remove('hide');
  const src = f.dataset.src || f.src;
  f.removeAttribute('data-src');
  f.dataset.at = Date.now();
  f.src = src;
}
function frameReady(f) {
  f.previousElementSibling.classList.add('hide');
  f.dataset.ready = '1';
  f.dispatchEvent(new Event('omaready'));
}
function preloadApps(menus) {
  const net = navigator.connection || {};
  const light = window.innerWidth <= 760 || net.saveData || /2g|3g/.test(net.effectiveType || '') || (navigator.deviceMemory || 8) < 4;
  if (light) {
    setTimeout(() => menus.filter(m => m.isIframe && m.warm && m.src).forEach(m => {
      fetch(m.src + (m.src.indexOf('?') === -1 ? '?' : '&') + 'warm=1', { mode: 'no-cors', credentials: 'omit' }).catch(() => {});
    }), 1500);
    return;
  }
  let use = {};
  try { use = JSON.parse(localStorage.getItem('oma_use')) || {}; } catch (e) { /* ข้าม */ }
  const rest = menus.filter(m => m.isIframe).sort((a, b) => (use[b.id] || 0) - (use[a.id] || 0));
  const ready = f => new Promise(ok => {
    if (!f || f.dataset.ready) return ok();
    f.addEventListener('omaready', ok, { once: true });
    setTimeout(ok, PRELOAD_WAIT);
  });
  (async () => {
    for (;;) {
      await ready(document.querySelector('.page-section.active iframe'));   // แอปที่กำลังดูมาก่อนเสมอ
      await new Promise(ok => setTimeout(ok, 800));
      const s = rest.map(m => document.getElementById(m.id)).find(x => x && x.querySelector('iframe[data-src]'));
      if (!s) return;
      loadFrame(s, false);
      await ready(s.querySelector('iframe'));
    }
  })();
}

// ✅ เช็คว่ามี Session เดิมที่ยัง Login ค้างอยู่ไหม (เรียกใช้ตอนเปิดหน้าเว็บ)
// เดิมฟังก์ชันนี้ล็อกอินใหม่ทั้งชุดด้วย email+password ทุกครั้งที่เปิดหน้าเว็บ (อ่านชีต
// Users/Roles/Projects สด + เขียนแถว session ใหม่ + เขียน log ใหม่ทุกครั้ง) ทำให้ทุก
// ครั้งที่เปิดเว็บช้าโดยไม่จำเป็น — เปลี่ยนมาใช้ 'verify' ด้วย token แทน ซึ่งฝั่ง Auth.gs
// cache ผลไว้แล้ว (ดู apiVerify) แค่เช็คว่า token ยังไม่หมดอายุ ไม่ต้องอ่าน/เขียนซ้ำ
// เท่าเดิม เร็วกว่ามาก — token หมดอายุเองใน 30 วัน ถ้า verify ไม่ผ่านก็แค่กลับไปหน้า login
// ให้กรอกรหัสผ่านใหม่ตามปกติ (ไม่เก็บรหัสผ่านไว้ใน localStorage อีกต่อไปด้วย ปลอดภัยกว่าเดิม)
// ===== Skeleton loading =====
// โครงหน้า (หัวเรื่อง + การ์ดสถิติ + กราฟ + ตาราง) ใช้ทั้งตอนรอ session และตอนรอแอปลูกโหลด
function skeletonPageHTML() {
  const card = '<div class="sk-card sk-grow"><span class="sk" style="height:12px;width:45%"></span><span class="sk" style="height:26px;width:65%"></span><span class="sk" style="height:10px;width:35%"></span></div>';
  let rows = '';
  for (let i = 0; i < 6; i++) rows += '<div class="sk-row"><span class="sk" style="height:14px;width:12%"></span><span class="sk sk-grow" style="height:14px"></span><span class="sk" style="height:14px;width:14%"></span><span class="sk" style="height:14px;width:10%"></span></div>';
  return '<div class="sk-page" aria-busy="true" aria-label="กำลังโหลด">'
    + '<div class="sk-row" style="align-items:center;justify-content:space-between"><span class="sk" style="height:24px;width:220px"></span><span class="sk" style="height:32px;width:120px;border-radius:10px"></span></div>'
    + '<div class="sk-row sk-wrap">' + card + card + card + card + '</div>'
    + '<div class="sk-row sk-wrap" style="flex:1;min-height:160px"><div class="sk-card sk-grow" style="flex:2"><span class="sk" style="height:12px;width:30%"></span><span class="sk sk-grow" style="min-height:120px"></span></div>'
    + '<div class="sk-card sk-grow"><span class="sk" style="height:12px;width:40%"></span><span class="sk" style="border-radius:50%;width:70%;max-width:200px;aspect-ratio:1/1;align-self:center;margin-top:8px"></span></div></div>'
    + '<div class="sk-card"><div class="sk-table">' + rows + '</div></div>'
    + '</div>';
}
function skeletonSidebarHTML() {
  let s = '<div class="sk-side">';
  for (let i = 0; i < 6; i++) s += '<div class="sk-row" style="align-items:center"><span class="sk" style="height:22px;width:22px;border-radius:6px"></span><span class="sk" style="height:12px;width:' + (55 + (i * 13) % 35) + '%"></span></div>';
  return s + '</div>';
}
// เปิดโครงหน้าทันทีถ้ามี token เดิม (ไม่ให้หน้า login แวบก่อนแล้วค่อยเปลี่ยน)
function showWorkspaceSkeleton() {
  const lw = document.getElementById('login-window');
  if (lw) lw.style.display = 'none';
  document.getElementById('portal-workspace').style.display = 'block';
  document.getElementById('sidebarNavContainer').innerHTML = skeletonSidebarHTML();
  document.getElementById('main').innerHTML = skeletonPageHTML();
}
function hideWorkspaceSkeleton() {
  const lw = document.getElementById('login-window');
  if (lw) lw.style.display = '';
  document.getElementById('portal-workspace').style.display = 'none';
  document.getElementById('sidebarNavContainer').innerHTML = '';
  document.getElementById('main').innerHTML = '';
}

async function checkExistingSession() {
  const token = localStorage.getItem('oma_token');
  if (!token) return; // ไม่มี session เดิม ให้แสดงหน้า login ตามปกติ

  // เคยเข้าแล้วในเครื่องนี้: วาดเมนูจากที่จำไว้ทันที แล้วตรวจสิทธิ์ตามหลัง
  // (แอปลูกทุกตัวตรวจ token กับ Hub เองอยู่แล้ว ข้อมูลจึงไม่หลุดถ้า token หมดอายุ)
  const known = readAccess(token);
  if (known) {
    window.AUTH_TOKEN = token;
    document.getElementById('login-window').style.display = 'none';
    document.getElementById('portal-workspace').style.display = 'block';
    buildPortalUI(known.menus, known.user);
  } else showWorkspaceSkeleton();

  try {
    const result = await postAuth({ action: 'verify', token });
    if (localStorage.getItem('oma_token') !== token) return;   // ออกจากระบบหรือเข้าใหม่ไประหว่างรอ

    if (result.success) {
      window.AUTH_TOKEN = token;
      rememberAccess(result.menus, result);
      if (known) {
        // ผู้ดูแลเปลี่ยนสิทธิ์ไปแล้ว -> วาดใหม่ให้ตรงกับสิทธิ์ปัจจุบัน
        if (JSON.stringify(known.menus) !== JSON.stringify(result.menus)) location.reload();
        else showWho(result);
        return;
      }
      const loginWindow = document.getElementById('login-window');
      if (loginWindow) loginWindow.remove();
      document.getElementById('portal-workspace').style.display = 'block';
      buildPortalUI(result.menus, result);
    } else {
      // token หมดอายุ หรือสิทธิ์ถูกถอน -> ล้าง session เก่าทิ้ง
      forgetAccess();
      if (known) location.reload();
      else hideWorkspaceSkeleton();
    }
  } catch (err) {
    console.warn('ไม่สามารถตรวจสอบ session เดิมได้:', err);
    if (known) networkNote();
    else hideWorkspaceSkeleton();
  }
}

// 🔓 ฟังก์ชัน Logout
function logoutUser() {
  const token = localStorage.getItem('oma_token');
  // แจ้ง Hub ให้ยกเลิก token ด้วย ไม่ใช่แค่ลืมในเครื่องนี้
  if (token) fetch(AUTH_API_ENDPOINT, { method: 'POST', body: JSON.stringify({ action: 'logout', token }), keepalive: true, mode: 'no-cors' }).catch(() => {});
  forgetAccess();
  localStorage.removeItem('oma_page');
  window.AUTH_TOKEN = '';
  history.replaceState(null, '', location.pathname);
  location.reload(); // รีเฟรชหน้าใหม่ทั้งหมด กลับไปหน้า Login
}

// ===== จำสิทธิ์และหน้าล่าสุดในเครื่องนี้ =====
function rememberAccess(menus, u) {
  try { localStorage.setItem('oma_access', JSON.stringify({ token: localStorage.getItem('oma_token'), menus, user: { name: u && u.name, email: u && u.email, roleLabel: u && u.roleLabel } })); } catch (e) { /* จำไม่ได้ก็แค่ช้าเหมือนเดิม */ }
}
function readAccess(token) {
  try { const a = JSON.parse(localStorage.getItem('oma_access')); return a && a.token === token && Array.isArray(a.menus) && a.menus.length ? a : null; } catch (e) { return null; }
}
function forgetAccess() { localStorage.removeItem('oma_token'); localStorage.removeItem('oma_access'); sessionStorage.removeItem('oma_settings'); }
const pageSlug = id => String(id).replace(/^sec-/, '').replace(/-dash$/, '');
function wantedPage(menus) {
  const h = decodeURIComponent(location.hash.slice(1)), m = h && menus.find(x => pageSlug(x.id) === h);
  return m ? m.id : localStorage.getItem('oma_page');
}
function rememberPage(id, label) {
  try { localStorage.setItem('oma_page', id); } catch (e) { /* ข้าม */ }
  if (location.hash.slice(1) !== pageSlug(id)) history.replaceState(null, '', '#' + pageSlug(id));
  const t = document.getElementById('pageTitle');
  if (t) t.textContent = label;
  document.title = label + ' · OMA One Stop Service';
}
window.addEventListener('hashchange', function() {
  const n = [].find.call(document.querySelectorAll('.nav-item'), x => pageSlug(x.dataset.page) === decodeURIComponent(location.hash.slice(1)));
  if (n && !n.classList.contains('active')) n.click();
});

function showWho(u) {
  const box = document.getElementById('whoBox'), name = u && (u.name || u.email);
  if (!box || !name) return;
  box.innerHTML = '<span class="who-a"></span><div class="who-t"><b></b><span></span></div>';
  box.title = name;
  box.children[0].textContent = (name.match(/[A-Za-zก-ฮ0-9]/) || ['?'])[0].toUpperCase();
  box.querySelector('b').textContent = name;
  box.querySelector('.who-t span').textContent = u.roleLabel || '';
}
function loginMessage(t) { document.getElementById('loginMsg').textContent = t || ''; }
function togglePassword() {
  const i = document.getElementById('inputPassword'), b = document.getElementById('pwShow'), show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  b.textContent = show ? 'ซ่อน' : 'แสดง';
  b.setAttribute('aria-pressed', String(show));
  i.focus();
}
function networkNote() {
  const d = document.createElement('div');
  d.className = 'net-note'; d.setAttribute('role', 'status');
  d.textContent = 'เชื่อมต่อระบบไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วลองอีกครั้ง';
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 8000);
}

// เรียกเช็ค session ทันทีที่หน้าเว็บโหลดเสร็จ
document.addEventListener('DOMContentLoaded', checkExistingSession);

// แอปลูกส่งสัญญาณเมื่อหน้าโครง (skeleton ของตัวเอง) ขึ้นแล้ว -> ค่อยซ่อน skeleton ของ Hub
// (iframe.onload ของ GAS ยิงก่อนเนื้อหาจริงเรนเดอร์ ทำให้เคยเห็นหน้าขาวเปล่า)
window.addEventListener('message', function(e) {
  // omaLangAsk = แอปลูกถามภาษา ซึ่งส่งมาหลังโครงหน้าของแอปขึ้นแล้ว ใช้แทนได้กับแอปที่ไม่มี omaChildReady
  if (!e.data || !(e.data.omaChildReady || e.data.omaLangAsk)) return;
  // ซ่อนเฉพาะโครงโหลดของแอปที่ส่งสัญญาณมา (แอปอื่นที่ยังโหลดไม่เสร็จไม่ถูกซ่อนไปด้วย)
  var frames = Array.prototype.slice.call(document.querySelectorAll('.iframe-shell iframe')), w = e.source, hit = null;
  for (var i = 0; w && !hit && i < 6; i++) { hit = frames.filter(function(f) { return f.contentWindow === w; })[0]; if (w === w.parent) break; w = w.parent; }
  if (hit) frameReady(hit);
});

// คัดลอกภาพผังองค์กรจากแอปลูก (Employee) — แอปลูกอยู่ใน iframe ซ้อนจึงเขียน clipboard เองไม่ได้
// แอปลูกส่ง omaCopyBegin ตอนผู้ใช้กดปุ่ม (ยังอยู่ในจังหวะคลิก) เราเปิด clipboard item รอไว้ แล้วค่อยเติมรูปเมื่อ omaCopyData มาถึง
(function() {
  var res = null, rej = null, src = null;
  function reply(ok) { try { src && src.postMessage({ omaCopyResult: !!ok }, '*'); } catch (e) {} }
  window.addEventListener('message', function(e) {
    var d = e.data;
    if (!d || typeof d !== 'object') return;
    if (d.omaCopyBegin) {
      src = e.source;
      try {
        if (!navigator.clipboard || !window.ClipboardItem) return;
        var p = new Promise(function(a, b) { res = a; rej = b; });
        navigator.clipboard.write([new ClipboardItem({ 'image/png': p })]).then(function() { reply(true); }, function() { reply(false); });
        src.postMessage({ omaCopyAck: 1 }, '*');
      } catch (err) { res = rej = null; }
    } else if (d.omaCopyData && res) {
      res(d.omaCopyData); res = rej = null;
    } else if (d.omaCopyAbort && rej) {
      rej(new Error('abort')); res = rej = null;
    }
  });
})();
