// Dark & White Mode Controller — persists preference and syncs toggle buttons.
(function () {
  var STORAGE_KEY = 'theme-preference';
  var root = document.documentElement;

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch (e) {
      // Ignore storage access errors in restricted contexts.
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;

    var isDark = theme === 'dark';
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to white mode' : 'Switch to dark mode');
      btn.setAttribute('title', isDark ? 'Switch to white mode' : 'Switch to dark mode');

      var icon = btn.querySelector('[data-theme-icon]');
      if (icon) {
        icon.textContent = isDark ? 'light_mode' : 'dark_mode';
      }

      var label = btn.querySelector('[data-theme-label]');
      if (label) {
        label.textContent = isDark ? 'White' : 'Dark';
      }
    });
  }

  function toggleTheme() {
    var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // Ignore storage access errors.
    }
    applyTheme(next);
  }

  // Apply immediately in <head> to prevent flash of wrong theme.
  applyTheme(getPreferredTheme());

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', toggleTheme);
    });

    if (window.matchMedia) {
      var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      var onMediaChange = function (event) {
        try {
          if (localStorage.getItem(STORAGE_KEY)) return;
        } catch (e) {
          // Ignore storage access errors.
        }
        applyTheme(event.matches ? 'dark' : 'light');
      };

      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', onMediaChange);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(onMediaChange);
      }
    }
  });
})();
