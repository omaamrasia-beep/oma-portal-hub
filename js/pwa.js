// มือถือ: แถบเมนูล่าง + แผ่นเมนู (รูปแบบเดียวกับ My Web App) และการติดตั้งแอปลงหน้าจอ
(function () {
  const $ = id => document.getElementById(id), nav = $('sidebarNavContainer'), bar = $('tabbar'), sheet = $('sheet'), back = $('sheetBack');
  const SHORT = { projects: 'Projects', finance: 'Finance', solar: 'Solar', wbs: 'Progress', kpi: 'KPI', employee: 'Staff', labroom: 'Workload' };
  const SLOTS = 4;
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const links = () => [...nav.querySelectorAll('.nav-item')];
  let editing = false, picks = [];

  // Safari บนมือถือเลื่อนทั้งหน้าขึ้นเองตอนเปิดแป้นพิมพ์แล้วไม่คืน: ปิดแป้นแล้วดึงกลับ
  const home = () => { if ((window.visualViewport ? visualViewport.height : innerHeight) > innerHeight - 80 && (scrollX || scrollY)) scrollTo(0, 0); };
  addEventListener('focusout', () => setTimeout(home, 60));
  if (window.visualViewport) visualViewport.addEventListener('resize', home);

  function face(b, icon, text) {
    b.type = 'button';
    b.innerHTML = '<span class="ic"><i class="bi" aria-hidden="true"></i></span><span class="tx"></span>';
    b.querySelector('i').classList.add(icon);
    b.lastChild.textContent = text;
    return b;
  }
  const iconOf = a => [...a.querySelector('.nav-icon i').classList].find(c => c.startsWith('bi-')) || 'bi-grid';
  const nameOf = a => SHORT[a.dataset.page.replace(/^sec-|-dash$/g, '')] || a.title;
  function pageButton(a) {
    const b = face(document.createElement('button'), iconOf(a), nameOf(a));
    b.dataset.page = a.dataset.page;
    return b;
  }

  // ปุ่มบนแถบล่าง: ที่เลือกเอง ถ้าไม่ได้เลือก = หน้าที่เปิดบ่อยที่สุดในเครื่องนี้ (เรียงตามลำดับเมนู ปุ่มจึงไม่สลับที่ไปมา)
  function slots() {
    const all = links(), own = (read('oma_tabs') || []).filter(id => all.some(a => a.dataset.page === id));
    if (own.length) return own.slice(0, SLOTS);
    const use = read('oma_use') || {}, order = all.map(a => a.dataset.page);
    return order.filter(id => id !== 'sec-settings' || order.length <= SLOTS)
      .sort((x, y) => (use[y] || 0) - (use[x] || 0) || order.indexOf(x) - order.indexOf(y)).slice(0, SLOTS)
      .sort((x, y) => order.indexOf(x) - order.indexOf(y));
  }
  function go(id) {
    const a = links().find(x => x.dataset.page === id);
    close();
    if (a && !a.classList.contains('active')) a.click();
  }
  function drawBar() {
    const all = links();
    bar.textContent = '';
    if (!all.length) return;
    slots().forEach(id => {
      const a = all.find(x => x.dataset.page === id), b = pageButton(a);
      b.addEventListener('pointerdown', () => a.dispatchEvent(new Event('pointerdown')));   // แตะปุ๊บเริ่มโหลดปั๊บ
      b.onclick = () => go(id);
      bar.appendChild(b);
    });
    const m = face(document.createElement('button'), 'bi-list', 'Menu');
    m.id = 'tabMenu';
    m.setAttribute('aria-haspopup', 'dialog');
    m.onclick = () => sheet.classList.contains('open') ? close() : open();
    bar.appendChild(m);
    mark();
  }
  function mark() {
    const on = nav.querySelector('.nav-item.active'), id = on && on.dataset.page, up = sheet.classList.contains('open');
    const menu = $('tabMenu'), inBar = [...bar.children].some(b => b.dataset.page === id);
    document.querySelectorAll('#tabbar [data-page], #sheetGrid [data-page]').forEach(b => {
      if (b.dataset.page === id) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (menu) { menu.setAttribute('aria-expanded', String(up)); menu.classList.toggle('on', up || !inBar); }
    bar.classList.toggle('up', up);
  }

  function drawSheet() {
    const g = $('sheetGrid');
    g.textContent = '';
    links().forEach(a => {
      const b = pageButton(a), id = a.dataset.page, n = picks.indexOf(id);
      if (editing) {
        b.setAttribute('aria-pressed', String(n >= 0));
        if (n >= 0) { const t = document.createElement('b'); t.className = 'num'; t.textContent = n + 1; b.firstChild.appendChild(t); }
        b.disabled = n < 0 && picks.length >= SLOTS;
      }
      b.onclick = () => {
        if (!editing) return go(id);
        if (n >= 0) picks.splice(n, 1); else picks.push(id);
        drawSheet();
        const again = g.querySelector('[data-page="' + id + '"]');
        if (again) again.focus({ preventScroll: true });
      };
      g.appendChild(b);
    });
    sheet.classList.toggle('edit', editing);
    $('sheetSave').disabled = !picks.length;
    mark();
  }
  function edit(on) { editing = on; picks = on ? slots() : []; drawSheet(); }
  function open() {
    const w = $('whoBox'), name = w.querySelector('b');
    $('sheetWho').innerHTML = name ? w.innerHTML : '';
    edit(false);
    sheet.classList.add('open'); back.classList.add('open');
    mark();
    sheet.focus({ preventScroll: true });
  }
  function close() {
    if (!sheet.classList.contains('open')) return;
    sheet.classList.remove('open'); back.classList.remove('open');
    editing = false;
    mark();
    if (sheet.contains(document.activeElement)) $('tabMenu').focus({ preventScroll: true });
  }
  $('sheetEdit').onclick = () => edit(true);
  $('sheetSave').onclick = () => { localStorage.setItem('oma_tabs', JSON.stringify(picks)); drawBar(); edit(false); };
  $('sheetAuto').onclick = () => { localStorage.removeItem('oma_tabs'); drawBar(); edit(false); };
  $('sheetOut').onclick = () => logoutUser();
  back.onclick = close;
  document.addEventListener('keydown', e => {
    if (!sheet.classList.contains('open')) return;
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = [...sheet.querySelectorAll('button')].filter(x => x.getClientRects().length && !x.disabled), at = document.activeElement;
    const to = e.shiftKey ? (at === f[0] || at === sheet) && f[f.length - 1] : at === f[f.length - 1] && f[0];
    if (to) { e.preventDefault(); to.focus(); }
  });
  // ปัดแผ่นลงเพื่อปิด
  let y0 = null, dy = 0;
  sheet.addEventListener('touchstart', e => { y0 = e.touches.length === 1 && sheet.scrollTop <= 0 ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
  sheet.addEventListener('touchmove', e => {
    if (y0 === null) return;
    dy = Math.max(0, e.touches[0].clientY - y0);
    if (!dy) return;
    if (e.cancelable) e.preventDefault();
    sheet.style.transition = 'none'; sheet.style.transform = 'translateY(' + dy + 'px)';
  }, { passive: false });
  const drop = () => { sheet.style.transition = sheet.style.transform = ''; if (dy > 80) close(); y0 = null; dy = 0; };
  sheet.addEventListener('touchend', drop);
  sheet.addEventListener('touchcancel', drop);

  new MutationObserver(l => l.some(m => m.type === 'childList' && m.target === nav) ? drawBar() : mark())
    .observe(nav, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  drawBar();

  // ===== ติดตั้งแอป =====
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  const btns = [$('installBtn'), $('sheetInstall')], help = $('installHelp'), show = v => btns.forEach(b => { b.hidden = !v; });
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let ask = null;
  if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  show(ios);
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; show(true); });
  window.addEventListener('appinstalled', () => show(false));
  btns.forEach(b => { b.onclick = async () => {
    close();
    if (!ask) { help.showModal(); return; }
    ask.prompt();
    const r = await ask.userChoice;
    ask = null;
    if (r.outcome === 'accepted') show(false);
  }; });
  help.onclick = e => { if (e.target === help || e.target.closest('button')) help.close(); };
})();
