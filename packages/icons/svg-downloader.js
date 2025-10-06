/**
 * SVG Download Utilities
 * Handles SVG file downloads and batch operations
 */

class SVGDownloader {
  constructor() {
    this.selectedIcons = new Set();
  }
  
  /**
   * Download a single SVG file
   */
  async downloadSingleSVG(iconName, variant = 'linear', size = null) {
    try {
      const svgContent = await getIconSVG(iconName, variant);
      
      // Optionally modify size in SVG
      let processedSVG = svgContent;
      if (size && size !== 24) {
        processedSVG = svgContent.replace(/width="24"/g, `width="${size}"`);
        processedSVG = processedSVG.replace(/height="24"/g, `height="${size}"`);
      }
      
      // Create blob and download
      const blob = new Blob([processedSVG], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `${iconName}-${variant}${size ? `-${size}px` : ''}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      return true;
    } catch (error) {
      console.error(`Failed to download SVG for ${iconName}:`, error);
      return false;
    }
  }
  
  /**
   * Download multiple SVGs as a ZIP file
   */
  async downloadMultipleSVGs(iconList, format = 'zip') {
    if (!iconList || iconList.length === 0) {
      throw new Error('No icons selected for download');
    }
    
    try {
      const zip = new JSZip();
      let successCount = 0;
      let failCount = 0;
      
      // Show progress indicator
      this.showProgressIndicator(`Preparing ${iconList.length} icons...`);
      
      for (const iconInfo of iconList) {
        try {
          const { iconName, variant = 'linear', size = 24 } = iconInfo;
          const svgContent = await getIconSVG(iconName, variant);
          
          // Process SVG content
          let processedSVG = svgContent;
          if (size !== 24) {
            processedSVG = svgContent.replace(/width="24"/g, `width="${size}"`);
            processedSVG = processedSVG.replace(/height="24"/g, `height="${size}"`);
          }
          
          // Add to ZIP with organized folder structure
          const folderName = variant;
          const fileName = `${iconName}${size !== 24 ? `-${size}px` : ''}.svg`;
          zip.folder(folderName).file(fileName, processedSVG);
          
          successCount++;
        } catch (error) {
          console.error(`Failed to process ${iconInfo.iconName}:`, error);
          failCount++;
        }
        
        // Update progress
        this.updateProgressIndicator(`Processing... ${successCount + failCount}/${iconList.length}`);
      }
      
      if (successCount === 0) {
        throw new Error('Failed to process any icons');
      }
      
      // Generate ZIP file
      this.updateProgressIndicator('Generating ZIP file...');
      const content = await zip.generateAsync({
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 }
      });
      
      // Download ZIP file
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = `c4-icons-${new Date().toISOString().split('T')[0]}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      this.hideProgressIndicator();
      
      // Show completion message
      const message = failCount > 0 
        ? `Downloaded ${successCount} icons (${failCount} failed)`
        : `Downloaded ${successCount} icons successfully`;
      
      this.showSuccessMessage(message);
      
      return { success: successCount, failed: failCount };
      
    } catch (error) {
      this.hideProgressIndicator();
      console.error('Batch download failed:', error);
      throw error;
    }
  }
  
  /**
   * Download selected icons from the UI
   */
  async downloadSelectedIcons() {
    const selectedIconIds = Array.from(this.selectedIcons);
    
    if (selectedIconIds.length === 0) {
      alert('No icons selected. Please select icons first.');
      return;
    }
    
    if (selectedIconIds.length === 1) {
      // Single icon - direct download
      const [iconName, variant] = selectedIconIds[0].split('-');
      return await this.downloadSingleSVG(iconName, variant);
    }
    
    // Multiple icons - ZIP download
    const iconList = selectedIconIds.map(id => {
      const [iconName, variant] = id.split('-');
      return { iconName, variant };
    });
    
    try {
      await this.downloadMultipleSVGs(iconList);
      return true;
    } catch (error) {
      alert(`Download failed: ${error.message}`);
      return false;
    }
  }
  
  /**
   * Update selected icons set
   */
  updateSelectedIcons(selectedSet) {
    this.selectedIcons = new Set(selectedSet);
  }
  
  /**
   * Show progress indicator
   */
  showProgressIndicator(message) {
    let indicator = document.getElementById('downloadProgress');
    
    if (!indicator) {
      indicator = document.createElement('div');
      indicator.id = 'downloadProgress';
      indicator.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
      document.body.appendChild(indicator);
    }
    
    indicator.innerHTML = `
      <div class="flex items-center space-x-3">
        <div class="loading-spinner"></div>
        <span>${message}</span>
      </div>
    `;
    
    indicator.style.display = 'block';
  }
  
  /**
   * Update progress indicator message
   */
  updateProgressIndicator(message) {
    const indicator = document.getElementById('downloadProgress');
    if (indicator) {
      const span = indicator.querySelector('span');
      if (span) {
        span.textContent = message;
      }
    }
  }
  
  /**
   * Hide progress indicator
   */
  hideProgressIndicator() {
    const indicator = document.getElementById('downloadProgress');
    if (indicator) {
      indicator.style.display = 'none';
    }
  }
  
  /**
   * Show success message
   */
  showSuccessMessage(message) {
    if (typeof showCopyFeedback === 'function') {
      showCopyFeedback(message);
    } else {
      // Create temporary success notification
      const notification = document.createElement('div');
      notification.className = 'fixed bottom-4 right-4 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg z-50';
      notification.textContent = message;
      
      document.body.appendChild(notification);
      
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 3000);
    }
  }
  
  /**
   * Export icons as different formats
   */
  async exportIcons(iconList, format = 'svg', options = {}) {
    const supportedFormats = ['svg', 'png', 'pdf', 'sprite'];
    
    if (!supportedFormats.includes(format)) {
      throw new Error(`Unsupported format: ${format}`);
    }
    
    switch (format) {
      case 'svg':
        return await this.downloadMultipleSVGs(iconList, 'zip');
        
      case 'sprite':
        return await this.createSVGSprite(iconList);
        
      case 'png':
        return await this.convertToPNG(iconList, options);
        
      case 'pdf':
        return await this.createPDF(iconList, options);
        
      default:
        throw new Error(`Format ${format} not implemented yet`);
    }
  }
  
  /**
   * Create SVG sprite from selected icons
   */
  async createSVGSprite(iconList) {
    try {
      let spriteContent = `<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">\n  <defs>\n`;
      
      for (const iconInfo of iconList) {
        const { iconName, variant = 'linear' } = iconInfo;
        const svgContent = await getIconSVG(iconName, variant);
        
        // Extract the path content from SVG
        const pathMatch = svgContent.match(/<svg[^>]*>(.*?)<\/svg>/s);
        if (pathMatch) {
          const symbolId = `${iconName}-${variant}`;
          spriteContent += `    <symbol id="${symbolId}" viewBox="0 0 24 24">\n`;
          spriteContent += `      ${pathMatch[1].trim()}\n`;
          spriteContent += `    </symbol>\n`;
        }
      }
      
      spriteContent += `  </defs>\n</svg>`;
      
      // Download sprite
      const blob = new Blob([spriteContent], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `c4-icons-sprite-${new Date().toISOString().split('T')[0]}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      this.showSuccessMessage('SVG sprite downloaded!');
      return true;
      
    } catch (error) {
      console.error('Failed to create SVG sprite:', error);
      throw error;
    }
  }
  
  /**
   * Convert SVGs to PNG (requires additional library)
   */
  async convertToPNG(iconList, options = {}) {
    // This would require a library like fabric.js or canvas manipulation
    // For now, show a message about the feature
    alert('PNG export feature coming soon! Currently only SVG download is supported.');
    return false;
  }
  
  /**
   * Create PDF with icons (requires additional library)
   */
  async createPDF(iconList, options = {}) {
    // This would require a library like jsPDF
    alert('PDF export feature coming soon! Currently only SVG download is supported.');
    return false;
  }
}

// Check if JSZip is available, if not, provide fallback
if (typeof JSZip === 'undefined') {
  // Load JSZip dynamically
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';
  script.onload = () => {
    console.log('JSZip loaded successfully');
  };
  script.onerror = () => {
    console.warn('Failed to load JSZip. Batch download will not work.');
  };
  document.head.appendChild(script);
}

// Export for use in main application
window.SVGDownloader = SVGDownloader;