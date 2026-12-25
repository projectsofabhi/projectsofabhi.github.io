/* Abhijith Pradeepkumar — site scripts (no dependencies) */
(function () {
  'use strict';
  var CFG = window.SITE_CONFIG || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function val(v) { return typeof v === 'string' ? v.trim() : ''; }
  function disable(a, note) { a.removeAttribute('href'); a.setAttribute('role', 'link'); a.setAttribute('aria-disabled', 'true'); a.title = note; }
  function ext(a, url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }

  /* ---------- Config → page ---------- */
  function applyConfig() {
    var email = val(CFG.email), li = val(CFG.linkedin), gh = val(CFG.github), cv = val(CFG.cv);
    var urls = { linkedin: li, github: gh, email: email ? 'mailto:' + email : '' };

    $$('[data-social]').forEach(function (a) {
      var u = urls[a.getAttribute('data-social')];
      if (!u) disable(a, a.getAttribute('aria-label') + ' coming soon');
      else if (u.indexOf('mailto:') === 0) a.href = u; else ext(a, u);
    });

    var acts = { email: urls.email, linkedin: li, github: gh, cv: cv };
    $$('[data-action]').forEach(function (a) {
      var k = a.getAttribute('data-action'), u = acts[k];
      if (!u) return disable(a, 'Coming soon');
      if (k === 'email') a.href = u;
      else if (k === 'cv') { a.href = u; a.setAttribute('download', ''); }
      else ext(a, u);
    });

    var et = $('[data-field="email-text"]');
    if (et && email) et.innerHTML = '<a href="mailto:' + email + '">' + email + '</a>';
    $$('[data-field="location"]').forEach(function (el) { el.textContent = val(CFG.location) || 'India'; });

    var P = CFG.projects || {};
    $$('[data-project]').forEach(function (card) {
      var id = card.getAttribute('data-project'), p = P[id] || {};
      var img = $('.card__img img', card);
      if (img && val(p.image)) img.src = val(p.image);
      var box = $('[data-links="' + id + '"]', card);
      if (!box) return;
      var title = $('h3', card).textContent;
      var view = document.createElement('a');
      view.textContent = val(p.link) ? 'View project →' : 'Project link coming soon';
      view.setAttribute('aria-label', 'View project: ' + title);
      if (val(p.link)) ext(view, val(p.link)); else disable(view, 'Link coming soon');
      box.appendChild(view);
      [['repo', 'Code'], ['video', 'Video']].forEach(function (k) {
        if (!val(p[k[0]])) return;
        var a = document.createElement('a'); a.textContent = k[1]; ext(a, val(p[k[0]])); box.appendChild(a);
      });
    });

    document.addEventListener('click', function (e) {
      if (e.target.closest('[aria-disabled="true"]')) e.preventDefault();
    });
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Header + menu + active link ---------- */
  function initHeader() {
    var header = $('.header'), btn = $('#menuBtn'), nav = $('.nav');
    function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 10); }
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    });
    $$('.nav a').forEach(function (a) {
      a.addEventListener('click', function () { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { btn.click(); btn.focus(); }
    });

    if ('IntersectionObserver' in window) {
      var links = $$('.nav a');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) {
            var on = a.getAttribute('href') === '#' + en.target.id;
            a.classList.toggle('is-active', on);
            if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main section[id]').forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- Split-face hero ----------
     Moving the pointer left reveals more of the illustrated "engineer"
     side; moving right reveals more of the photo "coder" side. */
  function initHero() {
    var hero = $('#hero');
    if (!hero || reduced || !window.matchMedia('(hover: hover) and (min-width: 821px)').matches) return;
    var base = 50, cur = base, target = base, raf = 0;
    function tick() {
      cur += (target - cur) * 0.12;
      hero.style.setProperty('--split', cur.toFixed(2) + '%');
      if (Math.abs(target - cur) > 0.05) raf = requestAnimationFrame(tick); else raf = 0;
    }
    function go(t) { target = t; if (!raf) raf = requestAnimationFrame(tick); }
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width; // 0..1
      go(base + (0.5 - x) * 40);              // left → ~68%, right → ~28%
      hero.classList.toggle('is-left', x < 0.42);
      hero.classList.toggle('is-right', x > 0.58);
    });
    hero.addEventListener('pointerleave', function () {
      go(base); hero.classList.remove('is-left', 'is-right');
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (reduced || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-visible'); }); return; }
    // stagger siblings
    $$('.cards, .skills').forEach(function (g) { $$('.reveal', g).forEach(function (el, i) { el.style.setProperty('--i', i % 3); }); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  function boot() { applyConfig(); initHeader(); initHero(); initReveal(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
