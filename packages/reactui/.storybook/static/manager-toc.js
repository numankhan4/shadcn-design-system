// Hide TOC on Welcome page
(function() {
  function hideTocOnWelcome() {
    var currentPath = window.location.href;
    var isWelcomePage = currentPath.toLowerCase().includes('introduction-welcome');
    var tocSelectors = ['.css-1wizkyk', '.css-q7khkg', 'div:has(> .toc-wrapper)', 'div:has(> p.css-ghy3je)'].join(', ');
    var tocContainers = document.querySelectorAll(tocSelectors);
    tocContainers.forEach(function(el) {
      if (isWelcomePage) {
        el.style.setProperty('display', 'none', 'important');
      } else {
        el.style.removeProperty('display');
      }
    });
  }
  document.addEventListener('DOMContentLoaded', function() {
    hideTocOnWelcome();
    var observer = new MutationObserver(function() { setTimeout(hideTocOnWelcome, 100); });
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('popstate', function() { setTimeout(hideTocOnWelcome, 100); });
    setInterval(hideTocOnWelcome, 500);
  });
})();
