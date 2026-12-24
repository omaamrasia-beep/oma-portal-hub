// ⚠️ ใส่ URL Web App ของคุมสิทธิ์ที่คุณจัดทำไว้ในขั้นตอนก่อนหน้านี้
const AUTH_API_ENDPOINT = "https://script.google.com/macros/s/AKfycbwvg_N-ZAqfZVJCyRTTizomDZR3_eH0WMgmxp8gc1YqUtYL6AZte4sRJlEIqwL3zs_PJA/exec";

// เก็บ token ของ session ปัจจุบันไว้ใช้เรียก action ที่ต้องยืนยันตัวตน (เช่น หน้า
// "ตั้งค่าสิทธิ์" — getSettings/saveUser/saveRoles/... ทุกตัวต้องมี token ถึงจะผ่าน
// guardAdmin() ฝั่ง Auth.gs ได้) ไม่เก็บลง localStorage เพราะ token หมดอายุได้เอง
// อยู่แล้ว (8 ชม.) และ checkExistingSession() ก็ยิง login ใหม่ให้ทุกครั้งที่เปิดหน้าเว็บ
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
  
  if(!email || !password) { alert('กรุณากรอกข้อมูลให้ครบถ้วน'); return; }
  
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
      buildPortalUI(result.menus);
    } else {
      alert(result.message);
      btn.disabled = false;
      btn.innerHTML = 'เข้าสู่ระบบ';
    }
  } catch (err) {
    console.error('Auth request failed:', err);
    alert('ไม่สามารถเชื่อมต่อฐานข้อมูลสิทธิ์ส่วนกลางได้: ' + (err.message || err));
    btn.disabled = false;
    btn.innerHTML = 'เข้าสู่ระบบ';
  }
}

// ขอตั๋วเปิดแอปลูกจาก Hub (ใช้ครั้งเดียว อายุ 60 วินาที ผูกกับเมนูนั้น) — token หลักไม่ออกไปกับ URL อีก
async function requestTicket(menuId) {
  try {
    const r = await postAuth({ action: 'issueTicket', token: window.AUTH_TOKEN, menuId: menuId });
    if (r && r.code === 'INVALID_TOKEN') { logoutUser(); return ''; }
    return (r && r.success && r.ticket) || '';
  } catch (err) {
    console.warn('ขอตั๋วเปิดแอปไม่สำเร็จ:', err);
    return '';
  }
}

// เปิด iframe แอปลูกด้วยตั๋วใหม่ — เรียกครั้งเดียวต่อเฟรม (เมนูแรกตอน build, เมนูอื่นตอนคลิกครั้งแรก)
async function loadChildFrame(frame) {
  const base = frame.getAttribute('data-src');
  if (!base) return;
  frame.removeAttribute('data-src');                 // กันคลิกซ้ำระหว่างรอตั๋ว
  const overlay = frame.previousElementSibling;
  const ticket = await requestTicket(frame.dataset.menu);
  if (!ticket) {
    frame.setAttribute('data-src', base);            // คืนค่า เพื่อให้คลิกเมนูอีกครั้งแล้วลองใหม่ได้
    if (overlay) {
      overlay.classList.remove('hide');
      overlay.innerHTML = '<div style="padding:32px;text-align:center;color:#6b7a90">เปิดแอปไม่สำเร็จ (เชื่อมต่อระบบสิทธิ์ไม่ได้) · คลิกเมนูอีกครั้งเพื่อลองใหม่</div>';
    }
    return;
  }
  if (overlay && !overlay.querySelector('.sk-page')) overlay.innerHTML = skeletonPageHTML();
  frame.src = base + (base.indexOf('?') === -1 ? '?' : '&') + 'portalTicket=' + encodeURIComponent(ticket);
}

// คัดลอกเฉพาะฟังก์ชันนี้ไปแทนที่ฟังก์ชันเดิมใน js/auth.js ของคุณครับ
function buildPortalUI(menus) {
  // กันเรียกซ้ำสอง (ดูคำอธิบาย _portalBuilt ด้านบน) — ถ้าเคย build ไปแล้วรอบหนึ่งใน
  // การโหลดหน้าเว็บครั้งนี้ ไม่ต้อง build ซ้ำอีกไม่ว่าใครจะเรียกมา
  if (_portalBuilt) return;
  _portalBuilt = true;

  const navContainer = document.getElementById('sidebarNavContainer');
  const mainContainer = document.getElementById('main');

  navContainer.innerHTML = '';
  mainContainer.innerHTML = '';
  
  menus.forEach((menu, idx) => {
    const isDefault = idx === 0;
    
    // 1. สร้างปุ่มเมนูใน Sidebar ด้านซ้าย
    const navLink = document.createElement('a');
        // ไม่ใส่ href เพื่อไม่ให้แถบสถานะเบราว์เซอร์โชว์ "javascript:void(0)" ตอนชี้เมนู
    // (.nav-item มี cursor:pointer อยู่แล้ว) — role/tabindex/keydown ให้ใช้คีย์บอร์ดได้เหมือนเดิม
    navLink.setAttribute('role', 'button');
    navLink.tabIndex = 0;
    navLink.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); }
    });
    navLink.className = `nav-item ${isDefault ? 'active' : ''}`;
    navLink.innerHTML = `<span class="nav-icon"><i class="bi ${menu.icon}"></i></span><span class="nav-label">${menu.label}</span>`;
    navLink.onclick = function() { switchModule(menu.id, this, menu.label); };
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
      // ไม่ใส่ token ใน URL — ทุก iframe เริ่มด้วย data-src (URL เปล่า) แล้ว loadChildFrame() ขอตั๋ว
      // ใช้ครั้งเดียวอายุ 60 วินาทีจาก Hub มาต่อท้ายตอนเปิดจริง (เมนูแรกเปิดทันทีหลังสร้างเสร็จ)
      section.innerHTML = `
        <div class="iframe-shell">
          <div class="iframe-loading">${skeletonPageHTML()}</div>
          <iframe data-src="${menu.src}" data-menu="${menu.id}" allow="clipboard-write" style="width: 100%; height: 100%; border: none;" onload="if(!this.getAttribute('src'))return;var o=this.previousElementSibling;setTimeout(function(){o.classList.add('hide')},10000)"></iframe>
        </div>`;
    } else if (menu.id === 'sec-settings' && typeof renderSettingsModule === 'function') {
      // หน้า Authorization — เรนเดอร์จริงจาก js/settings.js (ไม่ใช่ placeholder)
      renderSettingsModule(section);
    } else {
      // ส่วนเผื่อเลือกในอนาคต หากมีหน้าจอภายในหน้าบ้านเอง
      section.innerHTML = `
        <div class="p-6 bg-white rounded-xl border border-gray-200">
          <p class="text-gray-500">กำลังโหลดเนื้อหาสำหรับโมดูล ${menu.label}...</p>
        </div>`;
    }

    if (isDefault) {
      const pageTitle = document.getElementById('pageTitle');
      if (pageTitle) {
        pageTitle.innerText = menu.label;
      }
    }
  });

  // เมนูแรกเปิดทันที (ขอตั๋วแล้วค่อยตั้ง src) ส่วนเมนูอื่นรอคลิก — ดู switchModule ใน main.js
  const defSec = menus[0] && document.getElementById(menus[0].id);
  const defFrame = defSec && defSec.querySelector('iframe[data-src]');
  if (defFrame) loadChildFrame(defFrame);

  // [SPEED] ปลุกแอปลูกที่ยังไม่ได้เปิด (เฉพาะที่รองรับ ?warm=1 — Hub ส่ง warm:true มาใน menus)
  // ตอนเบราว์เซอร์ว่าง เพื่อตัด cold start 2–5 วินาทีตอนผู้ใช้คลิกเปิดแท็บ ตอบสั้น ๆ ไม่โหลดหน้าเต็ม
  const warmList = menus.filter(m => m.isIframe && m.warm && m.src);
  const doWarm = () => warmList.forEach(m => {
    try { fetch(m.src + (m.src.indexOf('?') === -1 ? '?' : '&') + 'warm=1', { mode: 'no-cors', credentials: 'omit' }).catch(() => {}); } catch (e) { /* ข้าม */ }
  });
  if (warmList.length) {
    if (window.requestIdleCallback) requestIdleCallback(doWarm, { timeout: 3000 });
    else setTimeout(doWarm, 1500);
  }
}

// ✅ เช็คว่ามี Session เดิมที่ยัง Login ค้างอยู่ไหม (เรียกใช้ตอนเปิดหน้าเว็บ)
// เดิมฟังก์ชันนี้ล็อกอินใหม่ทั้งชุดด้วย email+password ทุกครั้งที่เปิดหน้าเว็บ (อ่านชีต
// Users/Roles/Projects สด + เขียนแถว session ใหม่ + เขียน log ใหม่ทุกครั้ง) ทำให้ทุก
// ครั้งที่เปิดเว็บช้าโดยไม่จำเป็น — เปลี่ยนมาใช้ 'verify' ด้วย token แทน ซึ่งฝั่ง Auth.gs
// cache ผลไว้แล้ว (ดู apiVerify) แค่เช็คว่า token ยังไม่หมดอายุ ไม่ต้องอ่าน/เขียนซ้ำ
// เท่าเดิม เร็วกว่ามาก — token หมดอายุเองใน 8 ชม. ถ้า verify ไม่ผ่านก็แค่กลับไปหน้า login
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

  showWorkspaceSkeleton();   // มี token -> โชว์โครงหน้าระหว่างรอ verify แทนหน้า login ที่จะหายไปเอง
  try {
    const result = await postAuth({ action: 'verify', token });

    if (result.success) {
      // Session ยังใช้ได้ -> ข้ามหน้า Login ไปเลย
      window.AUTH_TOKEN = token;
      const loginWindow = document.getElementById('login-window');
      if (loginWindow) loginWindow.remove();
      document.getElementById('portal-workspace').style.display = 'block';
      buildPortalUI(result.menus);
    } else {
      // token หมดอายุ หรือสิทธิ์ถูกถอน -> ล้าง session เก่าทิ้ง
      localStorage.removeItem('oma_token');
      hideWorkspaceSkeleton();
    }
  } catch (err) {
    console.warn('ไม่สามารถตรวจสอบ session เดิมได้:', err);
    hideWorkspaceSkeleton();
  }
}

// 🔓 ฟังก์ชัน Logout
function logoutUser() {
  localStorage.removeItem('oma_token');
  window.AUTH_TOKEN = '';
  location.reload(); // รีเฟรชหน้าใหม่ทั้งหมด กลับไปหน้า Login
}

// เรียกเช็ค session ทันทีที่หน้าเว็บโหลดเสร็จ
document.addEventListener('DOMContentLoaded', checkExistingSession);

// แอปลูกส่งสัญญาณเมื่อหน้าโครง (skeleton ของตัวเอง) ขึ้นแล้ว -> ค่อยซ่อน skeleton ของ Hub
// (iframe.onload ของ GAS ยิงก่อนเนื้อหาจริงเรนเดอร์ ทำให้เคยเห็นหน้าขาวเปล่า)
window.addEventListener('message', function(e) {
  if (!e.data || !e.data.omaChildReady) return;
  document.querySelectorAll('.page-section.active .iframe-loading').forEach(function(el) { el.classList.add('hide'); });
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
