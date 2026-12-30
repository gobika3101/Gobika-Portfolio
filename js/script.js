(function () {
  'use strict';

  /* ---------- Settings you may edit ---------- */
  // Set to true after you add assets/resume/Gobika_P_Resume.pdf
  var RESUME_AVAILABLE = true;
  // Paste a Formspree (or similar) endpoint here to send form messages directly.
  // Leave empty to open the visitor's email app instead.
  var FORM_ENDPOINT = '';
  var CONTACT_EMAIL = 'gobikaprabu778@gmail.com';
  var ROLES = ['AI & Data Science Student', 'Aspiring Software Developer', 'AI Enthusiast', 'Problem Solver'];
  /* ------------------------------------------- */

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.id);
    toast.id = setTimeout(function () { t.classList.remove('show'); }, 3500);
  }

  $('#year').textContent = new Date().getFullYear();

  /* Mobile navigation */
  var toggle = $('#navToggle'), links = $('#navLinks');
  function setMenu(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  $$('a', links).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });

  /* Navbar background + active section */
  var nav = $('#nav');
  var sections = $$('main section[id]');
  var navLinks = $$('a', links);
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 10);
    var pos = window.scrollY + 120, current = sections[0].id;
    sections.forEach(function (s) { if (s.offsetTop <= pos) current = s.id; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1].id;
    navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);
  onScroll();

  /* Typing effect */
  var el = $('#typed'), ri = 0, ci = 0, del = false;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { el.textContent = ROLES[0]; }
  else (function tick() {
    var word = ROLES[ri], delay = del ? 40 : 80;
    el.textContent = word.slice(0, ci);
    if (!del && ci === word.length) { del = true; delay = 1600; }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % ROLES.length; delay = 350; }
    else { ci += del ? -1 : 1; }
    setTimeout(tick, delay);
  })();


  /* Hero network animation (reacts to the cursor, paused for reduced motion) */
  (function () {
    var c = $('#net'); if (!c) return;
    var ctx = c.getContext('2d'), pts = [], W, H, mouse = { x: -999, y: -999 };
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size() {
      var r = c.parentNode.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      W = r.width; H = r.height; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      var n = Math.round(Math.min(90, Math.max(28, W * H / 16000)));
      pts = []; for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) { ctx.strokeStyle = 'rgba(165,180,252,' + (0.28 * (1 - dist / 130)) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        var mx = p.x - mouse.x, my = p.y - mouse.y, md = Math.sqrt(mx * mx + my * my);
        if (md < 160) { ctx.strokeStyle = 'rgba(94,234,212,' + (0.5 * (1 - md / 160)) + ')'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = md < 160 ? 'rgba(94,234,212,.95)' : 'rgba(199,210,254,.8)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 6.283); ctx.fill();
      }
      if (!still) requestAnimationFrame(draw);
    }
    c.parentNode.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    c.parentNode.addEventListener('mouseleave', function () { mouse.x = mouse.y = -999; });
    window.addEventListener('resize', function () { size(); if (still) draw(); });
    size(); draw();
  })();

  /* Resume buttons */
  $$('[data-resume]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!RESUME_AVAILABLE) {
        e.preventDefault();
        toast('Resume not added yet. See README.md to add your PDF.');
      }
    });
  });

  /* Contact form */
  var form = $('#contactForm'), status = $('#formStatus');
  var rules = {
    name: function (v) { return v.length >= 2 ? '' : 'Enter your name.'; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address.'; },
    subject: function (v) { return v.length >= 3 ? '' : 'Enter a subject.'; },
    message: function (v) { return v.length >= 10 ? '' : 'Write at least 10 characters.'; }
  };
  function check(input) {
    var msg = rules[input.name](input.value.trim());
    var field = input.closest('.field');
    field.classList.toggle('invalid', !!msg);
    $('.err', field).textContent = msg;
    return !msg;
  }
  $$('input,textarea', form).forEach(function (i) {
    i.addEventListener('blur', function () { check(i); });
    i.addEventListener('input', function () { if (i.closest('.field').classList.contains('invalid')) check(i); });
  });
  function setStatus(text, ok) { status.textContent = text; status.className = 'status ' + (ok ? 'ok' : 'bad'); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = $$('input,textarea', form).map(check).every(Boolean);
    if (!valid) { setStatus('Please fix the highlighted fields.', false); return; }
    var d = {};
    $$('input,textarea', form).forEach(function (i) { d[i.name] = i.value.trim(); });

    if (FORM_ENDPOINT) {
      setStatus('Sending...', true);
      fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); setStatus('Message sent. Thank you!', true); })
        .catch(function () { setStatus('Message could not be sent. Please email ' + CONTACT_EMAIL + ' directly.', false); });
    } else {
      var body = d.message + '\n\nFrom: ' + d.name + ' (' + d.email + ')';
      window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(d.subject) + '&body=' + encodeURIComponent(body);
      setStatus('Your email app should open with the message ready to send.', true);
    }
  });
})();
