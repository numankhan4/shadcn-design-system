/**
 * SearchService - Handles search functionality and filtering
 * Extracted from optimized-icon-explorer.html
 */
export class SearchService {
    constructor() {
        this.searchDebounceTimer = null;
        this.lastSearchTerm = '';
    }

    /**
     * Apply variant filter to loaded icons
     */
    applyVariantFilter(icons, variantFilter) {
        if (!variantFilter) {
            return icons;
        }

        return icons.filter(icon => {
            return (icon.variants && icon.variants.includes(variantFilter)) ||
                   (icon.svgContent && icon.svgContent[variantFilter]);
        });
    }

    /**
     * Apply final filters to loaded icon data
     */
    applyFinalFilters(icons, variantFilter) {
        return icons.filter(icon => {
            // Final variant check on actual icon data
            const matchesVariant = !variantFilter || 
                (icon.variants && icon.variants.includes(variantFilter)) ||
                (icon.svgContent && icon.svgContent[variantFilter]);
            
            return matchesVariant;
        });
    }

    /**
     * Debounced search execution
     */
    debouncedSearch(callback, delay = 300) {
        clearTimeout(this.searchDebounceTimer);
        this.searchDebounceTimer = setTimeout(callback, delay);
    }

    /**
     * Check if any filters are active
     */
    hasActiveFilters(searchTerm, categoryFilter, variantFilter) {
        return searchTerm.trim() !== '' || 
               categoryFilter !== '' || 
               variantFilter !== '';
    }

    /**
     * Normalize search text for flexible matching
     */
    normalizeSearchText(text) {
        if (!text) return '';
        return text
            .toLowerCase()
            .replace(/[-_\s]+/g, '') // Remove spaces, hyphens, and underscores
            .replace(/([a-z])([A-Z])/g, '$1$2'); // Handle camelCase
    }

    /**
     * Create multiple search variations for better matching
     */
    createSearchVariations(iconName) {
        const variations = new Set();
        
        // Original name as-is
        variations.add(iconName.toLowerCase());
        
        // Remove special characters
        variations.add(iconName.replace(/[-_\s]/g, '').toLowerCase());
        
        // Split on camelCase
        const camelSplit = iconName.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
        variations.add(camelSplit);
        
        // Split on special characters
        const specialSplit = iconName.replace(/[-_]/g, ' ').toLowerCase();
        variations.add(specialSplit);
        
        return Array.from(variations);
    }

    /**
     * Flexible search matching with multiple strategies
     */
    flexibleMatch(iconData, searchTerm) {
        if (!searchTerm) return true;
        
        const normalizedSearch = this.normalizeSearchText(searchTerm);
        const searchWords = searchTerm.toLowerCase().split(/\s+/).filter(word => word.length > 0);
        
        // Create searchable text from icon data
        const searchableFields = [
            iconData.name || '',
            iconData.category || '',
            iconData.originalName || '',
            ...(iconData.tags || [])
        ];
        
        const searchableText = searchableFields.join(' ').toLowerCase();
        
        // Strategy 1: Direct substring match
        if (searchableText.includes(searchTerm.toLowerCase())) {
            return true;
        }
        
        // Strategy 2: Normalized text match
        const normalizedText = this.normalizeSearchText(searchableText);
        if (normalizedText.includes(normalizedSearch)) {
            return true;
        }
        
        // Strategy 3: Word-by-word matching
        const textWords = searchableText.split(/\s+/);
        const wordMatches = searchWords.every(searchWord => {
            return textWords.some(textWord => {
                return textWord.includes(searchWord) || 
                       searchWord.includes(textWord) ||
                       this.fuzzyMatch(searchWord, textWord);
            });
        });
        
        if (wordMatches) return true;
        
        // Strategy 4: Search variations
        const variations = this.createSearchVariations(iconData.name || '');
        return variations.some(variation => 
            variation.includes(searchTerm.toLowerCase()) ||
            searchTerm.toLowerCase().includes(variation)
        );
    }

    /**
     * Simple fuzzy matching for small words
     */
    fuzzyMatch(word1, word2) {
        if (word1.length <= 2 || word2.length <= 2) {
            return false; // Too short for fuzzy matching
        }
        
        // Calculate Levenshtein distance
        const distance = this.levenshteinDistance(word1, word2);
        const maxLength = Math.max(word1.length, word2.length);
        
        // Allow 1 error for words up to 4 chars, 2 errors for longer words
        const allowedErrors = maxLength <= 4 ? 1 : 2;
        
        return distance <= allowedErrors;
    }

    /**
     * Calculate Levenshtein distance between two strings
     */
    levenshteinDistance(str1, str2) {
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
     * Search icons with comprehensive matching
     */
    searchIcons(icons, searchTerm, categoryFilter = '', variantFilter = '') {
        let filteredIcons = icons;

        // Apply search term
        if (searchTerm && searchTerm.trim() !== '') {
            filteredIcons = filteredIcons.filter(icon => 
                this.flexibleMatch(icon, searchTerm.trim())
            );
        }

        // Apply category filter
        if (categoryFilter) {
            filteredIcons = filteredIcons.filter(icon => 
                icon.category === categoryFilter
            );
        }

        // Apply variant filter
        if (variantFilter) {
            filteredIcons = this.applyVariantFilter(filteredIcons, variantFilter);
        }

        return filteredIcons;
    }

    /**
     * Get search statistics
     */
    getSearchStats(totalIcons, filteredIcons, searchTerm, categoryFilter, variantFilter) {
        const hasFilters = this.hasActiveFilters(searchTerm, categoryFilter, variantFilter);
        
        return {
            total: totalIcons,
            filtered: filteredIcons,
            hasFilters,
            searchTerm,
            categoryFilter,
            variantFilter,
            matchPercentage: totalIcons > 0 ? Math.round((filteredIcons / totalIcons) * 100) : 0
        };
    }
}