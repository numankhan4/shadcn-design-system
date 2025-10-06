/**
 * Search Functions Module
 * Handles flexible icon searching and filtering
 */

class IconSearchEngine {
  constructor() {
    this.searchCache = new Map();
    this.searchDebounceTimer = null;
    this.lastSearchTerm = '';
  }
  
  /**
   * Normalize text for flexible searching
   */
  normalizeSearchText(text) {
    if (!text) return '';
    return text
      .toLowerCase()
      .replace(/[-_\s]+/g, '') // Remove spaces, hyphens, and underscores
      .replace(/([a-z])([A-Z])/g, '$1$2'); // Handle camelCase -> keep as is after lowercase
  }
  
  /**
   * Create multiple search variations for an icon name
   */
  createSearchVariations(iconName) {
    const variations = new Set();
    
    // Original name as-is
    variations.add(iconName.toLowerCase());
    
    // Normalized version (no separators)
    variations.add(this.normalizeSearchText(iconName));
    
    // With spaces
    const withSpaces = iconName.replace(/[-_]/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
    variations.add(withSpaces.toLowerCase());
    
    // With hyphens
    const withHyphens = iconName.replace(/[_\s]/g, '-').replace(/([a-z])([A-Z])/g, '$1-$2');
    variations.add(withHyphens.toLowerCase());
    
    // With underscores
    const withUnderscores = iconName.replace(/[-\s]/g, '_').replace(/([a-z])([A-Z])/g, '$1_$2');
    variations.add(withUnderscores.toLowerCase());
    
    // PascalCase
    const pascalCase = iconName
      .split(/[-_\s]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join('');
    variations.add(pascalCase.toLowerCase());
    
    // camelCase
    const camelCase = iconName
      .split(/[-_\s]+/)
      .map((word, index) => 
        index === 0 
          ? word.toLowerCase() 
          : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      )
      .join('');
    variations.add(camelCase.toLowerCase());
    
    return Array.from(variations);
  }
  
  /**
   * Enhanced search matching function with fuzzy search support
   */
  matchesFlexibleSearch(icon, searchTerm) {
    if (!searchTerm) return true;
    
    const normalizedSearch = this.normalizeSearchText(searchTerm);
    
    // Exact match gets highest priority
    if (icon.name.toLowerCase() === searchTerm.toLowerCase()) {
      return { match: true, priority: 1, type: 'exact' };
    }
    
    // Check icon name variations
    const nameVariations = this.createSearchVariations(icon.name);
    const nameMatches = nameVariations.some(variation => 
      variation.includes(normalizedSearch) || 
      this.normalizeSearchText(variation).includes(normalizedSearch)
    );
    
    if (nameMatches) {
      // Check if it's a starts-with match (higher priority)
      const startsWithMatch = nameVariations.some(variation => 
        variation.startsWith(normalizedSearch) || 
        this.normalizeSearchText(variation).startsWith(normalizedSearch)
      );
      
      return { 
        match: true, 
        priority: startsWithMatch ? 2 : 3, 
        type: startsWithMatch ? 'startsWith' : 'contains' 
      };
    }
    
    // Check original name if different
    if (icon.originalName && icon.originalName !== icon.name) {
      const originalVariations = this.createSearchVariations(icon.originalName);
      const originalMatches = originalVariations.some(variation => 
        variation.includes(normalizedSearch) || 
        this.normalizeSearchText(variation).includes(normalizedSearch)
      );
      if (originalMatches) {
        return { match: true, priority: 4, type: 'originalName' };
      }
    }
    
    // Check tags
    if (icon.tags && Array.isArray(icon.tags)) {
      const tagMatches = icon.tags.some(tag => {
        const tagVariations = this.createSearchVariations(tag);
        return tagVariations.some(variation => 
          variation.includes(normalizedSearch) || 
          this.normalizeSearchText(variation).includes(normalizedSearch)
        );
      });
      if (tagMatches) {
        return { match: true, priority: 5, type: 'tag' };
      }
    }
    
    // Check category
    if (icon.category && icon.category.toLowerCase().includes(normalizedSearch)) {
      return { match: true, priority: 6, type: 'category' };
    }
    
    // Fuzzy search (typo tolerance)
    if (this.fuzzyMatch(icon.name, searchTerm)) {
      return { match: true, priority: 7, type: 'fuzzy' };
    }
    
    return { match: false, priority: 0, type: 'none' };
  }
  
  /**
   * Simple fuzzy matching for typo tolerance
   */
  fuzzyMatch(target, query, maxDistance = 2) {
    if (query.length < 3) return false; // Skip fuzzy for very short queries
    
    const targetLower = target.toLowerCase();
    const queryLower = query.toLowerCase();
    
    return this.levenshteinDistance(targetLower, queryLower) <= maxDistance;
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
   * Search icons with advanced filtering and sorting
   */
  searchIcons(icons, searchTerm, categoryFilter = '', sortBy = 'relevance') {
    const cacheKey = `${searchTerm}-${categoryFilter}-${sortBy}`;
    
    // Check cache first
    if (this.searchCache.has(cacheKey)) {
      return this.searchCache.get(cacheKey);
    }
    
    let filteredIcons = icons.filter(icon => {
      // Enhanced flexible search matching
      const searchResult = this.matchesFlexibleSearch(icon, searchTerm);
      const matchesSearch = searchResult.match;
      
      // Category matches
      const matchesCategory = !categoryFilter || icon.category === categoryFilter;
      
      // Store match info for sorting
      if (matchesSearch) {
        icon._searchPriority = searchResult.priority;
        icon._matchType = searchResult.type;
      }
      
      return matchesSearch && matchesCategory;
    });
    
    // Sort results
    filteredIcons = this.sortSearchResults(filteredIcons, sortBy);
    
    // Cache results
    this.searchCache.set(cacheKey, filteredIcons);
    
    // Clean cache if it gets too large
    if (this.searchCache.size > 100) {
      const firstKey = this.searchCache.keys().next().value;
      this.searchCache.delete(firstKey);
    }
    
    return filteredIcons;
  }
  
  /**
   * Sort search results based on relevance and other criteria
   */
  sortSearchResults(icons, sortBy) {
    switch (sortBy) {
      case 'relevance':
        return icons.sort((a, b) => {
          // First by search priority (lower number = higher priority)
          if (a._searchPriority !== b._searchPriority) {
            return a._searchPriority - b._searchPriority;
          }
          // Then alphabetically
          return a.name.localeCompare(b.name);
        });
        
      case 'alphabetical':
        return icons.sort((a, b) => a.name.localeCompare(b.name));
        
      case 'category':
        return icons.sort((a, b) => {
          const categoryCompare = (a.category || '').localeCompare(b.category || '');
          if (categoryCompare !== 0) return categoryCompare;
          return a.name.localeCompare(b.name);
        });
        
      case 'popularity':
        // This would require usage statistics - for now fall back to alphabetical
        return this.sortSearchResults(icons, 'alphabetical');
        
      default:
        return icons;
    }
  }
  
  /**
   * Debounced search function
   */
  debouncedSearch(searchFunction, delay = 300) {
    return (...args) => {
      clearTimeout(this.searchDebounceTimer);
      this.searchDebounceTimer = setTimeout(() => {
        searchFunction(...args);
      }, delay);
    };
  }
  
  /**
   * Get search suggestions based on current input
   */
  getSearchSuggestions(icons, partialTerm, limit = 5) {
    if (partialTerm.length < 2) return [];
    
    const suggestions = new Set();
    const normalizedTerm = this.normalizeSearchText(partialTerm);
    
    icons.forEach(icon => {
      // Check icon name
      const nameVariations = this.createSearchVariations(icon.name);
      nameVariations.forEach(variation => {
        if (variation.startsWith(normalizedTerm)) {
          suggestions.add(icon.name);
        }
      });
      
      // Check tags
      if (icon.tags) {
        icon.tags.forEach(tag => {
          const tagVariations = this.createSearchVariations(tag);
          tagVariations.forEach(variation => {
            if (variation.startsWith(normalizedTerm)) {
              suggestions.add(tag);
            }
          });
        });
      }
    });
    
    return Array.from(suggestions).slice(0, limit);
  }
  
  /**
   * Clear search cache
   */
  clearCache() {
    this.searchCache.clear();
  }
  
  /**
   * Get search statistics
   */
  getSearchStats() {
    return {
      cacheSize: this.searchCache.size,
      lastSearchTerm: this.lastSearchTerm
    };
  }
  
  /**
   * Advanced filter combinations
   */
  createAdvancedFilter(options = {}) {
    const {
      searchTerms = [],
      categories = [],
      tags = [],
      variants = [],
      excludeCategories = [],
      excludeTags = [],
      mustHaveAllVariants = false
    } = options;
    
    return (icon) => {
      // Search terms (OR logic)
      if (searchTerms.length > 0) {
        const matchesAnyTerm = searchTerms.some(term => 
          this.matchesFlexibleSearch(icon, term).match
        );
        if (!matchesAnyTerm) return false;
      }
      
      // Categories (OR logic)
      if (categories.length > 0) {
        if (!categories.includes(icon.category)) return false;
      }
      
      // Tags (OR logic)
      if (tags.length > 0) {
        if (!icon.tags || !tags.some(tag => icon.tags.includes(tag))) {
          return false;
        }
      }
      
      // Variants
      if (variants.length > 0) {
        if (mustHaveAllVariants) {
          // Must have ALL specified variants
          if (!variants.every(variant => icon.variants && icon.variants.includes(variant))) {
            return false;
          }
        } else {
          // Must have at least ONE specified variant
          if (!variants.some(variant => icon.variants && icon.variants.includes(variant))) {
            return false;
          }
        }
      }
      
      // Exclusions
      if (excludeCategories.includes(icon.category)) return false;
      if (excludeTags.length > 0 && icon.tags) {
        if (excludeTags.some(tag => icon.tags.includes(tag))) return false;
      }
      
      return true;
    };
  }
}

// Export for use in main application
window.IconSearchEngine = IconSearchEngine;