// Hide TOC on Welcome page - Preview
(function() {
  function hideTocOnWelcome() {
    var isWelcome = window.location.href.toLowerCase().includes('introduction-welcome');
    ['.css-1wizkyk', '.css-q7khkg', '.toc-wrapper', 'p.css-ghy3je'].forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el) {
        if (isWelcome) el.style.setProperty('display', 'none', 'important');
        else el.style.removeProperty('display');
      });
    });
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', hideTocOnWelcome);
  else hideTocOnWelcome();
  new MutationObserver(function() { setTimeout(hideTocOnWelcome, 100); })
    .observe(document.body, { childList: true, subtree: true });
  setInterval(hideTocOnWelcome, 500);
})();
