import { addons } from 'storybook/manager-api';
import yourTheme from './YourTheme';
import './manager-tokens.css';

addons.setConfig({
  theme: yourTheme,
});

// Add TOC tooltip functionality - optimized version
const addTocTooltips = () => {
  const selectors = ['a.toc-link', '.toc-wrapper a'];
  let linksFound = 0;
  
  const addTooltipsToDoc = (doc: Document) => {
    selectors.forEach(selector => {
      const tocLinks = doc.querySelectorAll(selector);
      tocLinks.forEach((link) => {
        const linkElement = link as HTMLElement;
        const textContent = linkElement.textContent?.trim() || '';
        
        if (textContent && !linkElement.hasAttribute('title')) {
          linkElement.setAttribute('title', textContent);
          linksFound++;
        }
      });
    });
  };
  
  // Check main document and iframe
  addTooltipsToDoc(document);
  const iframe = document.querySelector('iframe#storybook-preview-iframe') as HTMLIFrameElement;
  if (iframe?.contentDocument) {
    addTooltipsToDoc(iframe.contentDocument);
  }
  
  return linksFound;
};

// Initial setup with progressive delay
const runTooltips = () => {
  setTimeout(() => addTocTooltips(), 100);
  setTimeout(() => addTocTooltips(), 300);
  setTimeout(() => addTocTooltips(), 600);
  setTimeout(() => addTocTooltips(), 1000);
  setTimeout(() => addTocTooltips(), 2000);
};

runTooltips();

// Efficient observer - triggers on any content change in iframe
let observerTimeout: NodeJS.Timeout;
const handleMutation = () => {
  clearTimeout(observerTimeout);
  observerTimeout = setTimeout(() => addTocTooltips(), 300);
};

const observer = new MutationObserver(handleMutation);

// Start observing and re-setup on navigation
const startObserver = () => {
  const iframe = document.querySelector('iframe#storybook-preview-iframe') as HTMLIFrameElement;
  if (iframe?.contentDocument?.body) {
    observer.disconnect(); // Disconnect previous observer
    observer.observe(iframe.contentDocument.body, {
      childList: true,
      subtree: true,
    });
    addTocTooltips(); // Run immediately when observer starts
  }
};

// Initial observer setup
setTimeout(startObserver, 100);
setTimeout(startObserver, 500);
setTimeout(startObserver, 1000);

// Listen for Storybook navigation events
window.addEventListener('hashchange', () => {
  runTooltips();
  setTimeout(startObserver, 100);
});

// Also watch for iframe load events (when switching stories)
const watchIframe = () => {
  const iframe = document.querySelector('iframe#storybook-preview-iframe') as HTMLIFrameElement;
  if (iframe) {
    iframe.addEventListener('load', () => {
      runTooltips();
      setTimeout(startObserver, 100);
    });
  }
};

setTimeout(watchIframe, 100);
setTimeout(watchIframe, 500);