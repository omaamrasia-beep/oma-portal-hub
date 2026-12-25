// ============================================================
//  js/settings.js — หน้า "ตั้งค่าสิทธิ์" (เฉพาะ Admin)
// ============================================================
//  คุยกับ Auth.gs ตัวเดียวกับที่ auth.js ใช้ login (AUTH_API_ENDPOINT) แต่ action
//  พวกนี้ต้องมี token แนบไปด้วยเสมอ (guardAdmin() ฝั่ง Auth.gs เช็คจาก token ไม่ใช่
//  email/password) — window.AUTH_TOKEN ถูกตั้งไว้แล้วตอน login/checkExistingSession
//  สำเร็จใน auth.js
// ============================================================

let SETTINGS_DATA = null;
let SETTINGS_TAB = 'users';

// รายชื่อโครงการที่ยัง Active จากไฟล์ Project List / WBS จริง — ใช้เป็นตัวช่วย autocomplete
// ในแท็บ "โครงการ" เท่านั้น (พิมพ์เองได้ตามปกติ ไม่ได้บังคับเลือกจาก list นี้) ถ้ามีโครงการ
// ใหม่ที่ยังไม่อยู่ใน list นี้ ก็แค่พิมพ์รหัส/ชื่อเองแล้วกด "+ เพิ่มแถว" ตามปกติได้เลย
const KNOWN_PROJECTS = {
  "SI2019038": "ซื้อขายพร้อมติดตั้งจอ LED พร้อมอุปกรณ์ประกอบ",
  "SI2020059": "ซื้อขายพร้อมติดตั้งอุปกรณ์ Ethernet Switch Layer 3",
  "ISS2022024": "ซื้อขายพร้อมติดตั้งระบบวิทยุสื่อสาร แบบดิจิตอล พร้อมอุปกรณ์ประกอบการใช้งาน ในพื้นที่ กฟก.1 ในพื้นที่รวม 7 จังหวัด เฟส 2",
  "NB230001": "ซื้อขายโครงการประหยัดพลังงานแบบรับประกันผลการประหยัด โครงการติดตั้งระบบผลิตไฟฟ้าจากพลังงานแสงอาทิตย์ (Solar Cell) แบบติดตั้งบนหลังคา (Roof Top) ขนาดกำลังพิกัดรวม 321.6 kWdc",
  "ITS180291.1": "SCADA for Pink Line project #ABB",
  "ISS2023045": "จัดซื้อพร้อมติดตั้งวิทยุสื่อสาร สฟ ตาพระยา จังหวัดสระแก้ว",
  "ITS210014": "Park and Ride Building and SSS Modification for Pink Line",
  "ISS2022045": "ปรับปรุงประสิทธิภาพระบบควบคุมและป้องกันสถานีไฟฟ้า ระยะที่ 1",
  "ITS230013": "ซื้อขายเครื่องผลิตแผ่นป้ายทะเบียนรถแบบอัตโนมัติ พร้อมติดตั้ง จำนวน 1 ระบบ (จำนวน 2 ชุด)",
  "ISS2024055": "จัดซื้อแผ่นฟิล์มความร้อน Hot Stamping Film",
  "ISS2021045": "ปรับปรุงระบบป้องกัน เพื่อทดแทนผลิตภัณฑ์ ABB และ SIEMENS ให้รองรับเทคโนโลยี IEC61850",
  "ISS2022069": "บริการที่ปรึกษาโครงการจ้างเหมาปรับปรุงระบบป้องกัน เพื่อทดแทนผลิตภัณฑ์ ABB และ SIEMENS ให้รองรับเทคโนโลยี IEC61850 (บันทึกข้อตกลงแก้ไขเพิ่มเติม) i-service",
  "ISS2022074": "บริการที่ปรึกษาโครงการจ้างเหมาปรับปรุงระบบป้องกัน เพื่อทดแทนผลิตภัณฑ์ ABB และ SIEMENS ให้รองรับเทคโนโลยี IEC61850-NARI",
  "ISS2022075": "ปรับปรุงระบบป้องกัน เพื่อทดแทนผลิตภัณฑ์ ABB และ SIEMENS ให้รองรับเทคโนโลยี IEC61850 (ข้อตกลงแก้ไขเพิ่มเติม ครั้งที่ 1)",
  "ISS2023020": "บริการที่ปรึกษาโครงการจ้างเหมาปรับปรุงระบบป้องกัน เพื่อทดแทนผลิตภัณฑ์ ABB และ SIEMENS ให้รองรับเทคโนโลยี IEC61850 (บันทึกข้อตกลงแก้ไขเพิ่มเติม ครั้งที่ 1) NARI",
  "ISS2023021": "บริการที่ปรึกษาโครงการจ้างเหมาปรับปรุงระบบป้องกัน เพื่อทดแทนผลิตภัณฑ์ ABB และ SIEMENS ให้รองรับเทคโนโลยี IEC61850 (บันทึกข้อตกลงแก้ไขเพิ่มเติม ครั้งที่ 1) i-service",
  "MA2024022": "บำรุงรักษาศูนย์ควบคุมระบบป้องกันน้ำท่วมกรุงเทพมหานคร",
  "NB230004": "ติดตั้งระบบผลิตไฟฟ้าจากพลังงานแสงอาทิตย์ แบบติดตั้งบนหลังคา ขนาดกำลังการผลิต 495 kWp และ 132 kWp โรงเรียนพระหฤทัยดอนเมือง",
  "ITS240108": "Active intermediate",
  "ITS240119": "New Model Pivot Switch",
  "ITS240068": "Spur Line Norming Point Installation",
  "NB230002": "ติดตั้งระบบผลิตไฟฟ้าจากพลังงานแสงอาทิตย์ แบบติดตั้งบนหลังคา ขนาดกำลังการผลิต 672 kWp โรงเรียนพระหฤทัยคอนแวนต์",
  "NB230003": "ติดตั้งระบบผลิตไฟฟ้าจากพลังงานแสงอาทิตย์ แบบติดตั้งบนหลังคา ขนาดกำลังการผลิต 605 kWp และ 100 kWp โรงเรียนพระหฤทัยนนทบุรี",
  "ISS2024018": "ปรับปรุงระบบกล้องโทรทัศน์วงจรปิด (CCTV)พร้อมอุปกรณ์ประกอบและการเชื่อมโยงสัญญาณไปยังกองรักษาการณ์ประจำพระราชฐาน วังสระปทุม",
  "ITS250053": "Antivirus Symantec Endpoint Protection (24 Months)",
  "ITS220007": "Additional Works at Spur Line of Pink Line",
  "MA2025049": "บำรุงรักษาระบบกล้องโทรทัศน์วงจรปิด (CCTV)พร้อมอุปกรณ์ประกอบ และการเชื่อมโยงสัญญาณไปยังกองรักษาการณ์ประจำพระราชฐานหรือสถานีตำรวจนครบครบาลโดยรอบเขตพระราชฐานและสถานที่สำคัญ",
  "MA2025048": "บำรุงรักษาระบบเครือข่ายสื่อสารของกรุงเทพมหานคร",
  "MA2025031": "บำรุงรักษาและซ่อมแชมแก้ไขเครื่องจักรผลิตแผ่นป้ายทะเบียนรถแบบอัดโนมัติ ประจำปีงบประมาณ พ.ศ. 2569",
  "ITS190178.1": "Power Rail - Pink Line #Pandrol",
  "ITS190178.2": "Power Rail - Yellow Line #Pandrol",
  "ISS2025047": "SCADA บึงทองหลาง",
  "MA2026010": "Maintenance Service for Fiber Optic Transmission Equipment (FOTE) System 10 months (1 Mar-31 Dec 2026)",
  "MA2025044": "บำรุงรักษาสายสัญญาณและอุปกรณ์จัดการเครือข่ายของกรุงเทพมหานคร",
  "ISS2024039": "รายการค่าใช้จ่ายในการจัดหาพร้อมติดตั้ง เครื่ื่องวัดระดับน้ำในคลอง 68 จุด",
  "MA2026022": "จ้างเหมาตรวจซ่อมและบำรุงรักษาระบบวิทยุสื่อสารแบบ Digital",
  "ISS2023044": "จ้างเหมาติดตั้งสายใยแก้วนำแสงรองรับงาน SCADA/DMS",
  "ISS2025008": "ก่อสร้างระบบไหลเวียนน้ำคลองไผ่สิงโต",
  "ITS250052": "Sprocket spare part for gold line",
  "ITS250066": "งานพัฒนาโปรแกรมบริหารงานบำรุงรักษาเชิงป้องกัน และงานแจ้งซ่อม"
};

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg,#D62828,#b71c1c)', 'linear-gradient(135deg,#1A5276,#154360)',
  'linear-gradient(135deg,#1E8449,#186a37)', 'linear-gradient(135deg,#8B5CF6,#6d28d9)',
  'linear-gradient(135deg,#D68910,#b3720c)'
];
function avatarHtml(email, name, sizePx) {
  // รูปกับตัวอักษรสี (fallback) วางซ้อนกันไว้ทั้งคู่เสมอ — ถ้าโหลดรูปสำเร็จจะบังตัวอักษร
  // ไว้ ถ้าโหลดพัง (onerror) แค่ลบ <img> ทิ้ง ตัวอักษรที่วางไว้ข้างใต้อยู่แล้วก็โผล่ออกมา
  // เอง ไม่ต้องประกอบ HTML string ใหม่ตอน error
  const size = sizePx || 34;
  const photos = (SETTINGS_DATA && SETTINGS_DATA.employeePhotos) || {};
  const photo = photos[String(email || '').trim().toLowerCase()];
  const bg = AVATAR_GRADIENTS[_avatarColorIdx_(email)];
  const wrapStyle = 'width:' + size + 'px;height:' + size + 'px;border-radius:50%;flex-shrink:0;overflow:hidden;position:relative;';
  const fallbackStyle = 'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:\'Prompt\',sans-serif;font-weight:700;color:#fff;font-size:' + Math.round(size * 0.36) + 'px;background:' + bg + ';';
  const fallback = '<div style="' + fallbackStyle + '">' + escHtml(_initials_(name, email)) + '</div>';
  const img = photo ? '<img src="' + escHtml(photo) + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" onerror="this.remove()">' : '';
  return '<div style="' + wrapStyle + '">' + fallback + img + '</div>';
}
function _initials_(name, email) {
  // ชื่อไทยตัดอักษรแรกมาทำ initials ไม่ได้ตรงๆ (สระนำอย่าง "ไ"/"เ" แยกจากพยัญชนะ
  // ทำให้ได้ตัวย่อที่อ่านไม่รู้เรื่อง) ใช้ initials จากอีเมลแทนถ้าชื่อเป็นภาษาไทย
  const n = String(name || '').trim();
  if (n && !/[฀-๿]/.test(n)) {
    const parts = n.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return n.slice(0, 2).toUpperCase();
  }
  return String(email || '').split('@')[0].slice(0, 2).toUpperCase();
}
function _avatarColorIdx_(email) {
  const s = String(email || '');
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % AVATAR_GRADIENTS.length;
}

function escHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

async function settingsApi(action, payload) {
  const res = await fetch(AUTH_API_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify(Object.assign({ action, token: window.AUTH_TOKEN }, payload || {}))
  });
  return JSON.parse(await res.text());
}

function settingsToast(msg, isError) {
  const old = document.querySelector('.as-toast');
  if (old) old.remove();
  const el = document.createElement('div');
  el.className = 'as-toast' + (isError ? ' bad' : '');
  el.setAttribute('role', isError ? 'alert' : 'status');
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), isError ? 5000 : 2600);
}

/* ── โหลดข้อมูล: เห็นของเดิมทันที แล้วขอค่าใหม่เบื้องหลัง ─────────────
   ผลล่าสุดเก็บใน sessionStorage ของแท็บนี้ (ปิดแท็บหรือออกจากระบบ = หาย) ผูกกับ token */
const SET_KEY = 'oma_settings';
let _setReq = null, _setAt = 0;
function settingsSnapshot() {
  if (SETTINGS_DATA) return true;
  try {
    const s = JSON.parse(sessionStorage.getItem(SET_KEY) || 'null');
    if (s && s.t === String(window.AUTH_TOKEN).slice(-12)) { SETTINGS_DATA = s.d; return true; }
  } catch (e) { /* ไม่มีของเดิม */ }
  return false;
}
function settingsKeep(r) {
  SETTINGS_DATA = r;
  _setAt = Date.now();
  try { sessionStorage.setItem(SET_KEY, JSON.stringify({ t: String(window.AUTH_TOKEN).slice(-12), d: r })); } catch (e) { /* ข้าม */ }
}
function fetchSettings() {
  if (!_setReq) _setReq = settingsApi('getSettings', { lite: 1 }).finally(() => { _setReq = null; });
  return _setReq;
}
// เรียกหลังเข้าสู่ระบบ (เฉพาะ admin) ให้ข้อมูลพร้อมก่อนกดเมนู
function prefetchSettings() {
  if (_setAt) return;
  fetchSettings().then(r => { if (r.success && !_setAt) { r.employeePhotos = r.employeePhotos || (SETTINGS_DATA || {}).employeePhotos; settingsKeep(r); } }).catch(() => {});
}
let _photoAsked = false;
function fetchPhotos(container) {
  if (_photoAsked || (SETTINGS_DATA && SETTINGS_DATA.employeePhotos)) return;
  _photoAsked = true;
  settingsApi('getPhotos', {}).then(r => {
    if (!r.success || !SETTINGS_DATA) return;
    SETTINGS_DATA.employeePhotos = r.photos || {};
    settingsKeep(SETTINGS_DATA);
    if (container.isConnected && !asBusy()) drawSettings(container);
  }).catch(() => {});
}
// กำลังแก้อยู่ ห้ามวาดทับ
function asBusy() {
  return !!document.querySelector('.as-ov') || asDirty().length > 0 || !!PROJ_DRAFT ||
    !!(document.activeElement && document.activeElement.closest && document.activeElement.closest('#sec-settings input'));
}

async function renderSettingsModule(container) {
  if (!container) return;
  const had = settingsSnapshot();
  if (had) { drawSettings(container); fetchPhotos(container); if (Date.now() - _setAt < 15000) return; }
  else container.innerHTML = settingsSkeleton();
  let r;
  try { r = await fetchSettings(); } catch (e) { r = { success: false, message: 'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง' }; }
  if (!container.isConnected) return;
  if (!r.success) {
    if (had) return settingsToast(r.message || 'โหลดข้อมูลไม่สำเร็จ', true);
    container.innerHTML = '<div class="as"><div class="as-empty"><p>' + escHtml(r.message || 'โหลดข้อมูลไม่สำเร็จ') + '</p><button class="as-b pri" id="asRetry">ลองใหม่</button></div></div>';
    container.querySelector('#asRetry').onclick = () => renderSettingsModule(container);
    return;
  }
  const photos = r.employeePhotos || (SETTINGS_DATA || {}).employeePhotos;
  const same = SETTINGS_DATA && JSON.stringify(Object.assign({}, SETTINGS_DATA, { employeePhotos: 0 })) === JSON.stringify(Object.assign({}, r, { employeePhotos: 0 }));
  if (asBusy()) return;                 // มีของที่ยังไม่บันทึก ใช้ชุดที่กำลังแก้ต่อไป
  r.employeePhotos = photos;
  settingsKeep(r);
  if (!same) drawSettings(container);
  fetchPhotos(container);
}

function settingsSkeleton() {
  const sk = (w, h, r) => '<span class="sk" style="width:' + w + ';height:' + h + 'px' + (r ? ';border-radius:' + r + 'px' : '') + '"></span>';
  let rows = '';
  for (let i = 0; i < 8; i++) rows += '<div class="as-u" aria-hidden="true">' + sk('40px', 40, 20) + '<span class="as-u-n" style="display:grid;gap:7px">' + sk((38 + i * 17 % 30) + '%', 14) + sk('45%', 11) + '</span>' + sk('110px', 26, 13) + sk('120px', 14) + '</div>';
  return '<div class="as" aria-busy="true" aria-label="กำลังโหลด"><h2 class="as-h">ตั้งค่าสิทธิ์</h2><div class="as-tabs">' + sk('104px', 44, 10) + sk('150px', 44, 10) + sk('96px', 44, 10) +
    '</div><div class="as-bar">' + sk('min(100%,340px)', 44, 10) + '<span class="as-sp"></span>' + sk('120px', 44, 10) + '</div><div class="as-list">' + rows + '</div></div>';
}

/* ── โครงหน้า ─────────────────────────────────────────────────── */
function drawSettings(container) {
  if (!container || !container.isConnected) return;
  if (['users', 'roles', 'projects'].indexOf(SETTINGS_TAB) < 0) SETTINGS_TAB = 'users';
  const s = SETTINGS_DATA;
  const tabs = [['users', 'ผู้ใช้งาน', s.users.length], ['roles', 'สิทธิ์ตามตำแหน่ง', s.roles.length], ['projects', 'โครงการ', s.projects.length]];
  const top = container.scrollTop;
  container.innerHTML = '<div class="as"><h2 class="as-h">ตั้งค่าสิทธิ์</h2><div class="as-tabs" role="tablist">' +
    tabs.map(t => '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (SETTINGS_TAB === t[0]) + '"><span>' + t[1] + '</span><i>' + t[2] + '</i></button>').join('') +
    '</div><div id="settingsTabBody"></div></div>';
  container.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { SETTINGS_TAB = b.dataset.tab; drawSettings(container); container.scrollTop = 0; }));
  const body = container.querySelector('#settingsTabBody');
  ({ users: renderUsersTab, roles: renderRolesTab, projects: renderProjectsTab })[SETTINGS_TAB](body);
  container.scrollTop = top;
}
function redrawSettings() { settingsKeep(SETTINGS_DATA); drawSettings(document.getElementById('sec-settings')); }

const roleOf = id => SETTINGS_DATA.roles.find(r => r.role === id) || { role: id, label: id || '—', menuIds: [], projectScope: 'own', active: true };
const pickable = () => SETTINGS_DATA.menus.filter(m => !m.adminOnly);
const sw = (on, attrs, label, off) => '<button type="button" role="switch" class="as-sw" aria-checked="' + !!on + '" aria-label="' + escHtml(label) + '"' + (off ? ' disabled' : '') + ' ' + attrs + '></button>';

/* ── ผู้ใช้งาน ─────────────────────────────────── */
let U_Q = '', U_R = '';
function renderUsersTab(body) {
  const s = SETTINGS_DATA, cnt = {};
  s.users.forEach(u => { cnt[u.role] = (cnt[u.role] || 0) + 1; });
  if (U_R && !cnt[U_R]) U_R = '';
  body.innerHTML = '<div class="as-bar"><label class="as-find"><i class="bi bi-search"></i><input type="search" id="uFind" placeholder="ค้นหาชื่อหรืออีเมล" aria-label="ค้นหาชื่อหรืออีเมล" value="' + escHtml(U_Q) + '"></label>' +
    '<span class="as-sp"></span><button class="as-b pri" id="btnAddUser"><i class="bi bi-plus-lg"></i><span>เพิ่มผู้ใช้</span></button></div>' +
    '<div class="as-chips" role="group" aria-label="ตำแหน่ง"><button data-r="" aria-pressed="' + !U_R + '"><span>ทั้งหมด</span><b>' + s.users.length + '</b></button>' +
    s.roles.filter(r => cnt[r.role]).map(r => '<button data-r="' + escHtml(r.role) + '" aria-pressed="' + (U_R === r.role) + '"><span>' + escHtml(r.label) + '</span><b>' + cnt[r.role] + '</b></button>').join('') + '</div>' +
    '<div class="as-list" id="uList"></div>';
  const list = body.querySelector('#uList');
  const draw = () => {
    const q = U_Q.trim().toLowerCase();
    const rows = s.users.filter(u => (!U_R || u.role === U_R) && (!q || (u.email + ' ' + u.name).toLowerCase().indexOf(q) >= 0));
    list.innerHTML = rows.map(u => {
      const r = roleOf(u.role), all = r.projectScope === 'all';
      const pj = all ? '<span>ทุกโครงการ</span>' : u.projects.length ? '<span title="' + escHtml(u.projects.join(', ')) + '">' + u.projects.length + ' โครงการ</span>' : '<span class="as-w">ยังไม่ผูกโครงการ</span>';
      return '<button class="as-u' + (u.active ? '' : ' off') + '" data-edit="' + escHtml(u.email) + '">' + avatarHtml(u.email, u.name, 40) +
        '<span class="as-u-n"><b>' + escHtml(u.name || u.email) + '</b><small>' + escHtml(u.email) + '</small></span>' +
        '<span class="as-u-t"><em>' + escHtml(r.label) + '</em>' + (u.active ? '' : '<em class="g">ปิดใช้งาน</em>') + (u.active && u.firstLogin === 'Y' ? '<em class="y">ยังไม่เปลี่ยนรหัส</em>' : '') + '</span>' +
        '<span class="as-u-p">' + pj + '</span><i class="bi bi-chevron-right"></i></button>';
    }).join('') || '<div class="as-empty">ไม่พบผู้ใช้ที่ค้นหา</div>';
    list.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => userModal(s.users.find(u => u.email === b.dataset.edit)));
  };
  draw();
  body.querySelector('#uFind').oninput = e => { U_Q = e.target.value; draw(); };
  body.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { U_R = b.dataset.r; body.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  body.querySelector('#btnAddUser').onclick = () => userModal(null);
}

const roleSees = r => r.role === 'admin' ? 'ทุกเมนู' : (r.menuIds || []).filter(id => pickable().some(m => m.id === id)).length + ' เมนู';
function userModal(user) {
  const s = SETTINGS_DATA, isNew = !user, prev = document.activeElement;
  const u = user || { email: '', name: '', role: '', projects: [], active: true, allowedMenus: '' };
  const spec = String(u.allowedMenus || '').trim();
  const st = {
    role: u.role, projects: u.projects.slice(), active: u.active, q: '', pass: isNew,
    own: u.role !== 'admin' && !!spec,
    menus: /^all(exceptsettings)?$/i.test(spec) ? pickable().map(m => m.id) : spec.split(',').map(x => x.trim()).filter(Boolean)
  };
  const ov = document.createElement('div');
  ov.className = 'as-ov';
  ov.innerHTML = '<form class="as-dr" role="dialog" aria-modal="true" aria-label="' + (isNew ? 'เพิ่มผู้ใช้' : 'แก้ไขผู้ใช้') + '" novalidate autocomplete="off">' +
    '<header><div id="mIdentity"></div><button type="button" class="as-x" data-x aria-label="ปิด"><i class="bi bi-x-lg"></i></button></header><div class="as-dr-b">' +
    (isNew ? '<label class="as-f"><span>อีเมล</span><input id="mEmail" type="email" inputmode="email" autocomplete="off"></label>' : '') +
    '<label class="as-f"><span>ชื่อ-นามสกุล</span><input id="mName" type="text" autocomplete="off" value="' + escHtml(u.name) + '"></label>' +
    '<fieldset class="as-f"><legend>ตำแหน่ง</legend><div class="as-pick" id="mRoles">' + s.roles.filter(r => r.active || r.role === u.role).map(r =>
      '<button type="button" role="radio" data-role="' + escHtml(r.role) + '"><b>' + escHtml(r.label) + '</b><small><span>' + roleSees(r) + '</span> · <span>' + (r.projectScope === 'all' ? 'ทุกโครงการ' : 'เฉพาะโครงการที่เลือก') + '</span></small></button>').join('') + '</div></fieldset>' +
    '<fieldset class="as-f" id="mProjWrap"><legend>โครงการที่เห็น</legend><div id="mProjChips" class="as-tags"></div>' +
      '<label class="as-find"><i class="bi bi-search"></i><input id="mProjSearch" type="search" placeholder="ค้นหารหัสหรือชื่อโครงการ" aria-label="ค้นหารหัสหรือชื่อโครงการ"></label><div class="as-opts" id="mProjects"></div></fieldset>' +
    '<fieldset class="as-f" id="mMenuWrap"><legend>เมนูที่เห็น</legend><div class="as-seg" id="mOwn"><button type="button" data-o="0">ตามตำแหน่ง</button><button type="button" data-o="1">กำหนดเฉพาะคนนี้</button></div><div class="as-tg" id="mMenus"></div></fieldset>' +
    '<div class="as-f" id="mPassWrap"></div>' +
    '<div class="as-line"><span><b>เปิดใช้งานบัญชีนี้</b><small>ปิดแล้วเข้าสู่ระบบไม่ได้ ข้อมูลยังอยู่</small></span>' + sw(u.active, 'id="mActive"', 'เปิดใช้งานบัญชีนี้') + '</div>' +
    '</div><footer>' + (isNew ? '' : '<button type="button" class="as-b del" id="mDel">ลบ</button>') + '<p id="mErr" role="alert"></p><button type="button" class="as-b" data-x>ยกเลิก</button><button type="submit" class="as-b pri" id="mSave">บันทึก</button></footer></form>';
  document.body.appendChild(ov);
  const $ = q => ov.querySelector(q), email = () => isNew ? $('#mEmail').value.trim().toLowerCase() : u.email;

  const ident = () => { $('#mIdentity').innerHTML = avatarHtml(email(), $('#mName').value, 44) + '<span class="as-u-n"><b>' + escHtml($('#mName').value.trim() || (isNew ? 'ผู้ใช้ใหม่' : u.email)) + '</b><small>' + escHtml(email() || ' ') + '</small></span>'; };
  const drawRole = () => {
    const r = roleOf(st.role), adm = st.role === 'admin';
    ov.querySelectorAll('[data-role]').forEach(b => b.setAttribute('aria-checked', b.dataset.role === st.role));
    $('#mProjWrap').hidden = !st.role || r.projectScope === 'all';
    $('#mMenuWrap').hidden = !st.role;
    $('#mOwn').hidden = adm;
    ov.querySelectorAll('[data-o]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.o === '1') === st.own));
    const on = adm ? s.menus.map(m => m.id) : st.own ? st.menus : r.menuIds || [];
    $('#mMenus').innerHTML = (adm ? s.menus : pickable()).map(m => '<button type="button" data-m="' + escHtml(m.id) + '" aria-pressed="' + (on.indexOf(m.id) >= 0) + '"' + (st.own ? '' : ' disabled') + '><i class="bi ' + escHtml(m.icon) + '"></i><span>' + escHtml(m.label) + '</span></button>').join('');
  };
  const drawProj = () => {
    const name = c => (s.projects.find(p => p.code === c) || {}).name || '';
    $('#mProjChips').innerHTML = st.projects.map(c => '<button type="button" data-rm="' + escHtml(c) + '" title="' + escHtml(name(c)) + '" aria-label="เอาออก ' + escHtml(c) + '">' + escHtml(c) + '<i class="bi bi-x"></i></button>').join('');
    const q = st.q.trim().toLowerCase(), A = s.projects.filter(p => p.active || st.projects.indexOf(p.code) >= 0).filter(p => !q || (p.code + ' ' + p.name).toLowerCase().indexOf(q) >= 0);
    $('#mProjects').innerHTML = A.map(p => '<label><input type="checkbox" value="' + escHtml(p.code) + '"' + (st.projects.indexOf(p.code) >= 0 ? ' checked' : '') + '><span><b>' + escHtml(p.code) + '</b>' + (p.name && p.name !== p.code ? '<small>' + escHtml(p.name) + '</small>' : '') + '</span></label>').join('') ||
      '<div class="as-empty">' + (s.projects.length ? 'ไม่พบโครงการที่ค้นหา' : 'ยังไม่มีโครงการ เพิ่มได้ที่แท็บโครงการ') + '</div>';
  };
  const drawPass = () => {
    $('#mPassWrap').innerHTML = st.pass
      ? '<label class="as-f"><span>' + (isNew ? 'รหัสผ่านเริ่มต้น' : 'รหัสผ่านใหม่') + '</span><span class="as-pw"><input id="mPass" type="text" autocomplete="new-password" spellcheck="false" placeholder="อย่างน้อย 8 ตัว"><button type="button" class="as-b" id="mGen">สุ่มให้</button></span><small>จดหรือส่งให้เจ้าของบัญชีก่อนกดบันทึก ระบบจะให้เปลี่ยนเองตอนเข้าใช้ครั้งแรก</small></label>'
      : '<button type="button" class="as-b" id="mReset"><i class="bi bi-key"></i><span>ตั้งรหัสผ่านใหม่</span></button>';
    if (st.pass) $('#mGen').onclick = () => { const a = 'abcdefghjkmnpqrstuvwxyz23456789', r = crypto.getRandomValues(new Uint32Array(10)); $('#mPass').value = Array.from(r, x => a[x % a.length]).join(''); };
    else $('#mReset').onclick = () => { st.pass = true; drawPass(); $('#mPass').focus(); };
  };
  const err = (t, el) => { $('#mErr').textContent = t || ''; if (el) el.focus(); };
  ident(); drawRole(); drawProj(); drawPass();
  const sig = () => JSON.stringify([st.role, st.projects.slice().sort(), st.active, st.own && st.menus.slice().sort(), $('#mName').value, isNew && email(), st.pass && $('#mPass') && $('#mPass').value]);
  const first = sig();
  const close = force => { if (!force && sig() !== first && !confirm('ยังไม่ได้บันทึก ปิดเลยหรือไม่')) return; ov.remove(); document.removeEventListener('keydown', key, true); if (prev && prev.isConnected) prev.focus(); };
  const key = e => {
    if (e.key === 'Escape') { e.stopPropagation(); close(); }
    if (e.key === 'Tab') { const f = Array.from(ov.querySelectorAll('button,input')).filter(x => !x.disabled && x.getClientRects().length), a = document.activeElement; if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
  };
  document.addEventListener('keydown', key, true);
  ov.addEventListener('mousedown', e => { if (e.target === ov) close(); });
  ov.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-x')) return close();
    if (b.dataset.role) { st.role = b.dataset.role; st.own = false; err(); return drawRole(); }
    if (b.dataset.o) { const own = b.dataset.o === '1'; if (own && !st.own) st.menus = (roleOf(st.role).menuIds || []).slice(); st.own = own; return drawRole(); }
    if (b.dataset.m) { const i = st.menus.indexOf(b.dataset.m); if (i < 0) st.menus.push(b.dataset.m); else st.menus.splice(i, 1); return drawRole(); }
    if (b.dataset.rm) { st.projects = st.projects.filter(c => c !== b.dataset.rm); return drawProj(); }
    if (b.id === 'mActive') { st.active = !st.active; b.setAttribute('aria-checked', st.active); }
  });
  $('#mProjects').addEventListener('change', e => { const c = e.target.value; st.projects = st.projects.filter(x => x !== c); if (e.target.checked) st.projects.push(c); err(); const t = $('#mProjects').scrollTop; drawProj(); $('#mProjects').scrollTop = t; const n = $('#mProjects input[value="' + CSS.escape(c) + '"]'); if (n) n.focus(); });
  $('#mProjSearch').addEventListener('input', e => { st.q = e.target.value; drawProj(); });
  $('#mName').addEventListener('input', ident);
  if (isNew) $('#mEmail').addEventListener('input', () => { ident(); err(); });
  setTimeout(() => (isNew ? $('#mEmail') : $('[data-x]')).focus(), 30);

  if (!isNew) $('#mDel').onclick = async () => {
    if (!confirm('ลบผู้ใช้ ' + u.email + ' ?')) return;
    const b = $('#mDel'); b.disabled = true;
    const r = await settingsApi('deleteUser', { email: u.email }).catch(() => ({ message: 'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง' }));
    b.disabled = false;
    if (!r.success) return err(r.message);
    s.users = s.users.filter(x => x !== u);
    close(true); settingsToast('ลบผู้ใช้แล้ว'); redrawSettings();
  };
  ov.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const em = email(), pass = st.pass ? $('#mPass').value : '';
    if (!/^[^\s@]+@[^\s@]+$/.test(em)) return err('อีเมลไม่ถูกต้อง', $('#mEmail'));
    if (isNew && s.users.some(x => x.email.toLowerCase() === em)) return err('อีเมลนี้มีอยู่แล้ว', $('#mEmail'));
    if (!st.role) return err('เลือกตำแหน่งก่อน', $('[data-role]'));
    if (roleOf(st.role).projectScope !== 'all' && !st.projects.length) return err('เลือกโครงการอย่างน้อย 1 โครงการ', $('#mProjSearch'));
    if (st.own && !st.menus.length) return err('เลือกเมนูอย่างน้อย 1 เมนู', $('[data-m]'));
    if ((isNew || pass) && pass.length < 8) return err('รหัสผ่านต้องมีอย่างน้อย 8 ตัว', $('#mPass'));
    const b = $('#mSave'); b.disabled = true; b.textContent = 'กำลังบันทึก'; err();
    // โครงการของคนที่เห็นทุกโครงการ เก็บค่าเดิมไว้ เผื่อเปลี่ยนตำแหน่งกลับ
    const row = { email: em, name: $('#mName').value.trim(), role: st.role, projects: st.projects, active: st.active, allowedMenus: st.own ? st.menus.join(',') : '' };
    const r = await settingsApi('saveUser', { user: Object.assign({}, row, pass ? { password: pass } : {}) }).catch(() => ({ message: 'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง' }));
    b.disabled = false; b.textContent = 'บันทึก';
    if (!r.success) return err(r.message);
    const keep = Object.assign({ firstLogin: 'N' }, user, row, pass ? { firstLogin: 'Y' } : {});
    if (isNew) s.users.push(keep); else s.users[s.users.indexOf(u)] = keep;
    close(true); settingsToast('บันทึกผู้ใช้แล้ว'); redrawSettings();
  };
}

/* ── สิทธิ์ตามตำแหน่ง: เลือกตำแหน่ง แล้วเปิด/ปิดเมนูและหน้าย่อยในที่เดียว ───────────── */
const APP_PAGE_LABELS = {
  'sec-wbs-dash':      { dashboard: 'Overview (Current Status)', update: 'อัปเดตความคืบหน้า' },
  'sec-finance-dash':  { billing: 'Billing & Collection', bond: 'Bond & Retention', action: 'Action Center', closed: 'History', entry: 'Data Entry' },
  'sec-employee-dash': { ov: 'Overview', org: 'Team Structure', dir: 'Employee Directory', ins: 'Workforce Analysis', tb: 'All Employees',
                         trn: 'Training History', emp_edit: 'เพิ่ม แก้ไข ลบข้อมูล' },
  'sec-kpi-dash':      { ov: 'Overview', dept: 'KPI Detail', proj: 'Projects', entry: 'Data Entry', calc: 'ดูวิธีคำนวณ' }
};
// Project List ไม่ได้ใช้สิทธิ์รายหน้า (เห็นทุกแถบเสมอ) จึงไม่แสดงให้ติ๊ก
const NO_PAGES = { 'sec-projects-dash': 1 };
let R_SEL = '', R_DRAFT = {};
const pagesOf = id => NO_PAGES[id] ? [] : ((SETTINGS_DATA.appPages || {})[id] || {}).allPages || [];
function roleState(id) {
  const r = roleOf(id), pages = {};
  Object.keys(SETTINGS_DATA.appPages || {}).forEach(a => { if (pagesOf(a).length) pages[a] = (SETTINGS_DATA.appPages[a].perRole[id] || []).slice(); });
  return { scope: r.projectScope, active: r.active, menus: (r.menuIds || []).filter(m => pickable().some(x => x.id === m)), pages };
}
const rsig = x => JSON.stringify([x.scope, x.active, x.menus.slice().sort(), Object.keys(x.pages).sort().map(a => [a, x.pages[a].slice().sort()])]);
function asDirty() { return SETTINGS_DATA ? Object.keys(R_DRAFT).filter(id => rsig(R_DRAFT[id]) !== rsig(roleState(id))) : []; }

function renderRolesTab(body) {
  const s = SETTINGS_DATA, cnt = {};
  s.users.forEach(u => { cnt[u.role] = (cnt[u.role] || 0) + 1; });
  if (!s.roles.some(r => r.role === R_SEL)) R_SEL = (s.roles.find(r => r.role !== 'admin') || s.roles[0]).role;
  const r = roleOf(R_SEL), adm = R_SEL === 'admin', d = R_DRAFT[R_SEL] || roleState(R_SEL), dirty = asDirty();
  const others = s.roles.filter(x => x.role !== R_SEL && x.role !== 'admin');
  const row = m => {
    const on = adm || d.menus.indexOf(m.id) >= 0, pg = adm ? [] : pagesOf(m.id), have = d.pages[m.id] || [], n = pg.filter(p => have.indexOf(p) >= 0).length;
    return '<div class="as-m' + (on ? ' on' : '') + '"><div class="as-line"><i class="bi ' + escHtml(m.icon) + '"></i><span><b>' + escHtml(m.label) + '</b>' + (on && pg.length ? '<small>' + (n === pg.length ? 'เห็นทุกหน้า' : 'เห็น ' + n + ' จาก ' + pg.length + ' หน้า') + '</small>' : '') + '</span>' + sw(on, 'data-menu="' + escHtml(m.id) + '"', m.label, adm) + '</div>' +
      (on && pg.length ? '<div class="as-tg">' + pg.map(p => '<button type="button" data-app="' + escHtml(m.id) + '" data-page="' + escHtml(p) + '" aria-pressed="' + (have.indexOf(p) >= 0) + '"><i class="bi bi-check-lg"></i><span>' + escHtml((APP_PAGE_LABELS[m.id] || {})[p] || p) + '</span></button>').join('') + '</div>' : '') + '</div>';
  };
  body.innerHTML = '<div class="as-role"><div class="as-pick" role="radiogroup" aria-label="ตำแหน่ง">' + s.roles.map(x => {
      const st = R_DRAFT[x.role] || roleState(x.role);
      return '<button type="button" role="radio" data-r="' + escHtml(x.role) + '" aria-checked="' + (x.role === R_SEL) + '"><b>' + escHtml(x.label) + (dirty.indexOf(x.role) >= 0 ? '<i class="as-dot" title="ยังไม่บันทึก"></i>' : '') + '</b><small><span>' + (cnt[x.role] || 0) + ' คน</span> · <span>' + (x.role === 'admin' ? 'ทุกเมนู' : st.menus.length + ' เมนู') + '</span>' + (st.active ? '' : ' · <span>ปิดใช้งาน</span>') + '</small></button>';
    }).join('') + '</div><div class="as-panel">' +
    (adm ? '<p class="as-note">ผู้ดูแลระบบเห็นทุกเมนูและทุกโครงการเสมอ แก้ไม่ได้ เพื่อกันล็อกตัวเองออกจากหน้านี้</p>'
      : '<div class="as-sec"><h3>โครงการที่เห็น</h3><div class="as-seg"><button type="button" data-scope="own" aria-pressed="' + (d.scope !== 'all') + '">เฉพาะที่ผูกกับแต่ละคน</button><button type="button" data-scope="all" aria-pressed="' + (d.scope === 'all') + '">ทุกโครงการ</button></div></div>') +
    '<div class="as-sec"><h3>เมนูที่เห็น</h3>' + (adm ? '' : '<span class="as-sp"></span><button type="button" class="as-l" data-all="1">เปิดทั้งหมด</button><button type="button" class="as-l" data-all="0">ปิดทั้งหมด</button>' +
      (others.length ? '<select id="rCopy" aria-label="คัดลอกจากตำแหน่งอื่น"><option value="">คัดลอกจาก</option>' + others.map(x => '<option value="' + escHtml(x.role) + '">' + escHtml(x.label) + '</option>').join('') + '</select>' : '')) + '</div>' +
    '<div class="as-ms">' + (adm ? s.menus : pickable()).map(row).join('') + '</div>' +
    (adm ? '' : '<div class="as-line top"><span><b>เปิดใช้ตำแหน่งนี้</b><small>ปิดแล้วจะเลือกให้ผู้ใช้ใหม่ไม่ได้</small></span>' + sw(d.active, 'id="rActive"', 'เปิดใช้ตำแหน่งนี้') + '</div>') + '</div></div>' +
    (dirty.length ? '<div class="as-save"><span><b>ยังไม่บันทึก</b> ' + dirty.map(x => escHtml(roleOf(x).label)).join(', ') + '</span><button class="as-b" id="rUndo">ยกเลิก</button><button class="as-b pri" id="btnSaveRoles">บันทึก</button></div>' : '');

  const edit = (fn, focus) => { const x = R_DRAFT[R_SEL] || roleState(R_SEL); fn(x); R_DRAFT[R_SEL] = x; renderRolesTab(body); const f = focus && body.querySelector(focus); if (f) f.focus({ preventScroll: true }); };
  const enable = (x, id) => { if (x.menus.indexOf(id) < 0) x.menus.push(id); if (pagesOf(id).length && !(x.pages[id] || []).length) x.pages[id] = pagesOf(id).slice(); };
  body.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { R_SEL = b.dataset.r; renderRolesTab(body); body.querySelector('[data-r="' + R_SEL + '"]').focus({ preventScroll: true }); });
  body.querySelectorAll('[data-scope]').forEach(b => b.onclick = () => edit(x => { x.scope = b.dataset.scope; }, '[data-scope="' + b.dataset.scope + '"]'));
  body.querySelectorAll('[data-menu]').forEach(b => b.onclick = () => edit(x => { const i = x.menus.indexOf(b.dataset.menu); if (i >= 0) x.menus.splice(i, 1); else enable(x, b.dataset.menu); }, '[data-menu="' + b.dataset.menu + '"]'));
  body.querySelectorAll('[data-page]').forEach(b => b.onclick = () => {
    const a = b.dataset.app, p = b.dataset.page, have = d.pages[a] || [];
    if (have.length === 1 && have[0] === p) return settingsToast('ต้องเหลืออย่างน้อย 1 หน้า ถ้าไม่ให้เห็นเลย ให้ปิดสวิตช์ของเมนูนี้', true);
    edit(x => { const h = x.pages[a] || (x.pages[a] = []), i = h.indexOf(p); if (i >= 0) h.splice(i, 1); else h.push(p); }, '[data-app="' + a + '"][data-page="' + p + '"]');
  });
  body.querySelectorAll('[data-all]').forEach(b => b.onclick = () => edit(x => { if (b.dataset.all === '1') pickable().forEach(m => { enable(x, m.id); if (pagesOf(m.id).length) x.pages[m.id] = pagesOf(m.id).slice(); }); else x.menus = []; }, '[data-all="' + b.dataset.all + '"]'));
  const cp = body.querySelector('#rCopy');
  if (cp) cp.onchange = () => { const o = R_DRAFT[cp.value] || roleState(cp.value); edit(x => { x.scope = o.scope; x.menus = o.menus.slice(); x.pages = JSON.parse(JSON.stringify(o.pages)); }, '#rCopy'); settingsToast('คัดลอกแล้ว ตรวจดูก่อนกดบันทึก'); };
  const ac = body.querySelector('#rActive');
  if (ac) ac.onclick = () => edit(x => { x.active = !x.active; }, '#rActive');
  if (!dirty.length) return;
  body.querySelector('#rUndo').onclick = () => { R_DRAFT = {}; renderRolesTab(body); };
  body.querySelector('#btnSaveRoles').onclick = async ev => {
    const btn = ev.currentTarget;
    const none = dirty.find(x => R_DRAFT[x].active && !R_DRAFT[x].menus.length && cnt[x]);
    if (none && !confirm(roleOf(none).label + ' จะไม่เห็นเมนูใดเลย บันทึกหรือไม่')) return;
    btn.disabled = true; btn.textContent = 'กำลังบันทึก';
    const roles = s.roles.map(x => { const v = R_DRAFT[x.role] || roleState(x.role); return { role: x.role, label: x.label, menuIds: v.menus, projectScope: v.scope, active: v.active }; });
    const appPages = {};
    Object.keys(s.appPages || {}).filter(a => pagesOf(a).length).forEach(a => {
      if (!dirty.some(x => JSON.stringify((R_DRAFT[x].pages[a] || []).slice().sort()) !== JSON.stringify((s.appPages[a].perRole[x] || []).slice().sort()))) return;
      appPages[a] = {};
      s.roles.filter(x => x.role !== 'admin').forEach(x => { const v = (R_DRAFT[x.role] || roleState(x.role)).pages[a] || []; if (v.length) appPages[a][x.role] = v; });
    });
    const r2 = await settingsApi('saveAccess', { roles, appPages }).catch(() => ({ message: 'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง' }));
    btn.disabled = false; btn.textContent = 'บันทึก';
    if (!r2.success) return settingsToast(r2.message || 'บันทึกไม่สำเร็จ', true);
    dirty.forEach(x => {
      const v = R_DRAFT[x], t = roleOf(x);
      t.projectScope = v.scope; t.active = v.active; t.menuIds = v.menus.slice();
      Object.keys(v.pages).forEach(a => { s.appPages[a].perRole[x] = v.pages[a].slice(); });
    });
    R_DRAFT = {};
    settingsToast('บันทึกสิทธิ์แล้ว มีผลเมื่อผู้ใช้เปิดหน้าครั้งถัดไป'); redrawSettings();
  };
}

/* ── โครงการ ──────────────────────────────────── */
let PROJ_DRAFT = null, P_Q = '';
function exportProjectsCsv() {
  const rows = (PROJ_DRAFT || SETTINGS_DATA.projects).filter(r => r.code);
  if (!rows.length) return settingsToast('ยังไม่มีโครงการให้ดาวน์โหลด', true);
  const q = v => '"' + String(v).replace(/"/g, '""') + '"';
  const csv = '\uFEFF' + ['รหัสโครงการ,ชื่อโครงการ,ใช้งาน'].concat(rows.map(r => [q(r.code), q(r.name), r.active ? 'TRUE' : 'FALSE'].join(','))).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = 'OMA_Hub_Projects.csv';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
function renderProjectsTab(body) {
  const s = SETTINGS_DATA, cnt = {};
  s.users.forEach(u => u.projects.forEach(c => { cnt[c] = (cnt[c] || 0) + 1; }));
  const list = () => PROJ_DRAFT || s.projects;
  const touch = () => { if (!PROJ_DRAFT) PROJ_DRAFT = s.projects.map(p => Object.assign({}, p)); return PROJ_DRAFT; };
  body.innerHTML = '<form class="as-add" id="pAdd" novalidate><label class="as-f"><span>รหัสโครงการ</span><input id="pCode" list="projCodeList" autocomplete="off"></label><label class="as-f"><span>ชื่อโครงการ</span><input id="pName" autocomplete="off"></label><button class="as-b pri"><i class="bi bi-plus-lg"></i><span>เพิ่มโครงการ</span></button><datalist id="projCodeList"></datalist></form>' +
    '<div class="as-bar"><label class="as-find"><i class="bi bi-search"></i><input type="search" id="pFind" placeholder="ค้นหารหัสหรือชื่อโครงการ" aria-label="ค้นหารหัสหรือชื่อโครงการ" value="' + escHtml(P_Q) + '"></label><span class="as-sp"></span><button type="button" class="as-b" id="btnExportProj"><i class="bi bi-download"></i><span>ดาวน์โหลด Excel (CSV)</span></button></div>' +
    '<div class="as-list" id="pList"></div><div id="pSave"></div>';
  const $ = q => body.querySelector(q);
  const bar = () => {
    $('#pSave').innerHTML = PROJ_DRAFT ? '<div class="as-save"><span><b>ยังไม่บันทึก</b></span><button class="as-b" id="pUndo">ยกเลิก</button><button class="as-b pri" id="btnSaveProj">บันทึก</button></div>' : '';
    if (!PROJ_DRAFT) return;
    $('#pUndo').onclick = () => { PROJ_DRAFT = null; draw(); };
    $('#btnSaveProj').onclick = async e => {
      const b = e.currentTarget, bad = PROJ_DRAFT.find(p => !p.name.trim());
      if (bad) return settingsToast('ใส่ชื่อโครงการ ' + bad.code, true);
      b.disabled = true; b.textContent = 'กำลังบันทึก';
      const r = await settingsApi('saveProjects', { projects: PROJ_DRAFT }).catch(() => ({ message: 'เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง' }));
      b.disabled = false; b.textContent = 'บันทึก';
      if (!r.success) return settingsToast(r.message, true);
      s.projects = PROJ_DRAFT; PROJ_DRAFT = null;
      settingsToast('บันทึกโครงการแล้ว'); redrawSettings();
    };
  };
  const draw = () => {
    const q = P_Q.trim().toLowerCase(), have = new Set(list().map(p => p.code));
    $('#projCodeList').innerHTML = Object.keys(KNOWN_PROJECTS).filter(c => !have.has(c)).map(c => '<option value="' + escHtml(c) + '">' + escHtml(KNOWN_PROJECTS[c]) + '</option>').join('');
    $('#pList').innerHTML = list().map((p, i) => q && (p.code + ' ' + p.name).toLowerCase().indexOf(q) < 0 ? '' :
      '<div class="as-p' + (p.active ? '' : ' off') + '"><b>' + escHtml(p.code) + '</b><input data-n="' + i + '" value="' + escHtml(p.name) + '" title="' + escHtml(p.name) + '" aria-label="ชื่อโครงการ ' + escHtml(p.code) + '"><small>' + (cnt[p.code] ? cnt[p.code] + ' คน' : '') + '</small>' + sw(p.active, 'data-a="' + i + '"', 'ใช้งาน ' + p.code) + '<button type="button" class="as-x" data-d="' + i + '" aria-label="ลบ ' + escHtml(p.code) + '"><i class="bi bi-trash3"></i></button></div>').join('') || '<div class="as-empty">' + (list().length ? 'ไม่พบโครงการที่ค้นหา' : 'ยังไม่มีโครงการ') + '</div>';
    $('#pList').querySelectorAll('[data-n]').forEach(e => e.oninput = () => { const had = PROJ_DRAFT; touch()[+e.dataset.n].name = e.value; if (!had) bar(); });
    $('#pList').querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const p = touch()[+b.dataset.a]; p.active = !p.active; draw(); $('[data-a="' + b.dataset.a + '"]').focus(); });
    $('#pList').querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
      const p = list()[+b.dataset.d];
      if (cnt[p.code] && !confirm('มีผู้ใช้ ' + cnt[p.code] + ' คนผูกกับ ' + p.code + ' ลบออกจากรายการหรือไม่')) return;
      touch().splice(+b.dataset.d, 1); draw();
    });
    bar();
  };
  draw();
  $('#pFind').oninput = e => { P_Q = e.target.value; draw(); };
  $('#btnExportProj').onclick = exportProjectsCsv;
  $('#pCode').oninput = () => { const k = KNOWN_PROJECTS[$('#pCode').value.trim()]; if (k && !$('#pName').value.trim()) $('#pName').value = k; };
  $('#pAdd').onsubmit = e => {
    e.preventDefault();
    const code = $('#pCode').value.trim(), name = $('#pName').value.trim();
    if (!code) return $('#pCode').focus();
    if (list().some(p => p.code.toLowerCase() === code.toLowerCase())) return settingsToast('มีรหัส ' + code + ' อยู่แล้ว', true);
    if (!name) return $('#pName').focus();
    touch().unshift({ code, name, active: true }); P_Q = ''; $('#pFind').value = '';
    $('#pCode').value = $('#pName').value = ''; draw(); $('#pCode').focus();
  };
}
window.addEventListener('beforeunload', e => { if (SETTINGS_DATA && (asDirty().length || PROJ_DRAFT)) { e.preventDefault(); e.returnValue = ''; } });
