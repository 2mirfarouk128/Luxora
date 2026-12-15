/* ==========================================================================
   LUXORA — Theme handling (dark / light), persisted in localStorage
   ========================================================================== */

(function () {
  'use strict';

  const KEY = 'luxora-theme';
  const root = document.documentElement;

  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem(KEY, theme); } catch (e) { /* private mode */ }
  }

  // Safe read even if storage is unavailable
  if (!root.getAttribute('data-theme')) {
    let stored = 'dark';
    try { stored = localStorage.getItem(KEY) || 'dark'; } catch (e) {}
    root.setAttribute('data-theme', stored);
  }

  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      apply(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  // Keep tabs in sync
  window.addEventListener('storage', function (e) {
    if (e.key === KEY && e.newValue) root.setAttribute('data-theme', e.newValue);
  });
})();
