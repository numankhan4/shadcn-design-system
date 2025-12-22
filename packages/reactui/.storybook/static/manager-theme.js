// Manager theme controller
(function() {
  window.sbTheme = window.sbTheme || {};
  function isDarkTheme(theme) {
    return theme === 'dark' || theme === 'highContrastDark';
  }
  function applyManagerTheme(theme, textSize) {
    document.documentElement.setAttribute('data-theme', theme);
    if (textSize) {
      document.documentElement.style.fontSize = textSize + 'px';
    }
    document.documentElement.classList.toggle('dark', isDarkTheme(theme));
  }
  function applyPreviewTheme(theme, textSize) {
    var iframe = document.querySelector('#storybook-preview-iframe');
    if (!iframe || !iframe.contentDocument) return;
    try {
      iframe.contentDocument.documentElement.setAttribute('data-theme', theme);
      iframe.contentDocument.documentElement.classList.toggle('dark', isDarkTheme(theme));
      if (textSize) {
        iframe.contentDocument.documentElement.style.fontSize = textSize + 'px';
      }
    } catch (e) {}
  }
  window.sbTheme.applyToManager = applyManagerTheme;
  window.sbTheme.applyToPreview = applyPreviewTheme;
  window.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'STORYBOOK_THEME_CHANGE') {
      applyManagerTheme(event.data.theme, event.data.textSize);
      applyPreviewTheme(event.data.theme, event.data.textSize);
    }
  });
  setInterval(function() {
    var channel = window.__STORYBOOK_ADDONS_CHANNEL__;
    if (!channel) return;
    channel.on('globalsUpdated', function(data) {
      if (!data.globals || !data.globals.theme) return;
      var size = data.globals.textSize || '16';
      applyManagerTheme(data.globals.theme, size);
      applyPreviewTheme(data.globals.theme, size);
    });
  }, 100);
})();
