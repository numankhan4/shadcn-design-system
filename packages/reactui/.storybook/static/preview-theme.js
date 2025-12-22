// Preview theme controller
(function() {
  window.sbTheme = window.sbTheme || {};
  function isDark(theme) {
    return theme === 'dark' || theme === 'highContrastDark';
  }
  function applyManager(theme, size) {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', isDark(theme));
    if (size) document.documentElement.style.fontSize = size + 'px';
  }
  function applyPreview(theme, size) {
    var iframe = document.querySelector('#storybook-preview-iframe');
    if (!iframe || !iframe.contentDocument) return;
    try {
      var doc = iframe.contentDocument.documentElement;
      doc.setAttribute('data-theme', theme);
      doc.classList.toggle('dark', isDark(theme));
      if (size) doc.style.fontSize = size + 'px';
    } catch (e) {}
  }
  window.sbTheme.applyToManager = applyManager;
  window.sbTheme.applyToPreview = applyPreview;
  window.addEventListener('message', function(e) {
    if (e.data && e.data.type === 'STORYBOOK_THEME_CHANGE') {
      applyManager(e.data.theme, e.data.textSize);
      applyPreview(e.data.theme, e.data.textSize);
    }
  });
  var channel = window.__STORYBOOK_ADDONS_CHANNEL__;
  if (channel) {
    channel.on('globalsUpdated', function(d) {
      if (!d.globals || !d.globals.theme) return;
      applyManager(d.globals.theme, d.globals.textSize);
      applyPreview(d.globals.theme, d.globals.textSize);
    });
    channel.emit('getGlobals');
  }
})();
