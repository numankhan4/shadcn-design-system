/**
 * Main Application - Modular Icon Explorer
 * Extracted and refactored from optimized-icon-explorer.html
 */
import { IconService } from './services/IconService.js';
import { SearchService } from './services/SearchService.js';
import { IconGrid } from './components/IconGrid.js';
import { IconDrawer } from './components/IconDrawer.js';
import { Performance } from './utils/performance.js';
import { Toast } from './utils/toast.js';

export class ModularIconExplorer {
    constructor() {
        // Services
        this.iconService = new IconService();
        this.searchService = new SearchService();
        
        // State
        this.loadedIcons = [];
        this.filteredIcons = [];
        this.currentPage = 0;
        this.itemsPerPage = 50;
        this.isLoading = false;
        this.hasMoreItems = true;
        this.isSearching = false;
        
        // Initialize components and app
        this.initializeApp();
    }

    /**
     * Initialize the entire application
     */
    async initializeApp() {
        try {
            console.log('🔧 Initializing DOM elements...');
            this.initializeElements();
            
            console.log('🧩 Initializing components...');
            this.initializeComponents();
            
            console.log('🎧 Setting up event listeners...');
            this.initializeEventListeners();
            
            console.log('📊 Loading metadata...');
            await this.loadMetadata();
            
            console.log('🎨 Loading initial icons...');
            await this.loadInitialIcons();
            
            console.log('✅ App initialization complete!');
            
        } catch (error) {
            console.error('❌ Failed to initialize app:', error);
            this.showError(`Failed to initialize icon explorer: ${error.message}`);
            throw error; // Re-throw so it can be caught by the DOMContentLoaded handler
        }
    }

    /**
     * Initialize DOM elements
     */
    initializeElements() {
        this.searchInput = document.getElementById('searchInput');
        this.categoryFilter = document.getElementById('categoryFilter');
        this.variantFilter = document.getElementById('variantFilter');
        this.statsElement = document.getElementById('stats');
        this.iconContainer = document.getElementById('iconContainer');
        this.loadMoreBtn = document.getElementById('loadMoreBtn');
        
        if (!this.iconContainer) {
            throw new Error('Required DOM elements not found');
        }
    }

    /**
     * Initialize components
     */
    initializeComponents() {
        // Initialize icon grid
        this.iconGrid = new IconGrid(this.iconContainer, {
            itemsPerPage: this.itemsPerPage,
            enableInfiniteScroll: true,
            onIconClick: (iconData) => this.openIconDrawer(iconData),
            onLoadMore: () => this.handleLoadMore()
        });

        // Initialize icon drawer
        this.iconDrawer = new IconDrawer({
            onClose: () => this.handleDrawerClose()
        });
    }

    /**
     * Initialize event listeners
     */
    initializeEventListeners() {
        // Search with debouncing
        if (this.searchInput) {
            this.searchInput.addEventListener('input', 
                Performance.debounce(() => this.handleSearch(), 300)
            );
        }

        // Filters
        this.categoryFilter?.addEventListener('change', () => this.handleSearch());
        this.variantFilter?.addEventListener('change', () => this.handleVariantChange());

        // View toggle
        document.querySelectorAll('.view-toggle button').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleViewToggle(e));
        });

        // Load more button
        this.loadMoreBtn?.addEventListener('click', () => this.loadMoreIcons());
    }

    /**
     * Load metadata from service
     */
    async loadMetadata() {
        try {
            await this.iconService.loadMetadata();
            this.populateCategoryFilter();
            
        } catch (error) {
            console.error('Failed to load metadata:', error);
            throw error;
        }
    }

    /**
     * Populate category filter dropdown
     */
    populateCategoryFilter() {
        if (!this.categoryFilter) return;

        const categories = this.iconService.getCategories();
        
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
            this.categoryFilter.appendChild(option);
        });
    }

    /**
     * Load initial batch of icons
     */
    async loadInitialIcons() {
        console.log('🔄 loadInitialIcons called');
        this.currentPage = 0;
        this.loadedIcons = [];
        this.iconGrid.clear();
        
        // Check if we're in search mode
        const searchTerm = this.searchInput?.value?.trim() || '';
        console.log('Search input value:', `"${searchTerm}"`);
        
        if (searchTerm) {
            console.log('⚠️ Search term detected, clearing it to show all icons');
            this.searchInput.value = '';
        }
        
        await this.loadMoreIcons();
    }

    /**
     * Load more icons for pagination
     */
    async loadMoreIcons() {
        console.log('�🚨🚨 LOADMOREICONS METHOD ENTRY 🚨🚨🚨');
        console.log('�📥 loadMoreIcons called - isLoading:', this.isLoading, 'hasMoreItems:', this.hasMoreItems);
        
        if (this.isLoading || !this.hasMoreItems) {
            console.log('🚫 Early return from loadMoreIcons - isLoading:', this.isLoading, 'hasMoreItems:', this.hasMoreItems);
            return;
        }

        console.log('✅ Proceeding with loadMoreIcons');
        this.isLoading = true;
        this.iconGrid.showLoading();

        try {
            const { batch, hasMore } = this.iconService.getMetadataBatch(this.currentPage, this.itemsPerPage);
            console.log(`Loading icons ${this.currentPage * this.itemsPerPage} to ${(this.currentPage + 1) * this.itemsPerPage - 1}`);
            console.log('Batch metadata:', batch.length, 'items');
            console.log('🔍 About to call loadIconBatch...');

            const newIcons = await this.iconService.loadIconBatch(batch);
            console.log('✅ loadIconBatch completed:', newIcons.length, 'icons with full data');
            console.log('First icon example:', newIcons[0]);
            this.loadedIcons.push(...newIcons);

            this.currentPage++;
            this.hasMoreItems = hasMore;

            this.applyNormalFiltersAndRender();
            this.updateStats();

        } catch (error) {
            console.error('Failed to load more icons:', error);
            Toast.error('Failed to load icons');
        } finally {
            this.isLoading = false;
            this.iconGrid.hideLoading();
            this.updateLoadMoreButton();
        }
    }

    /**
     * Handle load more callback from IconGrid
     */
    async handleLoadMore() {
        await this.loadMoreIcons();
        return {
            icons: this.filteredIcons.slice(-this.itemsPerPage), // Return last batch
            hasMore: this.hasMoreItems
        };
    }

    /**
     * Apply filters and render icons (normal pagination mode)
     */
    applyNormalFiltersAndRender() {
        const variantFilter = this.variantFilter?.value || '';
        
        this.filteredIcons = this.searchService.applyVariantFilter(this.loadedIcons, variantFilter);
        console.log('Applying filters - loaded icons:', this.loadedIcons.length, 'filtered icons:', this.filteredIcons.length);
        
        this.iconGrid.render(this.filteredIcons);
        this.iconGrid.toggleNoResults(this.filteredIcons.length === 0 && this.loadedIcons.length > 0);
    }

    /**
     * Handle search functionality
     */
    async handleSearch() {
        const searchTerm = this.searchInput?.value?.trim() || '';
        const categoryFilter = this.categoryFilter?.value || '';
        const variantFilter = this.variantFilter?.value || '';

        this.isSearching = this.searchService.hasActiveFilters(searchTerm, categoryFilter, variantFilter);

        if (this.isSearching) {
            await this.searchAndLoadIcons(searchTerm, categoryFilter, variantFilter);
        } else {
            // Reset to normal pagination mode
            this.loadedIcons = [];
            this.currentPage = 0;
            this.hasMoreItems = true;
            this.iconGrid.clear();
            await this.loadMoreIcons();
        }

        this.updateStats();
        this.updateLoadMoreButton();
    }

    /**
     * Search across all icons and load matching results
     */
    async searchAndLoadIcons(searchTerm, categoryFilter, variantFilter) {
        try {
            console.log('Searching across all metadata...', { searchTerm, categoryFilter, variantFilter });

            // Get filtered metadata from service
            const matchingMetadata = this.iconService.getFilteredMetadata(searchTerm, categoryFilter, variantFilter);
            console.log(`Found ${matchingMetadata.length} matching icons in metadata`);

            // Clear current icons
            this.loadedIcons = [];
            this.iconGrid.clear();

            if (matchingMetadata.length === 0) {
                this.iconGrid.toggleNoResults(true);
                this.filteredIcons = [];
                return;
            } else {
                this.iconGrid.toggleNoResults(false);
            }

            // Show loading
            this.iconGrid.showLoading();

            // Load matching icons in batches for performance
            const allIcons = await Performance.processBatch(
                matchingMetadata,
                (meta) => this.iconService.loadIconData(meta.name).catch(() => null),
                50, // batch size
                10  // delay between batches
            );

            // Filter out failed loads and apply final filters
            this.loadedIcons = allIcons.filter(icon => icon !== null);
            this.applyFinalFiltersAndRender();

        } catch (error) {
            console.error('Search failed:', error);
            Toast.error('Search failed. Please try again.');
        } finally {
            this.iconGrid.hideLoading();
        }
    }

    /**
     * Apply final filters and render (for search results)
     */
    applyFinalFiltersAndRender() {
        const variantFilter = this.variantFilter?.value || '';
        this.filteredIcons = this.searchService.applyFinalFilters(this.loadedIcons, variantFilter);
        this.iconGrid.render(this.filteredIcons);
    }

    /**
     * Handle variant filter changes
     */
    handleVariantChange() {
        const hasActiveFilters = this.searchService.hasActiveFilters(
            this.searchInput?.value?.trim() || '',
            this.categoryFilter?.value || '',
            this.variantFilter?.value || ''
        );

        if (hasActiveFilters) {
            this.handleSearch();
        } else {
            this.applyNormalFiltersAndRender();
            this.updateStats();
        }
    }

    /**
     * Handle view toggle between normal and compact
     */
    handleViewToggle(e) {
        document.querySelector('.view-toggle button.active')?.classList.remove('active');
        e.target.classList.add('active');
        this.iconGrid.setViewMode(e.target.dataset.view);
    }

    /**
     * Open icon drawer with selected icon
     */
    openIconDrawer(iconData) {
        this.iconDrawer.open(iconData);
    }

    /**
     * Handle drawer close
     */
    handleDrawerClose() {
        // Any cleanup needed when drawer closes
    }

    /**
     * Update statistics display
     */
    updateStats() {
        if (!this.statsElement) return;

        const searchTerm = this.searchInput?.value?.trim() || '';
        const categoryFilter = this.categoryFilter?.value || '';
        const variantFilter = this.variantFilter?.value || '';

        const stats = this.searchService.getSearchStats(
            this.loadedIcons.length,
            this.filteredIcons.length,
            searchTerm,
            categoryFilter,
            variantFilter
        );

        if (stats.hasFilters) {
            this.statsElement.innerHTML = `
                Showing ${stats.filtered} of ${this.iconService.metadata.length} icons
                ${stats.searchTerm ? `matching "${stats.searchTerm}"` : ''}
                ${stats.categoryFilter ? `in category "${stats.categoryFilter}"` : ''}
                ${stats.variantFilter ? `with variant "${stats.variantFilter}"` : ''}
            `;
        } else {
            this.statsElement.innerHTML = `
                Showing ${stats.filtered} of ${this.iconService.metadata.length} icons
                ${this.hasMoreItems ? '(loading more as you scroll)' : '(all loaded)'}
            `;
        }
    }

    /**
     * Update load more button visibility
     */
    updateLoadMoreButton() {
        const show = this.hasMoreItems && !this.isSearching;
        this.iconGrid.toggleLoadMoreButton(show);
    }

    /**
     * Show error message
     */
    showError(message) {
        if (this.statsElement) {
            this.statsElement.innerHTML = `
                <div style="color: #ef4444;">
                    ${message}
                </div>
            `;
        }
        Toast.error(message);
    }

    /**
     * Get application statistics
     */
    getAppStats() {
        return {
            loadedIcons: this.loadedIcons.length,
            filteredIcons: this.filteredIcons.length,
            totalMetadata: this.iconService.metadata.length,
            currentPage: this.currentPage,
            isSearching: this.isSearching,
            isLoading: this.isLoading,
            hasMoreItems: this.hasMoreItems,
            cacheStats: this.iconService.getCacheStats()
        };
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('🚀 Initializing Modular Icon Explorer...');
        window.iconExplorer = new ModularIconExplorer();
        console.log('✅ Modular Icon Explorer initialized successfully!');
    } catch (error) {
        console.error('❌ Failed to initialize Modular Icon Explorer:', error);
        
        // Show error message to user
        const body = document.body;
        if (body) {
            body.innerHTML = `
                <div style="padding: 20px; text-align: center; font-family: Arial, sans-serif;">
                    <h2 style="color: #e74c3c;">⚠️ Explorer Failed to Load</h2>
                    <p style="color: #666;">There was an error loading the icon explorer.</p>
                    <p style="color: #666;">Please check the browser console for details.</p>
                    <pre style="background: #f8f8f8; padding: 10px; border-radius: 4px; text-align: left; overflow: auto;">
${error.message}
${error.stack || ''}
                    </pre>
                    <button onclick="location.reload()" style="padding: 10px 20px; background: #3498db; color: white; border: none; border-radius: 4px; cursor: pointer;">
                        Reload Page
                    </button>
                </div>
            `;
        }
    }
});