/**
 * IconDrawer Component - Handles the icon detail drawer
 */
import { CodeGeneratorService } from '../services/CodeGeneratorService.js';
import { Clipboard } from '../utils/clipboard.js';
import { Toast } from '../utils/toast.js';

export class IconDrawer {
    constructor(options = {}) {
        this.currentIcon = null;
        this.currentVariant = 'linear';
        this.codeGenerator = new CodeGeneratorService();
        
        this.onClose = options.onClose || (() => {});
        
        this.initializeElements();
        this.initializeEventListeners();
    }

    /**
     * Initialize DOM elements
     */
    initializeElements() {
        this.drawerOverlay = document.getElementById('drawerOverlay');
        this.drawer = document.getElementById('drawer');
        this.drawerClose = document.getElementById('drawerClose');
        this.drawerIconName = document.getElementById('drawerIconName');
        this.drawerIconCategory = document.getElementById('drawerIconCategory');
        this.drawerIconSvg = document.getElementById('drawerIconSvg');
        this.variantTabs = document.getElementById('variantTabs');
        this.variantPreview = document.getElementById('variantPreview');
        this.reactCode = document.getElementById('reactCode');
    }

    /**
     * Initialize event listeners
     */
    initializeEventListeners() {
        // Close drawer
        this.drawerClose?.addEventListener('click', () => this.close());
        this.drawerOverlay?.addEventListener('click', (e) => {
            if (e.target === this.drawerOverlay) this.close();
        });

        // Action buttons
        document.getElementById('downloadSvg')?.addEventListener('click', () => this.downloadSvg());
        document.getElementById('copyName')?.addEventListener('click', () => this.copyName());
        document.getElementById('copySvg')?.addEventListener('click', () => this.copySvgCode());
        document.getElementById('copyImport')?.addEventListener('click', () => this.copyImportCode());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen()) {
                this.close();
            }
        });
    }

    /**
     * Open drawer with icon data
     */
    open(iconData) {
        this.currentIcon = iconData;
        this.currentVariant = 'linear'; // Reset to linear variant
        
        this.updateDrawerContent();
        
        this.drawerOverlay?.classList.add('open');
        this.drawer?.classList.add('open');
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    /**
     * Close drawer
     */
    close() {
        this.drawerOverlay?.classList.remove('open');
        this.drawer?.classList.remove('open');
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        this.currentIcon = null;
        this.onClose();
    }

    /**
     * Check if drawer is open
     */
    isOpen() {
        return this.drawer?.classList.contains('open') || false;
    }

    /**
     * Update drawer content with current icon data
     */
    updateDrawerContent() {
        if (!this.currentIcon) return;

        // Update header
        if (this.drawerIconName) {
            this.drawerIconName.textContent = this.currentIcon.name;
        }
        
        if (this.drawerIconCategory) {
            this.drawerIconCategory.textContent = this.currentIcon.category || 'General';
        }
        
        // Update main icon display
        this.updateIconDisplay();
        
        // Update variant tabs
        this.updateVariantTabs();
        
        // Update variant preview
        this.updateVariantPreview();
        
        // Update code examples
        this.updateCodeExamples();
    }

    /**
     * Update the main icon display in header
     */
    updateIconDisplay() {
        if (!this.drawerIconSvg || !this.currentIcon) return;

        const svgContent = this.codeGenerator.getSvgContent(this.currentIcon, this.currentVariant);
        
        if (svgContent) {
            // Scale up the SVG for header display
            const scaledSvg = svgContent.replace(/width="[^"]*"/g, 'width="64"')
                                      .replace(/height="[^"]*"/g, 'height="64"');
            this.drawerIconSvg.innerHTML = scaledSvg;
        } else {
            this.drawerIconSvg.innerHTML = this.getPlaceholderSvg(64);
        }
    }

    /**
     * Update variant tabs
     */
    updateVariantTabs() {
        if (!this.variantTabs || !this.currentIcon) return;

        const availableVariants = this.codeGenerator.getAvailableVariants(this.currentIcon);
        
        this.variantTabs.innerHTML = '';
        
        availableVariants.forEach(variant => {
            const tab = document.createElement('button');
            tab.className = `variant-tab ${variant === this.currentVariant ? 'active' : ''}`;
            tab.textContent = variant.charAt(0).toUpperCase() + variant.slice(1);
            tab.addEventListener('click', () => this.switchVariant(variant));
            
            this.variantTabs.appendChild(tab);
        });
    }

    /**
     * Update variant preview
     */
    updateVariantPreview() {
        if (!this.variantPreview || !this.currentIcon) return;

        const svgContent = this.codeGenerator.getSvgContent(this.currentIcon, this.currentVariant);
        
        if (svgContent) {
            // Scale up the SVG for preview
            const scaledSvg = svgContent.replace(/width="[^"]*"/g, 'width="80"')
                                      .replace(/height="[^"]*"/g, 'height="80"');
            this.variantPreview.innerHTML = scaledSvg;
        } else {
            this.variantPreview.innerHTML = this.getPlaceholderSvg(80);
        }
    }

    /**
     * Update code examples
     */
    updateCodeExamples() {
        if (!this.reactCode || !this.currentIcon) return;

        const reactCodeContent = this.codeGenerator.generateReactCode(this.currentIcon, this.currentVariant);
        this.reactCode.textContent = reactCodeContent;
    }

    /**
     * Switch to different variant
     */
    switchVariant(variant) {
        this.currentVariant = variant;
        
        // Update active tab
        this.variantTabs?.querySelectorAll('.variant-tab').forEach(tab => {
            tab.classList.toggle('active', tab.textContent.toLowerCase() === variant);
        });
        
        // Update displays
        this.updateIconDisplay();
        this.updateVariantPreview();
        this.updateCodeExamples();
    }

    /**
     * Download SVG file
     */
    async downloadSvg() {
        if (!this.currentIcon) return;

        try {
            const blob = this.codeGenerator.createSvgBlob(this.currentIcon, this.currentVariant);
            if (!blob) {
                Toast.error('SVG content not available for this variant');
                return;
            }

            const url = URL.createObjectURL(blob);
            const filename = this.codeGenerator.generateSvgFilename(this.currentIcon, this.currentVariant);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            
            URL.revokeObjectURL(url);
            
            Toast.success('SVG downloaded successfully!');
        } catch (error) {
            console.error('Download failed:', error);
            Toast.error('Failed to download SVG');
        }
    }

    /**
     * Copy icon name to clipboard
     */
    async copyName() {
        if (!this.currentIcon) return;

        try {
            const success = await Clipboard.copyIconName(this.currentIcon.name);
            if (success) {
                Toast.success('Icon name copied to clipboard!');
            } else {
                Toast.error('Failed to copy icon name');
            }
        } catch (error) {
            console.error('Copy name failed:', error);
            Toast.error('Failed to copy icon name');
        }
    }

    /**
     * Copy SVG code to clipboard
     */
    async copySvgCode() {
        if (!this.currentIcon) return;

        try {
            const svgContent = this.codeGenerator.getSvgContent(this.currentIcon, this.currentVariant);
            if (!svgContent) {
                Toast.error('SVG content not available for this variant');
                return;
            }

            const success = await Clipboard.copySvg(svgContent);
            if (success) {
                Toast.success('SVG code copied to clipboard!');
            } else {
                Toast.error('Failed to copy SVG code');
            }
        } catch (error) {
            console.error('Copy SVG failed:', error);
            Toast.error('Failed to copy SVG code');
        }
    }

    /**
     * Copy import code to clipboard
     */
    async copyImportCode() {
        if (!this.currentIcon) return;

        try {
            const importCode = this.codeGenerator.generateReactImport(this.currentIcon);
            const success = await Clipboard.copyText(importCode);
            
            if (success) {
                Toast.success('Import code copied to clipboard!');
            } else {
                Toast.error('Failed to copy import code');
            }
        } catch (error) {
            console.error('Copy import failed:', error);
            Toast.error('Failed to copy import code');
        }
    }

    /**
     * Get placeholder SVG
     */
    getPlaceholderSvg(size = 80) {
        return `
            <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
                <polyline points="21,15 16,10 5,21" stroke="currentColor" stroke-width="2"/>
            </svg>
        `;
    }

    /**
     * Get current icon data
     */
    getCurrentIcon() {
        return this.currentIcon;
    }

    /**
     * Get current variant
     */
    getCurrentVariant() {
        return this.currentVariant;
    }
}