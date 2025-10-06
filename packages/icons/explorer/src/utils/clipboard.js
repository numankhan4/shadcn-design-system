/**
 * Clipboard Utility - Handle clipboard operations
 */
export class Clipboard {
    /**
     * Copy text to clipboard with fallback
     */
    static async copyText(text) {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                return true;
            } else {
                // Fallback for older browsers
                return this.fallbackCopyText(text);
            }
        } catch (error) {
            console.error('Failed to copy to clipboard:', error);
            return this.fallbackCopyText(text);
        }
    }

    /**
     * Fallback clipboard copy for older browsers
     */
    static fallbackCopyText(text) {
        try {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            
            const result = document.execCommand('copy');
            document.body.removeChild(textArea);
            
            return result;
        } catch (error) {
            console.error('Fallback copy failed:', error);
            return false;
        }
    }

    /**
     * Copy SVG content with proper formatting
     */
    static async copySvg(svgContent) {
        if (!svgContent) {
            throw new Error('No SVG content provided');
        }

        // Clean up the SVG content
        const cleanSvg = svgContent.trim();
        return await this.copyText(cleanSvg);
    }

    /**
     * Copy icon name
     */
    static async copyIconName(iconName) {
        if (!iconName) {
            throw new Error('No icon name provided');
        }
        
        return await this.copyText(iconName);
    }

    /**
     * Copy import code
     */
    static async copyImportCode(iconName, framework = 'react') {
        if (!iconName) {
            throw new Error('No icon name provided');
        }

        const pascalName = this.toPascalCase(iconName);
        
        const imports = {
            react: `import { ${pascalName} } from '@c4/icons/react';`,
            vue: `import ${pascalName} from '@c4/icons/vue/${iconName}.vue';`,
            svelte: `import ${pascalName} from '@c4/icons/svelte/${pascalName}.svelte';`
        };

        const importCode = imports[framework] || imports.react;
        return await this.copyText(importCode);
    }

    /**
     * Convert string to PascalCase
     */
    static toPascalCase(str) {
        return str
            .replace(/[-_]/g, ' ')
            .replace(/\w\S*/g, (txt) => 
                txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
            )
            .replace(/\s+/g, '');
    }

    /**
     * Check if clipboard API is available
     */
    static isAvailable() {
        return !!(navigator.clipboard || document.queryCommandSupported?.('copy'));
    }
}