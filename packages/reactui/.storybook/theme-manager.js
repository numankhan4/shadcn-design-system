/**
 * Storybook Theme Manager
 * Handles theme switching for both manager and preview frames
 * @package @c4/reactui
 */
(function() {
  // Toggle manager theme
  window.sbTheme.toggleManager = function (t) {
    var isDark = t === 'dark' || t === 'highContrastDark';
    document.documentElement.classList.toggle('dark', isDark);
  };

  // Override applyToManager to include toggleManager
  var origApply = window.sbTheme.applyToManager;
  window.sbTheme.applyToManager = function (t, s) {
    origApply(t, s);
    window.sbTheme.toggleManager(t);
  };

  // Apply theme to preview iframe
  window.sbTheme.applyToPreview = function (t, s) {
    var i = document.querySelector('#storybook-preview-iframe');
    if (!i || !i.contentDocument) return;
    try {
      i.contentDocument.documentElement.setAttribute('data-theme', t);
    } catch (e) { }
  };

  // Set preview text size
  window.sbTheme.setPreviewSize = function (i, s) {
    if (s) {
      try {
        i.contentDocument.documentElement.style.fontSize = s + 'px';
      } catch (e) { }
    }
  };

  // Toggle preview dark class
  window.sbTheme.togglePreview = function (i, t) {
    try {
      var isDark = t === 'dark' || t === 'highContrastDark';
      i.contentDocument.documentElement.classList.toggle('dark', isDark);
    } catch (e) { }
  };

  // Override applyToPreview to include size and toggle
  var origPreview = window.sbTheme.applyToPreview;
  window.sbTheme.applyToPreview = function (t, s) {
    origPreview(t, s);
    var i = document.querySelector('#storybook-preview-iframe');
    if (i) {
      window.sbTheme.setPreviewSize(i, s);
      window.sbTheme.togglePreview(i, t);
    }
  };

  // Listen for theme change messages
  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'STORYBOOK_THEME_CHANGE') {
      window.sbTheme.applyToManager(e.data.theme, e.data.textSize);
      window.sbTheme.applyToPreview(e.data.theme, e.data.textSize);
    }
  });

  // Listen for globals updates
  setInterval(function () {
    var c = window.__STORYBOOK_ADDONS_CHANNEL__;
    if (!c) return;
    c.on('globalsUpdated', function (d) {
      if (d.globals && d.globals.theme) {
        var ts = d.globals.textSize || '16';
        window.sbTheme.applyToManager(d.globals.theme, ts);
        window.sbTheme.applyToPreview(d.globals.theme, ts);
      }
    });
  }, 100);
})();
