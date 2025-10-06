/**
 * IconService - Handles icon data loading and caching
 * Extracted from optimized-icon-explorer.html
 */
export class IconService {
    constructor() {
        this.metadata = [];
        this.iconCache = new Map();
        this.categories = new Set();
        this.isLoading = false;
    }

    /**
     * Load and cache metadata for all icons
     */
    async loadMetadata() {
        try {
            console.log('Loading metadata...');
            const response = await fetch('../src/icons/metadata.json');
            
            if (!response.ok) {
                throw new Error(`Failed to load metadata: ${response.status}`);
            }
            
            this.metadata = await response.json();
            console.log(`Loaded metadata for ${this.metadata.length} icons`);
            
            // Extract categories from metadata
            this.metadata.forEach(icon => {
                if (icon.category) {
                    this.categories.add(icon.category);
                }
            });
            
            return this.metadata;
            
        } catch (error) {
            console.error('Failed to load metadata:', error);
            throw error;
        }
    }

    /**
     * Load individual icon data
     */
    async loadIconData(iconName) {
        // Check cache first
        if (this.iconCache.has(iconName)) {
            return this.iconCache.get(iconName);
        }

        try {
            const response = await fetch(`../src/icons/${iconName}.json`);
            
            if (!response.ok) {
                throw new Error(`Failed to load icon data: ${response.status}`);
            }
            
            const iconData = await response.json();
            
            // Cache the result
            this.iconCache.set(iconName, iconData);
            
            return iconData;
        } catch (error) {
            console.warn(`Failed to load icon ${iconName}:`, error);
            throw error;
        }
    }

    /**
     * Load a batch of icons
     */
    async loadIconBatch(iconMetadata, batchSize = 50) {
        console.log('📦 loadIconBatch called with', iconMetadata.length, 'icons');
        
        try {
            const promises = iconMetadata.map(async (meta) => {
                try {
                    const iconData = await this.loadIconData(meta.name);
                    return iconData;
                } catch (error) {
                    console.warn(`Failed to load icon ${meta.name}:`, error);
                    return null;
                }
            });
            
            console.log('⏳ Waiting for Promise.all...');
            const results = await Promise.all(promises);
            const filteredResults = results.filter(icon => icon !== null);
            console.log('📦 loadIconBatch completed:', filteredResults.length, 'successful,', results.length - filteredResults.length, 'failed');
            
            return filteredResults;
        } catch (error) {
            console.error('❌ loadIconBatch failed:', error);
            throw error;
        }
    }

    /**
     * Get paginated batch of metadata
     */
    getMetadataBatch(page, itemsPerPage) {
        const startIndex = page * itemsPerPage;
        const endIndex = Math.min(startIndex + itemsPerPage, this.metadata.length);
        return {
            batch: this.metadata.slice(startIndex, endIndex),
            hasMore: endIndex < this.metadata.length,
            startIndex,
            endIndex
        };
    }

    /**
     * Get all categories
     */
    getCategories() {
        return Array.from(this.categories).sort();
    }

    /**
     * Get metadata by filters
     */
    getFilteredMetadata(searchTerm = '', category = '', variant = '') {
        return this.metadata.filter(iconMeta => {
            // Flexible search matching on metadata
            const matchesSearch = !searchTerm || this.flexibleMatchMetadata(iconMeta, searchTerm);
            
            // Category filter on metadata
            const matchesCategory = !category || iconMeta.category === category;
            
            // Variant filter on metadata - check if icon has the required variant
            const matchesVariant = !variant || 
                (iconMeta.variants && iconMeta.variants.includes(variant));
            
            return matchesSearch && matchesCategory && matchesVariant;
        });
    }

    /**
     * Flexible metadata search matching
     */
    flexibleMatchMetadata(iconMeta, searchTerm) {
        // Split search term into words for flexible matching
        const searchWords = searchTerm.toLowerCase().split(/\s+/).filter(word => word.length > 0);
        
        const searchableText = [
            iconMeta.name.toLowerCase(),
            (iconMeta.category || '').toLowerCase(),
            ...(iconMeta.tags || []).map(tag => tag.toLowerCase())
        ].join(' ');
        
        // Check if all search words are found (flexible partial matching)
        return searchWords.every(word => {
            // Direct substring match
            if (searchableText.includes(word)) return true;
            
            // Fuzzy matching - allow for small typos
            const words = searchableText.split(/\s+/);
            return words.some(textWord => {
                if (textWord.includes(word) || word.includes(textWord)) return true;
                
                // Simple edit distance for very short words
                if (word.length <= 3 && textWord.length <= 3) {
                    return this.editDistance(word, textWord) <= 1;
                }
                
                return false;
            });
        });
    }

    /**
     * Calculate edit distance for fuzzy matching
     */
    editDistance(str1, str2) {
        const matrix = [];
        
        for (let i = 0; i <= str2.length; i++) {
            matrix[i] = [i];
        }
        
        for (let j = 0; j <= str1.length; j++) {
            matrix[0][j] = j;
        }
        
        for (let i = 1; i <= str2.length; i++) {
            for (let j = 1; j <= str1.length; j++) {
                if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1, // substitution
                        matrix[i][j - 1] + 1,     // insertion
                        matrix[i - 1][j] + 1      // deletion
                    );
                }
            }
        }
        
        return matrix[str2.length][str1.length];
    }

    /**
     * Clear cache
     */
    clearCache() {
        this.iconCache.clear();
    }

    /**
     * Get cache statistics
     */
    getCacheStats() {
        return {
            size: this.iconCache.size,
            metadataLength: this.metadata.length,
            categoriesCount: this.categories.size
        };
    }
}