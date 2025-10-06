/**
 * IconGrid Component - Handles icon grid rendering and infinite scroll
 */
import { Performance } from '../utils/performance.js';

export class IconGrid {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            itemsPerPage: 50,
            enableInfiniteScroll: true,
            ...options
        };
        
        this.icons = [];
        this.currentPage = 0;
        this.isLoading = false;
        this.hasMoreItems = true;
        
        this.onIconClick = options.onIconClick || (() => {});
        this.onLoadMore = options.onLoadMore || (() => {});
        
        this.initializeInfiniteScroll();
    }

    /**
     * Initialize infinite scroll functionality
     */
    initializeInfiniteScroll() {
        if (!this.options.enableInfiniteScroll) return;

        const scrollHandler = Performance.createScrollHandler(() => {
            if (Performance.isNearBottom() && !this.isLoading && this.hasMoreItems) {
                this.loadMore();
            }
        });

        window.addEventListener('scroll', scrollHandler);
        
        // Store reference for cleanup
        this.scrollHandler = scrollHandler;
    }

    /**
     * Set view mode (normal or compact)
     */
    setViewMode(mode) {
        this.container.className = `icon-grid ${mode === 'compact' ? 'compact' : ''}`;
    }

    /**
     * Render icons to the grid
     */
    render(icons, append = false) {
        if (!append) {
            this.container.innerHTML = '';
            this.currentPage = 0;
        }

        this.icons = append ? [...this.icons, ...icons] : icons;

        const fragment = document.createDocumentFragment();
        
        icons.forEach(icon => {
            const iconElement = this.createIconElement(icon);
            fragment.appendChild(iconElement);
        });

        this.container.appendChild(fragment);
    }

    /**
     * Create individual icon element
     */
    createIconElement(iconData) {
        const iconItem = document.createElement('div');
        iconItem.className = 'icon-item';
        iconItem.addEventListener('click', () => this.onIconClick(iconData));

        // Get the current variant to display
        const currentVariant = this.getCurrentVariant();
        const availableVariants = this.getAvailableVariants(iconData);
        const variantToUse = availableVariants.includes(currentVariant) ? 
                           currentVariant : availableVariants[0] || 'linear';

        // Get SVG content for the selected variant
        const svgContent = this.getSvgContent(iconData, variantToUse);
        const variantIndicator = currentVariant && availableVariants.includes(currentVariant) ?
                    `<span class="variant-indicator">${variantToUse}</span>` : '';

        const finalSvgContent = svgContent || this.getPlaceholderSvg();
        console.log('Final SVG content for', iconData.name, ':', finalSvgContent);
        
        iconItem.innerHTML = `
            <div class="icon-svg">${finalSvgContent}</div>
            <div class="icon-name">${iconData.name}</div>
            <div class="icon-meta">
                <span class="icon-category">${iconData.category || 'General'}</span>
                <span class="icon-variants">${availableVariants.length} variant${availableVariants.length > 1 ? 's' : ''} ${variantIndicator}</span>
            </div>
        `;

        return iconItem;
    }

    /**
     * Get SVG content for specific variant
     */
    getSvgContent(iconData, variant = 'linear') {
        let pathContent = null;
        
        if (iconData.svgContent && iconData.svgContent[variant]) {
            pathContent = iconData.svgContent[variant];
        } else {
            // Fallback to other variants if requested variant not available
            const availableVariants = ['linear', 'bulk', 'bold'];
            for (const fallbackVariant of availableVariants) {
                if (iconData.svgContent && iconData.svgContent[fallbackVariant]) {
                    pathContent = iconData.svgContent[fallbackVariant];
                    break;
                }
            }
        }
        
        if (pathContent) {
            return `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${pathContent}</svg>`;
        }
        
        return null;
    }

    /**
     * Get available variants for an icon
     */
    getAvailableVariants(iconData) {
        if (!iconData.svgContent) return [];
        
        return Object.keys(iconData.svgContent).filter(variant => 
            iconData.svgContent[variant] && iconData.svgContent[variant].trim() !== ''
        );
    }

    /**
     * Get current variant filter
     */
    getCurrentVariant() {
        const variantFilter = document.getElementById('variantFilter');
        return variantFilter ? variantFilter.value : 'linear';
    }

    /**
     * Get placeholder SVG for missing icons
     */
    getPlaceholderSvg() {
        return `
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
                <polyline points="21,15 16,10 5,21" stroke="currentColor" stroke-width="2"/>
            </svg>
        `;
    }

    /**
     * Load more icons (trigger callback)
     */
    async loadMore() {
        if (this.isLoading || !this.hasMoreItems) return;

        this.isLoading = true;
        
        try {
            const result = await this.onLoadMore();
            
            if (result && result.icons) {
                this.render(result.icons, true);
                this.hasMoreItems = result.hasMore !== false;
            }
        } catch (error) {
            console.error('Failed to load more icons:', error);
        } finally {
            this.isLoading = false;
        }
    }

    /**
     * Clear the grid
     */
    clear() {
        this.container.innerHTML = '';
        this.icons = [];
        this.currentPage = 0;
        this.hasMoreItems = true;
    }

    /**
     * Update grid with new icons (for search results)
     */
    update(icons, hasMore = false) {
        this.clear();
        this.render(icons);
        this.hasMoreItems = hasMore;
    }

    /**
     * Show loading state
     */
    showLoading() {
        this.isLoading = true;
        const loadingContainer = document.getElementById('loadingContainer');
        if (loadingContainer) {
            loadingContainer.classList.remove('hidden');
        }
    }

    /**
     * Hide loading state
     */
    hideLoading() {
        this.isLoading = false;
        const loadingContainer = document.getElementById('loadingContainer');
        if (loadingContainer) {
            loadingContainer.classList.add('hidden');
        }
    }

    /**
     * Show/hide load more button
     */
    toggleLoadMoreButton(show) {
        const loadMoreContainer = document.getElementById('loadMoreContainer');
        if (loadMoreContainer) {
            loadMoreContainer.classList.toggle('hidden', !show);
        }
    }

    /**
     * Show/hide no results message
     */
    toggleNoResults(show) {
        const noResults = document.getElementById('noResults');
        if (noResults) {
            noResults.classList.toggle('hidden', !show);
        }
    }

    /**
     * Get current grid statistics
     */
    getStats() {
        return {
            totalIcons: this.icons.length,
            currentPage: this.currentPage,
            hasMoreItems: this.hasMoreItems,
            isLoading: this.isLoading
        };
    }

    /**
     * Cleanup event listeners
     */
    destroy() {
        if (this.scrollHandler) {
            window.removeEventListener('scroll', this.scrollHandler);
        }
    }
}