/* =========================================================
   Jan Chelsie C. Cañas, interactive CV
   Plain JavaScript, no libraries.
   ========================================================= */

(function () {
  'use strict';

  var root = document.documentElement;
  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs button'));
  var prevBtn = document.getElementById('prev');
  var nextBtn = document.getElementById('next');
  var prevName = document.getElementById('prevName');
  var nextName = document.getElementById('nextName');
  var countEl = document.getElementById('count');
  var toastEl = document.getElementById('toast');
  var current = -1;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- safe storage ---------- */
  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { /* storage may be blocked */ }
    return null;
  }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  /* =====================================================
     1. PAGE FLIPPING (tabs, buttons, keyboard, swipe, hash)
     ===================================================== */
  function goTo(index, fromHash) {
    if (index < 0 || index >= pages.length || index === current) return;
    current = index;

    pages.forEach(function (page, i) { page.classList.toggle('is-active', i === index); });
    tabs.forEach(function (tab, i) {
      tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
      tab.tabIndex = i === index ? 0 : -1;
    });

    countEl.textContent = 'Page ' + (index + 1) + ' / ' + pages.length;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === pages.length - 1;
    prevName.textContent = index > 0 ? pages[index - 1].dataset.title : '';
    nextName.textContent = index < pages.length - 1 ? pages[index + 1].dataset.title : '';
    document.title = pages[index].dataset.title + ' | Jan Chelsie C. Cañas, CV';

    if (!fromHash) history.replaceState(null, '', '#' + pages[index].id);
    store('cv-page', String(index));
    if (fromHash !== 'init') window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { goTo(Number(tab.dataset.page)); });
    tab.addEventListener('keydown', function (e) {
      var i = Number(tab.dataset.page);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { goTo(Math.min(i + 1, pages.length - 1)); tabs[current].focus(); e.preventDefault(); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { goTo(Math.max(i - 1, 0)); tabs[current].focus(); e.preventDefault(); }
    });
  });
  prevBtn.addEventListener('click', function () { goTo(current - 1); });
  nextBtn.addEventListener('click', function () { goTo(current + 1); });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || e.target.getAttribute('role') === 'tab') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goTo(current + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') goTo(current - 1);
  });

  // swipe on touch screens
  var touchX = null, touchY = null;
  document.getElementById('book').addEventListener('touchstart', function (e) {
    touchX = e.touches[0].clientX; touchY = e.touches[0].clientY;
  }, { passive: true });
  document.getElementById('book').addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) goTo(current + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  window.addEventListener('hashchange', function () {
    var i = pages.findIndex(function (p) { return '#' + p.id === location.hash; });
    if (i > -1) goTo(i, true);
  });

  var start = pages.findIndex(function (p) { return '#' + p.id === location.hash; });
  goTo(start > -1 ? start : 0, 'init');

  /* =====================================================
     2. TYPING LINE
     ===================================================== */
  var typedEl = document.getElementById('typed');
  var phrases = ['2nd year IT student', 'curious programmer', 'web project builder', 'future tech professional'];

  if (reduceMotion) {
    typedEl.textContent = phrases[0];
  } else {
    var p = 0, c = 0, deleting = false;
    (function tick() {
      var word = phrases[p];
      typedEl.textContent = word.slice(0, c);
      var delay = deleting ? 35 : 80;
      if (!deleting && c === word.length) { deleting = true; delay = 1500; }
      else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 350; }
      else { c += deleting ? -1 : 1; }
      setTimeout(tick, delay);
    })();
  }

  /* =====================================================
     3. AGE FROM DATE OF BIRTH (August 22, 2007)
     ===================================================== */
  (function () {
    var dob = new Date(2007, 7, 22), now = new Date();
    var age = now.getFullYear() - dob.getFullYear();
    if (now.getMonth() < dob.getMonth() || (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate())) age--;
    document.getElementById('age').textContent = age;
  })();

  /* =====================================================
     4. INSTAGRAM-STYLE LIKE BUTTON (hearts float up, count is remembered)
     ===================================================== */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var likes = Number(store('cv-likes')) || 0;
  function showLikes() { likeCount.textContent = likes ? '♥ ' + likes + (likes === 1 ? ' like' : ' likes') : 'tap the heart'; }
  showLikes();
  likeBtn.addEventListener('click', function () {
    likes++; store('cv-likes', String(likes)); showLikes();
    likeBtn.setAttribute('aria-pressed', 'true');
    var r = likeBtn.getBoundingClientRect();
    for (var i = 0; i < 5; i++) {
      var h = document.createElement('span');
      h.className = 'float-heart'; h.textContent = '♥';
      h.style.left = (r.left + r.width / 2 + (Math.random() * 30 - 15)) + 'px';
      h.style.top = (r.top + 4) + 'px';
      h.style.setProperty('--dx', (Math.random() * 90 - 45) + 'px');
      h.style.animationDelay = (i * 90) + 'ms';
      document.body.appendChild(h);
      setTimeout((function (el) { return function () { el.remove(); }; })(h), 1500 + i * 90);
    }
  });

  /* =====================================================
     6. SKILL CARDS FLIP
     ===================================================== */
  document.querySelectorAll('.skill').forEach(function (card) {
    card.addEventListener('click', function () {
      var on = card.getAttribute('aria-pressed') === 'true';
      card.setAttribute('aria-pressed', on ? 'false' : 'true');
    });
  });

  /* =====================================================
     7. COPY BUTTONS (email, phone numbers)
     ===================================================== */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (err) { reject(err); }
      document.body.removeChild(ta);
    });
  }
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      copyText(btn.dataset.copy)
        .then(function () { toast('Copied ' + (btn.dataset.label || 'text') + ' ✓'); })
        .catch(function () { toast('Could not copy. Please copy it manually.'); });
    });
  });

  /* =====================================================
     8. CONTACT FORM -> opens the email app with the note
     ===================================================== */
  var form = document.getElementById('contactForm');
  var errEl = document.getElementById('formErr');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, bad = null;
    ['name', 'email', 'subject', 'message'].forEach(function (n) {
      f[n].classList.remove('invalid');
      if (!f[n].value.trim() && !bad) bad = f[n];
    });
    if (!bad && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) bad = f.email;

    if (bad) {
      bad.classList.add('invalid'); bad.focus();
      errEl.textContent = bad === f.email && f.email.value.trim() ? 'Please enter a valid email address.' : 'Please fill in your ' + bad.name + '.';
      return;
    }
    errEl.textContent = '';
    var body = f.message.value.trim() + '\n\n— ' + f.name.value.trim() + ' (' + f.email.value.trim() + ')';
    window.location.href = 'mailto:Ms.janchelsiecanas17@gmail.com?subject=' + encodeURIComponent(f.subject.value.trim()) + '&body=' + encodeURIComponent(body);
    toast('Opening your email app…');
    form.reset();
  });

  /* =====================================================
     9. NIGHT MODE (remembered)
     ===================================================== */
  function setMode(mode) {
    if (mode === 'dark') root.setAttribute('data-mode', 'dark'); else root.removeAttribute('data-mode');
    document.getElementById('modeBtn').textContent = mode === 'dark' ? '☀' : '☾';
    store('cv-mode', mode);
  }
  document.getElementById('modeBtn').addEventListener('click', function () {
    setMode(root.getAttribute('data-mode') === 'dark' ? 'light' : 'dark');
  });
  setMode(store('cv-mode') === 'dark' ? 'dark' : 'light');

  /* =====================================================
     10. DOWNLOAD AS PDF (browser print dialog, print CSS
         shows every page in one clean document)
     ===================================================== */
  document.getElementById('printBtn').addEventListener('click', function () {
    toast('Choose "Save as PDF" in the print window');
    setTimeout(function () { window.print(); }, 500);
  });
})();
