/**
 * Icon Loader Module
 * Handles loading and caching of icon data and SVG content
 */

class IconLoader {
  constructor() {
    this.iconCache = new Map();
    this.svgCache = new Map();
    this.metadataCache = null;
    this.loadingPromises = new Map();
    this.batchSize = 10;
    this.maxRetries = 3;
  }
  
  /**
   * Load icon metadata once and cache it
   */
  async loadIconsMetadata() {
    if (this.metadataCache) {
      return this.metadataCache;
    }
    
    try {
      console.log('Loading icon metadata...');
      const response = await fetch('src/icons/metadata.json');
      
      if (!response.ok) {
        throw new Error(`Failed to load metadata: ${response.status}`);
      }
      
      const icons = await response.json();
      this.metadataCache = icons;
      
      console.log(`Loaded metadata for ${icons.length} icons`);
      return icons;
      
    } catch (error) {
      console.error('Could not load icon metadata:', error);
      
      // Fallback to sample data for development
      const fallbackIcons = this.getFallbackIcons();
      this.metadataCache = fallbackIcons;
      
      console.warn('Using fallback icon data');
      return fallbackIcons;
    }
  }
  
  /**
   * Get fallback icon data for development/error cases
   */
  getFallbackIcons() {
    return [
      { 
        name: 'home', 
        category: 'system', 
        tags: ['house', 'dashboard', 'main'], 
        variants: ['linear', 'outline', 'bulk', 'bold'] 
      },
      { 
        name: 'user', 
        category: 'social', 
        tags: ['person', 'profile', 'account'], 
        variants: ['linear', 'outline', 'bulk', 'bold'] 
      },
      { 
        name: 'searchnormal', 
        category: 'search', 
        tags: ['find', 'magnify', 'look'], 
        variants: ['linear', 'outline', 'bulk', 'bold'] 
      },
      { 
        name: 'setting', 
        category: 'settings', 
        tags: ['config', 'preferences', 'options'], 
        variants: ['linear', 'outline', 'bulk', 'bold'] 
      },
      { 
        name: 'heart', 
        category: 'social', 
        tags: ['love', 'like', 'favorite'], 
        variants: ['linear', 'outline', 'bulk', 'bold'] 
      }
    ];
  }
  
  /**
   * Get SVG content for an icon with caching and error handling
   */
  async getIconSVG(iconName, variant = 'linear') {
    const cacheKey = `${iconName}-${variant}`;
    
    // Check cache first
    if (this.svgCache.has(cacheKey)) {
      return this.svgCache.get(cacheKey);
    }
    
    // Check if already loading
    if (this.loadingPromises.has(cacheKey)) {
      return this.loadingPromises.get(cacheKey);
    }
    
    // Create loading promise
    const loadPromise = this.loadIconSVGWithRetry(iconName, variant);
    this.loadingPromises.set(cacheKey, loadPromise);
    
    try {
      const svgContent = await loadPromise;
      this.svgCache.set(cacheKey, svgContent);
      return svgContent;
    } finally {
      this.loadingPromises.delete(cacheKey);
    }
  }
  
  /**
   * Load SVG with retry logic
   */
  async loadIconSVGWithRetry(iconName, variant, retryCount = 0) {
    try {
      const response = await fetch(`src/icons/${iconName}.json`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const iconData = await response.json();
      
      if (iconData.svgContent && iconData.svgContent[variant]) {
        return this.processSVGContent(iconData.svgContent[variant], variant);
      } else {
        throw new Error(`Variant '${variant}' not found for icon '${iconName}'`);
      }
      
    } catch (error) {
      if (retryCount < this.maxRetries) {
        console.warn(`Retrying icon load (${retryCount + 1}/${this.maxRetries}):`, iconName);
        await this.delay(1000 * (retryCount + 1)); // Exponential backoff
        return this.loadIconSVGWithRetry(iconName, variant, retryCount + 1);
      }
      
      console.error(`Failed to load icon after ${this.maxRetries} retries:`, iconName, error);
      return this.getFallbackSVG(iconName, variant);
    }
  }
  
  /**
   * Process and clean SVG content
   */
  processSVGContent(svgContent, variant) {
    if (!svgContent) {
      throw new Error('Empty SVG content');
    }
    
    // Fix common malformed SVG attributes
    let processedSvg = svgContent
      .replace(/stroke-stroke-/g, 'stroke-')          // Fix double stroke prefix
      .replace(/stroke-d=/g, 'd=')                    // Fix stroke-d attribute (should be just 'd')
      .replace(/stroke-miterlimit=/g, 'stroke-miterlimit=') // Keep miterlimit as is
      .replace(/fill-rule=/g, 'fill-rule=')           // Keep fill-rule as is
      .replace(/clip-rule=/g, 'clip-rule=')           // Keep clip-rule as is
      .replace(/stroke-width=""/g, 'stroke-width="2"') // Fix empty stroke-width
      .replace(/stroke=""/g, 'stroke="currentColor"')  // Fix empty stroke
      .replace(/fill=""/g, 'fill="currentColor"');     // Fix empty fill
    
    // Determine SVG attributes based on variant and content
    const svgAttributes = this.getSVGAttributes(processedSvg, variant);
    const finalSvg = `<svg ${svgAttributes}>${processedSvg}</svg>`;
    
    // Validate the SVG
    if (!this.isValidSVG(finalSvg)) {
      console.warn(`Invalid SVG generated for variant ${variant}`);
      return this.getFallbackSVG('unknown', variant);
    }
    
    return finalSvg;
  }
  
  /**
   * Get appropriate SVG attributes based on content and variant
   */
  getSVGAttributes(svgContent, variant) {
    const hasStroke = svgContent.includes('stroke="currentColor"') || 
                     svgContent.includes('stroke=\'currentColor\'');
    const hasFill = svgContent.includes('fill="currentColor"') || 
                   svgContent.includes('fill=\'currentColor\'');
    
    // Base attributes
    const baseAttrs = 'xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"';
    
    if (variant === 'linear' || (hasStroke && !hasFill)) {
      // Linear variant or stroke-based icons
      return `${baseAttrs} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`;
    } else if (variant === 'outline' && hasFill) {
      // Outline variant with fill
      return `${baseAttrs} fill="currentColor"`;
    } else {
      // Bulk, bold, or mixed variants
      return `${baseAttrs} fill="currentColor"`;
    }
  }
  
  /**
   * Validate SVG content
   */
  isValidSVG(svgContent) {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgContent, 'image/svg+xml');
      const parserError = doc.querySelector('parsererror');
      return !parserError;
    } catch (error) {
      return false;
    }
  }
  
  /**
   * Generate fallback SVG for missing/broken icons
   */
  getFallbackSVG(iconName, variant) {
    const baseAttrs = 'xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"';
    
    if (variant === 'linear') {
      return `<svg ${baseAttrs} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M9 9h6v6H9z"/>
        <text x="12" y="20" text-anchor="middle" font-size="3" fill="currentColor">?</text>
      </svg>`;
    } else {
      return `<svg ${baseAttrs} fill="currentColor">
        <rect x="3" y="3" width="18" height="18" rx="2" opacity="0.3"/>
        <rect x="9" y="9" width="6" height="6"/>
        <text x="12" y="20" text-anchor="middle" font-size="3" fill="currentColor">?</text>
      </svg>`;
    }
  }
  
  /**
   * Preload icons in batches for better performance
   */
  async preloadIcons(iconNames, variant = 'linear') {
    const batches = this.createBatches(iconNames, this.batchSize);
    
    for (const batch of batches) {
      const promises = batch.map(iconName => 
        this.getIconSVG(iconName, variant).catch(error => {
          console.warn(`Failed to preload ${iconName}:`, error);
          return null;
        })
      );
      
      await Promise.all(promises);
      
      // Small delay between batches to prevent overwhelming the server
      await this.delay(100);
    }
  }
  
  /**
   * Create batches from array
   */
  createBatches(array, batchSize) {
    const batches = [];
    for (let i = 0; i < array.length; i += batchSize) {
      batches.push(array.slice(i, i + batchSize));
    }
    return batches;
  }
  
  /**
   * Utility delay function
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  /**
   * Clear caches to free memory
   */
  clearCache() {
    this.svgCache.clear();
    this.iconCache.clear();
    this.metadataCache = null;
    this.loadingPromises.clear();
  }
  
  /**
   * Get cache statistics
   */
  getCacheStats() {
    return {
      svgCacheSize: this.svgCache.size,
      iconCacheSize: this.iconCache.size,
      hasMetadata: !!this.metadataCache,
      activeLoads: this.loadingPromises.size
    };
  }
  
  /**
   * Get all cached icons
   */
  getCachedIcons() {
    return Array.from(this.svgCache.keys()).map(key => {
      const [name, variant] = key.split('-');
      return { name, variant, cached: true };
    });
  }
  
  /**
   * Warm up cache with most common icons
   */
  async warmupCache(commonIcons = ['home', 'user', 'searchnormal', 'setting', 'heart']) {
    const variants = ['linear', 'outline', 'bulk', 'bold'];
    
    for (const variant of variants) {
      await this.preloadIcons(commonIcons, variant);
    }
    
    console.log('Cache warmed up with common icons');
  }
  
  /**
   * Get icon with all variants
   */
  async getIconAllVariants(iconName) {
    const variants = ['linear', 'outline', 'bulk', 'bold'];
    const results = {};
    
    const promises = variants.map(async variant => {
      try {
        const svg = await this.getIconSVG(iconName, variant);
        results[variant] = svg;
      } catch (error) {
        console.warn(`Failed to load ${iconName} variant ${variant}:`, error);
        results[variant] = null;
      }
    });
    
    await Promise.all(promises);
    return results;
  }
  
  /**
   * Search icons in cache
   */
  searchCachedIcons(searchTerm) {
    const results = [];
    
    for (const [key, svgContent] of this.svgCache) {
      const [name, variant] = key.split('-');
      if (name.toLowerCase().includes(searchTerm.toLowerCase())) {
        results.push({
          name,
          variant,
          svgContent,
          cached: true
        });
      }
    }
    
    return results;
  }
}

// Export for use in main application
window.IconLoader = IconLoader;