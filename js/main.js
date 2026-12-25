// ฟังก์ชันสลับหน้าโมดูล
function switchModule(targetId, element, title) {
  // ลบคลาสแอคทีฟจากปุ่มเมนูและเซกชันเดิมทั้งหมด
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
  
  // เปิดการทำงานให้เมนูและเซกชันใหม่
  if(element) element.classList.add('active');
  
  const targetSection = document.getElementById(targetId);
  if(targetSection) {
    targetSection.classList.add('active');
    if (targetSection.dataset.lazy) { delete targetSection.dataset.lazy; renderSettingsModule(targetSection); }

    // โหลด iframe ของ child app แบบ lazy — ตั้ง src จริงตอนคลิกเปิดครั้งแรกเท่านั้น
    // (ดูจุดตั้ง data-src ใน buildPortalUI ของ js/auth.js)
    const lazyFrame = targetSection.querySelector('iframe[data-src]');
    if (lazyFrame) {
            // ส่ง token ของ session ให้แอปลูกยืนยันสิทธิ์กับ Hub (ชื่อ key ต้องตรงกับที่ auth.js เก็บไว้)
      const tk = sessionStorage.getItem('oma_token') || '';
      const base = lazyFrame.dataset.src;
      lazyFrame.src = tk && base.indexOf('portalToken=') === -1
        ? base + (base.indexOf('?') === -1 ? '?' : '&') + 'portalToken=' + encodeURIComponent(tk)
        : base;
      lazyFrame.removeAttribute('data-src');
    }
  }

  rememberPage(targetId, title);
}

// ฟังก์ชันย่อขยายแถบเมนูด้านข้าง
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if(sidebar) sidebar.classList.toggle('collapsed');
}

function isSidebarInteractionTarget(target) {
  if (!(target instanceof Element)) return false;
  return target.closest('#sidebar') || target.closest('.topbar-toggle') || target.closest('.sidebar-hint-button');
}

function collapseSidebarOnOutsideInteraction(event) {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar || sidebar.classList.contains('collapsed')) return;
  if (window.innerWidth > 760) return;   // จอใหญ่: เมนูอยู่กับที่ ย่อ/ขยายเมื่อกดปุ่มเท่านั้น
  if (isSidebarInteractionTarget(event.target)) return;
  sidebar.classList.add('collapsed');
}

document.addEventListener('click', collapseSidebarOnOutsideInteraction);
document.addEventListener('focusin', collapseSidebarOnOutsideInteraction);

// คลิกในหน้าลูก (iframe ข้ามโดเมน) ไม่ยิง click มาที่หน้าหลัก และ focusin ก็ไม่ยิงเสมอไป
// เลยดักตอนหน้าหลักเสียโฟกัส (blur) แล้วดูว่าโฟกัสไปอยู่ที่ iframe หรือไม่
window.addEventListener('blur', function () {
  setTimeout(function () {
    const a = document.activeElement;
    if (a && a.tagName === 'IFRAME') collapseSidebarOnOutsideInteraction({ target: a });
  }, 0);
});

// ==========================================
// --- UI CONTROLS (Sidebar & Sections) ---
// ==========================================

// ฟังก์ชันย่อ/ขยาย Sidebar หลัก
window.toggleSidebar = function() { 
  const c = document.getElementById('sidebar').classList.toggle('collapsed');
  if (window.innerWidth > 760) try { localStorage.setItem('oma_nav', c ? 'rail' : 'full'); } catch (e) { /* ข้าม */ }
};

// ฟังก์ชันเปิด/ปิด เมนูลูก (Submenu)
window.toggleSub = function(subId, element) {
  const subMenu = document.getElementById(subId);
  const arrow = element.querySelector('.nav-arrow');
  const isOpen = subMenu.classList.contains('open');

  document.querySelectorAll('.nav-sub').forEach(el => el.classList.remove('open'));
  document.querySelectorAll('.nav-arrow').forEach(el => el.style.transform = 'rotate(0deg)');

  if (!isOpen) {
    subMenu.classList.add('open');
    if(arrow) arrow.style.transform = 'rotate(180deg)';
  }
};

// ฟังก์ชันหลักในการสลับหน้าจอเว็บแอป
window.loadPage = function(sectionId, element, customTitle = null) {
  // 1. จัดการแถบ Active ในเมนู Sidebar
  document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));
  document.querySelectorAll('.nav-sub-item').forEach(a => a.classList.remove('active'));
  
  if(element) {
    element.classList.add('active');
    if(element.classList.contains('nav-sub-item')) {
       element.closest('.nav-sub').previousElementSibling.classList.add('active');
    } else {
       document.querySelectorAll('.nav-sub').forEach(el => el.classList.remove('open'));
       document.querySelectorAll('.nav-arrow').forEach(el => el.style.transform = 'rotate(0deg)');
    }
  }

  // 2. ซ่อนทุกหน้า และแสดงเฉพาะหน้าที่เลือก
  document.querySelectorAll('.page-section').forEach(sec => {
    sec.classList.remove('active');
    sec.style.display = 'none'; 
  });
  
  const targetSec = document.getElementById(sectionId);
  if(targetSec) {
    targetSec.classList.add('active');
    targetSec.style.display = 'block'; 
  }

  // 3. เปลี่ยนหัวข้อหน้าจอหลัก (Title)
  const pageMeta = {
    'sec-projects-dash': { title: 'ข้อมูลโครงการ (Project Info)' },
    'sec-finance-dash': { title: 'การเงิน (Finance)' },
    'sec-wbs-dash': { title: 'ความคืบหน้า (Work Progress)' },
    'sec-assets-dash': { title: 'อุปกรณ์โครงการ (Assets)' },
    'sec-vehicles-dash': { title: 'รถ (Vehicle)' },
    'sec-kpi-dash': { title: 'KPI Dashboard' },
    'sec-solar-dash': { title: 'Solar Monitoring' },
    'sec-employee-dash': { title: 'ข้อมูลพนักงาน (Employee Info)' },
    'sec-labroom-dash': { title: 'LabTest Room' }
  };

  let meta = pageMeta[sectionId] || { title: customTitle || 'อยู่ระหว่างพัฒนา' };
  const pageTitle = document.getElementById('pageTitle');
  if (pageTitle) {
    pageTitle.innerText = meta.title;
  }

  // 4. โหลดข้อมูลตามหน้าที่เรียกใช้งานแบบ Dynamic
  if(sectionId === 'sec-projects-dash' && typeof fetchDashboardData === 'function') {
    fetchDashboardData();
  }
  if(sectionId === 'sec-kpi-dash' && typeof initKpiSystem === 'function') {
    setTimeout(() => { initKpiSystem(); }, 100);
  }
  if (sectionId === 'sec-impact-glass' && typeof initImpactGlass === 'function') {
    setTimeout(function() { initImpactGlass(); }, 100);
  }
};

// จอมือถือ: เริ่มแบบปิดเมนูไว้ และปิดเมนูให้เองหลังเลือกหน้า
(function () {
  const small = window.matchMedia('(max-width: 760px)');
  const close = function () {
    const sidebar = document.getElementById('sidebar');
    if (small.matches && sidebar) sidebar.classList.add('collapsed');
  };
  const start = function () {
    document.getElementById('sidebar').classList.toggle('collapsed', small.matches || localStorage.getItem('oma_nav') === 'rail');
  };
  start();
  small.addEventListener('change', start);
  document.addEventListener('click', function (e) {
    if (e.target instanceof Element && e.target.closest('#sidebar .nav-item')) close();
  });
})();
