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

    // โหลด iframe ของ child app แบบ lazy — ตั้ง src จริงตอนคลิกเปิดครั้งแรกเท่านั้น
    // (ดูจุดตั้ง data-src ใน buildPortalUI ของ js/auth.js)
    const lazyFrame = targetSection.querySelector('iframe[data-src]');
    if (lazyFrame) {
      // ขอตั๋วใช้ครั้งเดียวจาก Hub แล้วเปิด iframe (ดู loadChildFrame ใน js/auth.js)
      loadChildFrame(lazyFrame);
    }
  }

  const pageTitle = document.getElementById('pageTitle');
  if (pageTitle) {
    pageTitle.innerText = title;
  }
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
