/**
 * Main Application Controller
 * Coordinates all modules and handles main application logic
 */

class IconExplorerApp {
  constructor() {
    // Initialize modules
    this.iconLoader = new IconLoader();
    this.searchEngine = new IconSearchEngine();
    this.svgDownloader = new SVGDownloader();
    this.iconDrawer = new IconDrawer();
    
    // Application state
    this.allIcons = [];
    this.allCategories = new Set();
    this.filteredIcons = [];
    this.displayedCount = 0;
    this.selectedIcons = new Set();
    this.isLoading = false;
    this.currentIconSize = 24;
    this.currentView = 'grid';
    
    // Constants
    this.ICONS_PER_PAGE = 50;
    
    this.init();
  }
  
  async init() {
    try {
      console.log('Initializing Icon Explorer App...');
      
      // Load icon metadata
      await this.loadIconsMetadata();
      
      // Setup event listeners
      this.setupEventListeners();
      
      // Initial render
      this.applyFilters();
      
      // Warm up cache with common icons
      this.iconLoader.warmupCache();
      
      console.log('Icon Explorer App initialized successfully');
      
    } catch (error) {
      console.error('Failed to initialize app:', error);
      this.showError('Failed to load icon explorer. Please refresh the page.');
    }
  }
  
  async loadIconsMetadata() {
    try {
      const icons = await this.iconLoader.loadIconsMetadata();
      this.allIcons = icons;
      
      // Extract categories
      icons.forEach(icon => {
        if (icon.category) {
          this.allCategories.add(icon.category);
        }
      });
      
      // Populate category filter
      this.populateCategoryFilter();
      
      console.log(`Loaded ${icons.length} icons from ${this.allCategories.size} categories`);
      
    } catch (error) {
      console.error('Failed to load icon metadata:', error);
      throw error;
    }
  }
  
  populateCategoryFilter() {
    const categoryFilter = document.getElementById('categoryFilter');
    if (!categoryFilter) return;
    
    // Clear existing options (keep "All Categories")
    while (categoryFilter.children.length > 1) {
      categoryFilter.removeChild(categoryFilter.lastChild);
    }
    
    const sortedCategories = Array.from(this.allCategories).sort();
    sortedCategories.forEach(category => {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' ');
      categoryFilter.appendChild(option);
    });
  }
  
  setupEventListeners() {
    // Search and filters
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', 
        this.searchEngine.debouncedSearch(() => this.applyFilters())
      );
    }
    
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
      categoryFilter.addEventListener('change', () => this.applyFilters());
    }
    
    const variantFilter = document.getElementById('variantFilter');
    if (variantFilter) {
      variantFilter.addEventListener('change', () => this.handleVariantChange());
    }
    
    // Load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => this.loadMoreIcons());
    }
    
    // View toggles
    const gridViewBtn = document.getElementById('gridView');
    const listViewBtn = document.getElementById('listView');
    
    if (gridViewBtn) gridViewBtn.addEventListener('click', () => this.setView('grid'));
    if (listViewBtn) listViewBtn.addEventListener('click', () => this.setView('list'));
    
    // Icon size slider
    const iconSizeSlider = document.getElementById('iconSize');
    const sizeDisplay = document.getElementById('sizeDisplay');
    
    if (iconSizeSlider && sizeDisplay) {
      iconSizeSlider.addEventListener('input', (e) => {
        this.currentIconSize = parseInt(e.target.value);
        sizeDisplay.textContent = this.currentIconSize + 'px';
        this.updateIconSizes();
      });
    }
    
    // Selection controls
    const selectAllBtn = document.getElementById('selectAllBtn');
    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', () => this.selectAllVisible());
    }
    
    const downloadSelectedBtn = document.getElementById('downloadSelectedBtn');
    if (downloadSelectedBtn) {
      downloadSelectedBtn.addEventListener('click', () => this.downloadSelectedIcons());
    }
    
    // Icon grid event delegation
    const iconsGrid = document.getElementById('iconsGrid');
    if (iconsGrid) {
      iconsGrid.addEventListener('click', (e) => this.handleIconGridClick(e));
      iconsGrid.addEventListener('change', (e) => this.handleIconSelection(e));
    }
    
    // Quick start guide toggle
    const toggleGuideBtn = document.getElementById('toggleGuide');
    if (toggleGuideBtn) {
      toggleGuideBtn.addEventListener('click', () => this.toggleQuickStart());
    }
    
    // Modal controls
    const docsBtn = document.getElementById('docsBtn');
    if (docsBtn) {
      docsBtn.addEventListener('click', () => this.openModal('docsModal'));
    }
    
    const installBtn = document.getElementById('installBtn');
    if (installBtn) {
      installBtn.addEventListener('click', () => this.showInstallModal());
    }
    
    const githubBtn = document.getElementById('githubBtn');
    if (githubBtn) {
      githubBtn.addEventListener('click', () => {
        window.open('https://github.com/yourusername/c4-icons', '_blank');
      });
    }
    
    // Close modals
    document.querySelectorAll('.close-modal').forEach(btn => {
      btn.addEventListener('click', () => this.closeModals());
    });
  }
  
  applyFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    
    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const categoryFilterValue = categoryFilter ? categoryFilter.value : '';
    
    console.log(`Filtering icons: search="${searchTerm}", category="${categoryFilterValue}"`);
    
    // Use search engine for filtering
    this.filteredIcons = this.searchEngine.searchIcons(
      this.allIcons, 
      searchTerm, 
      categoryFilterValue
    );
    
    console.log(`Found ${this.filteredIcons.length} icons after filtering`);
    
    // Reset display
    this.displayedCount = 0;
    const grid = document.getElementById('iconsGrid');
    if (grid) {
      grid.innerHTML = '';
    }
    
    // Load first batch
    this.loadMoreIcons();
    this.updateStats();
  }
  
  handleVariantChange() {
    this.displayedCount = 0;
    const grid = document.getElementById('iconsGrid');
    if (grid) {
      grid.innerHTML = '';
    }
    this.loadMoreIcons();
  }
  
  async loadMoreIcons() {
    if (this.isLoading || this.displayedCount >= this.filteredIcons.length) return;
    
    this.isLoading = true;
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
      loadMoreBtn.innerHTML = `
        <span class="flex items-center">
          <div class="loading-spinner mr-2"></div>
          Loading...
        </span>
      `;
    }
    
    const variantFilter = document.getElementById('variantFilter');
    const variant = variantFilter ? variantFilter.value : 'linear';
    const grid = document.getElementById('iconsGrid');
    
    if (!grid) return;
    
    const endIndex = Math.min(this.displayedCount + this.ICONS_PER_PAGE, this.filteredIcons.length);
    const iconsToLoad = this.filteredIcons.slice(this.displayedCount, endIndex);
    
    console.log(`Loading icons ${this.displayedCount + 1} to ${endIndex} of ${this.filteredIcons.length}`);
    
    // Load icons in smaller batches to avoid overwhelming the server
    const BATCH_SIZE = 10;
    for (let i = 0; i < iconsToLoad.length; i += BATCH_SIZE) {
      const batch = iconsToLoad.slice(i, i + BATCH_SIZE);
      
      // Create icon cards first
      const iconCards = batch.map(icon => this.createIconCard(icon, variant));
      iconCards.forEach(card => grid.appendChild(card));
      
      // Load SVGs asynchronously
      const promises = batch.map(async (icon, index) => {
        try {
          const iconSVG = await this.iconLoader.getIconSVG(icon.name, variant);
          const iconCard = iconCards[index];
          const iconSvgEl = iconCard.querySelector('.icon-svg');
          const placeholder = iconSvgEl.querySelector('.loading-placeholder');
          
          if (placeholder) {
            placeholder.remove();
            iconSvgEl.innerHTML = iconSVG;
            
            // Apply current size
            const svg = iconSvgEl.querySelector('svg');
            if (svg) {
              svg.style.width = this.currentIconSize + 'px';
              svg.style.height = this.currentIconSize + 'px';
            }
          }
        } catch (error) {
          console.warn(`Failed to load SVG for ${icon.name}:`, error);
        }
      });
      
      await Promise.all(promises);
      
      // Small delay between batches
      if (i + BATCH_SIZE < iconsToLoad.length) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
    
    this.displayedCount = endIndex;
    this.isLoading = false;
    
    // Update load more button
    if (loadMoreBtn) {
      if (this.displayedCount >= this.filteredIcons.length) {
        loadMoreBtn.style.display = 'none';
      } else {
        loadMoreBtn.style.display = 'inline-block';
        loadMoreBtn.innerHTML = `
          <span class="flex items-center">
            Load More (${this.filteredIcons.length - this.displayedCount} remaining)
          </span>
        `;
      }
    }
    
    this.updateStats();
  }
  
  createIconCard(icon, variant) {
    const iconCard = document.createElement('div');
    iconCard.className = 'icon-card bg-white rounded-lg border border-gray-200 card-hover cursor-pointer group relative';
    
    const isSelected = this.selectedIcons.has(`${icon.name}-${variant}`);
    const iconId = `${icon.name}-${variant}`;
    
    iconCard.innerHTML = `
      <div class="p-4">
        <div class="flex flex-col items-center space-y-3">
          <!-- Selection checkbox -->
          <div class="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <input type="checkbox" class="icon-checkbox" data-icon-id="${iconId}" ${isSelected ? 'checked' : ''}>
          </div>
          
          <!-- Icon display -->
          <div class="icon-svg text-gray-700 group-hover:text-blue-600 transition-colors" style="font-size: ${this.currentIconSize}px;">
            <div class="loading-placeholder animate-pulse bg-gray-200 rounded" style="width: ${this.currentIconSize}px; height: ${this.currentIconSize}px;"></div>
          </div>
          
          <!-- Icon info -->
          <div class="text-center w-full">
            <div class="text-sm font-medium text-gray-900 truncate" title="${icon.name}">
              ${icon.name}
            </div>
            <div class="text-xs text-gray-500 capitalize">
              ${icon.category || 'uncategorized'}
            </div>
          </div>
        </div>
      </div>
    `;
    
    // Add click handler for opening drawer
    iconCard.addEventListener('click', (e) => {
      // Don't open drawer if clicking on checkbox or action buttons
      if (e.target.type === 'checkbox' || e.target.closest('button')) {
        return;
      }
      
      this.iconDrawer.open(icon.name, icon);
    });
    
    return iconCard;
  }
  
  handleIconGridClick(e) {
    // Handle any remaining click events not handled by the icon cards themselves
    if (e.target.classList.contains('copy-component-btn')) {
      const iconName = e.target.dataset.iconName;
      const variant = e.target.dataset.variant;
      const code = `<${iconName.charAt(0).toUpperCase() + iconName.slice(1)} variant="${variant}" />`;
      this.copyToClipboard(code);
      this.showCopyFeedback('Component code copied!');
    }
  }
  
  handleIconSelection(e) {
    if (e.target.classList.contains('icon-checkbox')) {
      const iconId = e.target.dataset.iconId;
      this.toggleIconSelection(iconId);
    }
  }
  
  toggleIconSelection(iconId) {
    if (this.selectedIcons.has(iconId)) {
      this.selectedIcons.delete(iconId);
    } else {
      this.selectedIcons.add(iconId);
    }
    this.updateSelectionUI();
    
    // Update SVG downloader
    this.svgDownloader.updateSelectedIcons(this.selectedIcons);
  }
  
  updateSelectionUI() {
    const selectedCount = this.selectedIcons.size;
    const downloadBtn = document.getElementById('downloadSelectedBtn');
    
    if (downloadBtn) {
      downloadBtn.textContent = selectedCount > 0 ? `Download Selected (${selectedCount})` : 'Download Selected';
      downloadBtn.disabled = selectedCount === 0;
      downloadBtn.className = selectedCount > 0 
        ? 'px-3 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors'
        : 'px-3 py-2 bg-gray-100 text-gray-600 rounded-md text-sm cursor-not-allowed';
    }
  }
  
  async downloadSelectedIcons() {
    try {
      await this.svgDownloader.downloadSelectedIcons();
    } catch (error) {
      console.error('Download failed:', error);
      this.showError('Download failed. Please try again.');
    }
  }
  
  selectAllVisible() {
    const checkboxes = document.querySelectorAll('.icon-checkbox');
    const allChecked = Array.from(checkboxes).every(cb => cb.checked);
    
    checkboxes.forEach(cb => {
      cb.checked = !allChecked;
      const iconId = cb.dataset.iconId;
      if (cb.checked) {
        this.selectedIcons.add(iconId);
      } else {
        this.selectedIcons.delete(iconId);
      }
    });
    
    this.updateSelectionUI();
    this.svgDownloader.updateSelectedIcons(this.selectedIcons);
  }
  
  updateStats() {
    const total = this.allIcons.length;
    const filtered = this.filteredIcons.length;
    const displayed = this.displayedCount;
    
    // Update various stat displays
    const totalIconsEl = document.getElementById('totalIcons');
    const filteredCountEl = document.getElementById('filteredCount');
    const resultsCountEl = document.getElementById('resultsCount');
    
    if (totalIconsEl) totalIconsEl.textContent = total;
    if (filteredCountEl) filteredCountEl.textContent = filtered;
    if (resultsCountEl) resultsCountEl.textContent = filtered;
  }
  
  setView(view) {
    this.currentView = view;
    const gridBtn = document.getElementById('gridView');
    const listBtn = document.getElementById('listView');
    const iconsGrid = document.getElementById('iconsGrid');
    
    if (gridBtn && listBtn && iconsGrid) {
      if (view === 'grid') {
        gridBtn.className = 'px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-l-md';
        listBtn.className = 'px-3 py-1 text-sm text-gray-500 hover:text-gray-700 rounded-r-md';
        iconsGrid.className = 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4 mb-8';
      } else {
        listBtn.className = 'px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-r-md';
        gridBtn.className = 'px-3 py-1 text-sm text-gray-500 hover:text-gray-700 rounded-l-md';
        iconsGrid.className = 'space-y-2 mb-8';
      }
      
      // Re-render icons in new view
      this.displayedCount = 0;
      iconsGrid.innerHTML = '';
      this.loadMoreIcons();
    }
  }
  
  updateIconSizes() {
    document.querySelectorAll('.icon-svg').forEach(iconEl => {
      iconEl.style.fontSize = this.currentIconSize + 'px';
      const svg = iconEl.querySelector('svg');
      if (svg) {
        svg.style.width = this.currentIconSize + 'px';
        svg.style.height = this.currentIconSize + 'px';
      }
    });
  }
  
  toggleQuickStart() {
    const content = document.getElementById('guideContent');
    const chevron = document.getElementById('guideChevron');
    
    if (content && chevron) {
      if (content.style.display === 'none') {
        content.style.display = 'block';
        chevron.style.transform = 'rotate(0deg)';
      } else {
        content.style.display = 'none';
        chevron.style.transform = 'rotate(-90deg)';
      }
    }
  }
  
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('hidden');
    }
  }
  
  closeModals() {
    document.querySelectorAll('[id$="Modal"]').forEach(modal => {
      modal.classList.add('hidden');
    });
  }
  
  showInstallModal() {
    const code = 'npm install @c4/icons';
    this.copyToClipboard(code);
    this.showCopyFeedback('Install command copied to clipboard!');
  }
  
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      console.error('Copy failed:', error);
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        return successful;
      } catch (err) {
        document.body.removeChild(textArea);
        prompt('Copy this text:', text);
        return false;
      }
    }
  }
  
  showCopyFeedback(message) {
    const feedback = document.getElementById('copyFeedback');
    const messageEl = document.getElementById('copyMessage');
    
    if (feedback && messageEl) {
      messageEl.textContent = message;
      feedback.classList.add('show');
      setTimeout(() => {
        feedback.classList.remove('show');
      }, 3000);
    }
  }
  
  showError(message) {
    // Create error notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 5000);
  }
  
  // Public API methods
  getAppState() {
    return {
      totalIcons: this.allIcons.length,
      filteredIcons: this.filteredIcons.length,
      displayedIcons: this.displayedCount,
      selectedIcons: this.selectedIcons.size,
      currentView: this.currentView,
      currentIconSize: this.currentIconSize,
      cacheStats: this.iconLoader.getCacheStats()
    };
  }
  
  // Expose useful functions globally for the drawer and other components
  getIconSVG(iconName, variant) {
    return this.iconLoader.getIconSVG(iconName, variant);
  }
}

// Global functions for backward compatibility
window.getIconSVG = null;
window.showCopyFeedback = null;

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  window.iconExplorerApp = new IconExplorerApp();
  
  // Set up global functions for drawer access
  window.getIconSVG = (iconName, variant) => window.iconExplorerApp.getIconSVG(iconName, variant);
  window.showCopyFeedback = (message) => window.iconExplorerApp.showCopyFeedback(message);
});

// Export for use in other modules
window.IconExplorerApp = IconExplorerApp;