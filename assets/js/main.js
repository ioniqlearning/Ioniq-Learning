/* Ioniq Learning Academy — tiny script: theme toggle + mobile menu.
   No dependencies. Safe if JS is blocked: the site still works. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORE = 'ioniq-theme';

  /* --- theme --- */
  function saved() {
    try { return localStorage.getItem(STORE); } catch (e) { return null; }
  }
  function apply(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
  }
  apply(saved() || 'light');

  function toggleTheme() {
    var isDark = root.getAttribute('data-theme') === 'dark';
    var next = isDark ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem(STORE, next); } catch (e) {}
    syncButtons();
  }
  function syncButtons() {
    var dark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('title', dark ? 'Light mode' : 'Dark mode');
      b.textContent = dark ? '\u2600' : '\u263D';
    });
  }

  /* --- mobile menu --- */
  function setMenuOpen(open) {
    var nav = document.getElementById('primary-nav');
    var btn = document.querySelector('[data-menu-toggle]');
    if (!nav || !btn) return;

    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    btn.setAttribute('title', open ? 'Close menu' : 'Open menu');
    btn.textContent = open ? '\u00d7' : '\u2630';
  }

  function toggleMenu() {
    var nav = document.getElementById('primary-nav');
    if (nav) setMenuOpen(!nav.classList.contains('open'));
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncButtons();

    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.addEventListener('click', toggleTheme);
    });
    document.querySelectorAll('[data-menu-toggle]').forEach(function (b) {
      b.addEventListener('click', toggleMenu);
    });

    // Close the menu after navigation, outside clicks, or Escape.
    document.querySelectorAll('#primary-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });
    document.addEventListener('click', function (event) {
      var nav = document.getElementById('primary-nav');
      var btn = document.querySelector('[data-menu-toggle]');
      if (nav && nav.classList.contains('open') &&
          !nav.contains(event.target) && btn && !btn.contains(event.target)) {
        setMenuOpen(false);
      }
    });
    document.addEventListener('keydown', function (event) {
      var nav = document.getElementById('primary-nav');
      if (event.key === 'Escape' && nav && nav.classList.contains('open')) {
        setMenuOpen(false);
        document.querySelector('[data-menu-toggle]').focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 901px)').matches) setMenuOpen(false);
    });

    // current year in the footer
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    // About page photo: hide the <img> if the file is missing, so the placeholder text shows
    document.querySelectorAll('img[data-photo]').forEach(function (img) {
      var hide = function () { img.style.display = 'none'; };
      if (img.complete && img.naturalWidth === 0) hide();
      img.addEventListener('error', hide);
    });

    // results page: fill the test tubes when the rack scrolls into view
    var rack = document.getElementById('rack');
    if (rack) {
      var fill = function () {
        rack.querySelectorAll('.station').forEach(function (st) {
          var liq = st.querySelector('.liq');
          if (liq) liq.style.height = (st.getAttribute('data-fill') || 0) + '%';
        });
      };
      if (!('IntersectionObserver' in window)) { fill(); }
      else {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { fill(); io.disconnect(); }
          });
        }, { threshold: 0.25 });
        io.observe(rack);
      }
    }
  });
})();
