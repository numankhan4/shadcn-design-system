/**
 * Icon Drawer Controller
 * Handles the drawer functionality for icon interactions
 */

class IconDrawer {
  constructor() {
    this.currentIcon = null;
    this.currentVariant = 'linear';
    this.currentSize = 64;
    this.isOpen = false;
    
    this.init();
  }
  
  init() {
    this.createDrawerHTML();
    this.attachEventListeners();
  }
  
  createDrawerHTML() {
    const drawerHTML = `
      <!-- Drawer Overlay -->
      <div id="drawerOverlay" class="drawer-overlay">
      </div>
      
      <!-- Icon Drawer -->
      <div id="iconDrawer" class="icon-drawer">
        <div class="drawer-header">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-semibold text-gray-900">Icon Details</h3>
            <button id="closeDrawer" class="text-gray-400 hover:text-gray-600 transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>
        
        <div class="drawer-content">
          <!-- Icon Preview -->
          <div class="icon-preview" id="drawerIconPreview">
            <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
          </div>
          
          <!-- Icon Info -->
          <div class="text-center mb-6">
            <h4 id="drawerIconName" class="text-xl font-semibold text-gray-900 mb-2">Icon Name</h4>
            <div class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              <span id="drawerIconCategory">Category</span>
            </div>
          </div>
          
          <!-- Variant Selector -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-3">Variant</label>
            <div class="variant-selector" id="variantSelector">
              <button class="variant-button active" data-variant="linear">Linear</button>
              <button class="variant-button" data-variant="outline">Outline</button>
              <button class="variant-button" data-variant="bulk">Bulk</button>
              <button class="variant-button" data-variant="bold">Bold</button>
            </div>
          </div>
          
          <!-- Size Slider -->
          <div class="size-slider mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-3">Size</label>
            <div class="size-slider-container">
              <input type="range" id="drawerSizeSlider" min="16" max="128" value="64" class="flex-1">
              <div class="size-display" id="drawerSizeDisplay">64px</div>
            </div>
          </div>
          
          <!-- Action Buttons -->
          <div class="action-grid">
            <button class="action-button" id="copyIconName">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a.997.997 0 01-1.414 0l-7-7A1.997 1.997 0 013 12V7a4 4 0 014-4z"></path>
              </svg>
              <span class="action-button-text">Copy Name</span>
            </button>
            
            <button class="action-button" id="copyImport">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <span class="action-button-text">Copy Import</span>
            </button>
            
            <button class="action-button" id="copyComponent">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
              </svg>
              <span class="action-button-text">Copy Component</span>
            </button>
            
            <button class="action-button" id="downloadSvg">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"></path>
              </svg>
              <span class="action-button-text">Download SVG</span>
            </button>
          </div>
          
          <!-- Code Preview -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-3">Code Preview</label>
            <div class="code-preview">
              <code id="codePreview">
                &lt;Icon name="home" variant="linear" size={24} /&gt;
              </code>
            </div>
            <button id="copyCodePreview" class="w-full px-3 py-2 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200 transition-colors">
              Copy Code
            </button>
          </div>
          
          <!-- SVG Preview -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-3">SVG Code</label>
            <div class="code-preview" style="max-height: 200px; overflow-y: auto;">
              <code id="svgPreview" style="font-size: 0.75rem; line-height: 1.4;">
                Loading SVG...
              </code>
            </div>
            <button id="copySvgCode" class="w-full px-3 py-2 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200 transition-colors">
              Copy SVG
            </button>
          </div>
          
          <!-- Additional Actions -->
          <div class="border-t pt-4">
            <button id="viewAllVariants" class="w-full px-3 py-2 bg-blue-100 text-blue-700 rounded-md text-sm hover:bg-blue-200 transition-colors mb-2">
              View All Variants
            </button>
            <button id="addToFavorites" class="w-full px-3 py-2 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200 transition-colors">
              Add to Favorites
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', drawerHTML);
  }
  
  attachEventListeners() {
    // Close drawer events
    document.getElementById('closeDrawer').addEventListener('click', () => this.close());
    document.getElementById('drawerOverlay').addEventListener('click', () => this.close());
    
    // Variant selection
    document.getElementById('variantSelector').addEventListener('click', (e) => {
      if (e.target.classList.contains('variant-button')) {
        this.selectVariant(e.target.dataset.variant);
      }
    });
    
    // Size slider
    const sizeSlider = document.getElementById('drawerSizeSlider');
    const sizeDisplay = document.getElementById('drawerSizeDisplay');
    
    sizeSlider.addEventListener('input', (e) => {
      this.currentSize = parseInt(e.target.value);
      sizeDisplay.textContent = this.currentSize + 'px';
      this.updateIconPreview();
    });
    
    // Action buttons
    document.getElementById('copyIconName').addEventListener('click', () => this.copyIconName());
    document.getElementById('copyImport').addEventListener('click', () => this.copyImport());
    document.getElementById('copyComponent').addEventListener('click', () => this.copyComponent());
    document.getElementById('downloadSvg').addEventListener('click', () => this.downloadSvg());
    document.getElementById('copyCodePreview').addEventListener('click', () => this.copyCodePreview());
    document.getElementById('copySvgCode').addEventListener('click', () => this.copySvgCode());
    document.getElementById('viewAllVariants').addEventListener('click', () => this.viewAllVariants());
    document.getElementById('addToFavorites').addEventListener('click', () => this.addToFavorites());
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (this.isOpen && e.key === 'Escape') {
        this.close();
      }
    });
  }
  
  async open(iconName, iconData) {
    this.currentIcon = iconData;
    this.currentIcon.name = iconName;
    this.isOpen = true;
    
    // Update drawer content
    document.getElementById('drawerIconName').textContent = iconName;
    document.getElementById('drawerIconCategory').textContent = 
      iconData.category ? iconData.category.charAt(0).toUpperCase() + iconData.category.slice(1) : 'Uncategorized';
    
    // Show drawer
    document.getElementById('drawerOverlay').classList.add('open');
    document.getElementById('iconDrawer').classList.add('open');
    
    // Load icon preview
    await this.updateIconPreview();
    this.updateCodePreview();
  }
  
  close() {
    this.isOpen = false;
    document.getElementById('drawerOverlay').classList.remove('open');
    document.getElementById('iconDrawer').classList.remove('open');
  }
  
  selectVariant(variant) {
    this.currentVariant = variant;
    
    // Update variant buttons
    document.querySelectorAll('.variant-button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.variant === variant);
    });
    
    // Update preview
    this.updateIconPreview();
    this.updateCodePreview();
  }
  
  async updateIconPreview() {
    if (!this.currentIcon) return;
    
    const preview = document.getElementById('drawerIconPreview');
    const iconName = this.currentIcon.name;
    
    try {
      // Get SVG from the global function
      if (typeof getIconSVG === 'function') {
        const svgContent = await getIconSVG(iconName, this.currentVariant);
        preview.innerHTML = svgContent;
        
        // Apply current size
        const svg = preview.querySelector('svg');
        if (svg) {
          svg.style.width = this.currentSize + 'px';
          svg.style.height = this.currentSize + 'px';
          svg.style.color = '#374151'; // text-gray-700
        }
        
        // Update SVG preview code
        this.updateSvgPreview(svgContent);
      }
    } catch (error) {
      console.error('Error loading icon preview:', error);
      preview.innerHTML = `
        <div class="text-center text-gray-500">
          <svg class="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
          </svg>
          <p>Failed to load icon</p>
        </div>
      `;
    }
  }
  
  updateCodePreview() {
    if (!this.currentIcon) return;
    
    const componentName = this.currentIcon.name.charAt(0).toUpperCase() + 
                         this.currentIcon.name.slice(1).replace(/[-_]/g, '');
    
    const code = `&lt;${componentName} variant="${this.currentVariant}" size={${this.currentSize}} /&gt;`;
    document.getElementById('codePreview').innerHTML = code;
  }
  
  updateSvgPreview(svgContent) {
    const formattedSvg = this.formatXML(svgContent);
    document.getElementById('svgPreview').textContent = formattedSvg;
  }
  
  formatXML(xml) {
    let formatted = '';
    let indent = '';
    xml.split(/>\s*</).forEach(node => {
      if (node.match(/^\/\w/)) indent = indent.substring(2);
      formatted += indent + '<' + node + '>\r\n';
      if (node.match(/^<?\w[^>]*[^\/]$/)) indent += '  ';
    });
    return formatted.substring(1, formatted.length - 3);
  }
  
  // Action methods
  async copyIconName() {
    if (!this.currentIcon) return;
    
    try {
      await navigator.clipboard.writeText(this.currentIcon.name);
      this.showSuccessMessage('Icon name copied!');
    } catch (error) {
      console.error('Copy failed:', error);
    }
  }
  
  async copyImport() {
    if (!this.currentIcon) return;
    
    const componentName = this.currentIcon.name.charAt(0).toUpperCase() + 
                         this.currentIcon.name.slice(1).replace(/[-_]/g, '');
    
    const importCode = `import { ${componentName} } from '@c4/icons/react/components';`;
    
    try {
      await navigator.clipboard.writeText(importCode);
      this.showSuccessMessage('Import statement copied!');
    } catch (error) {
      console.error('Copy failed:', error);
    }
  }
  
  async copyComponent() {
    if (!this.currentIcon) return;
    
    const componentName = this.currentIcon.name.charAt(0).toUpperCase() + 
                         this.currentIcon.name.slice(1).replace(/[-_]/g, '');
    
    const componentCode = `<${componentName} variant="${this.currentVariant}" size={${this.currentSize}} />`;
    
    try {
      await navigator.clipboard.writeText(componentCode);
      this.showSuccessMessage('Component code copied!');
    } catch (error) {
      console.error('Copy failed:', error);
    }
  }
  
  async downloadSvg() {
    if (!this.currentIcon) return;
    
    try {
      const svgContent = await getIconSVG(this.currentIcon.name, this.currentVariant);
      
      // Create blob and download
      const blob = new Blob([svgContent], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.currentIcon.name}-${this.currentVariant}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      this.showSuccessMessage('SVG downloaded!');
    } catch (error) {
      console.error('Download failed:', error);
    }
  }
  
  async copyCodePreview() {
    const codeEl = document.getElementById('codePreview');
    const code = codeEl.textContent;
    
    try {
      await navigator.clipboard.writeText(code);
      this.showSuccessMessage('Code copied!');
    } catch (error) {
      console.error('Copy failed:', error);
    }
  }
  
  async copySvgCode() {
    const svgEl = document.getElementById('svgPreview');
    const code = svgEl.textContent;
    
    try {
      await navigator.clipboard.writeText(code);
      this.showSuccessMessage('SVG code copied!');
    } catch (error) {
      console.error('Copy failed:', error);
    }
  }
  
  viewAllVariants() {
    // Close drawer and trigger search for this icon
    this.close();
    
    // Set search to this icon name
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.value = this.currentIcon.name;
      searchInput.dispatchEvent(new Event('input'));
    }
  }
  
  addToFavorites() {
    // Store in localStorage
    const favorites = JSON.parse(localStorage.getItem('c4-icon-favorites') || '[]');
    const iconId = `${this.currentIcon.name}-${this.currentVariant}`;
    
    if (!favorites.includes(iconId)) {
      favorites.push(iconId);
      localStorage.setItem('c4-icon-favorites', JSON.stringify(favorites));
      this.showSuccessMessage('Added to favorites!');
    } else {
      this.showSuccessMessage('Already in favorites!');
    }
  }
  
  showSuccessMessage(message) {
    // Show success feedback
    if (typeof showCopyFeedback === 'function') {
      showCopyFeedback(message);
    } else {
      // Fallback
      const feedback = document.getElementById('copyFeedback');
      if (feedback) {
        const messageEl = document.getElementById('copyMessage');
        if (messageEl) {
          messageEl.textContent = message;
          feedback.classList.add('show');
          setTimeout(() => {
            feedback.classList.remove('show');
          }, 2000);
        }
      }
    }
  }
}

// Export for use in main application
window.IconDrawer = IconDrawer;