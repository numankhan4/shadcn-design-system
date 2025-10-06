/**
 * CodeGeneratorService - Handles code generation for different frameworks
 * Extracted from optimized-icon-explorer.html
 */
export class CodeGeneratorService {
    constructor() {
        this.frameworks = {
            react: 'React',
            vue: 'Vue',
            svelte: 'Svelte',
            html: 'HTML'
        };
    }

    /**
     * Generate React component code for an icon
     */
    generateReactCode(iconData, variant = 'linear') {
        const componentName = this.toPascalCase(iconData.name);
        const svgContent = this.getSvgContent(iconData, variant);
        
        if (!svgContent) {
            return `// SVG content not available for variant: ${variant}`;
        }

        // Extract SVG attributes and content
        const svgMatch = svgContent.match(/<svg[^>]*>(.*?)<\/svg>/s);
        const pathContent = svgMatch ? svgMatch[1] : '';
        
        return `import React from 'react';

interface ${componentName}Props {
  size?: number | string;
  color?: string;
  className?: string;
}

export const ${componentName}: React.FC<${componentName}Props> = ({
  size = 24,
  color = 'currentColor',
  className = ''
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={\`icon-${iconData.name} \${className}\`}
    >
      ${pathContent.trim()}
    </svg>
  );
};

export default ${componentName};`;
    }

    /**
     * Generate Vue component code for an icon
     */
    generateVueCode(iconData, variant = 'linear') {
        const componentName = this.toPascalCase(iconData.name);
        const svgContent = this.getSvgContent(iconData, variant);
        
        if (!svgContent) {
            return `<!-- SVG content not available for variant: ${variant} -->`;
        }

        const svgMatch = svgContent.match(/<svg[^>]*>(.*?)<\/svg>/s);
        const pathContent = svgMatch ? svgMatch[1] : '';

        return `<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    :class="\`icon-${iconData.name} \${className}\`"
  >
    ${pathContent.trim()}
  </svg>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: '${componentName}',
  props: {
    size: {
      type: [Number, String],
      default: 24
    },
    color: {
      type: String,
      default: 'currentColor'
    },
    className: {
      type: String,
      default: ''
    }
  }
});
</script>`;
    }

    /**
     * Generate Svelte component code for an icon
     */
    generateSvelteCode(iconData, variant = 'linear') {
        const svgContent = this.getSvgContent(iconData, variant);
        
        if (!svgContent) {
            return `<!-- SVG content not available for variant: ${variant} -->`;
        }

        const svgMatch = svgContent.match(/<svg[^>]*>(.*?)<\/svg>/s);
        const pathContent = svgMatch ? svgMatch[1] : '';

        return `<script>
  export let size = 24;
  export let color = 'currentColor';
  export let className = '';
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  class="icon-${iconData.name} {className}"
>
  ${pathContent.trim()}
</svg>

<style>
  svg {
    display: inline-block;
    vertical-align: middle;
  }
</style>`;
    }

    /**
     * Generate HTML code for an icon
     */
    generateHtmlCode(iconData, variant = 'linear') {
        const svgContent = this.getSvgContent(iconData, variant);
        
        if (!svgContent) {
            return `<!-- SVG content not available for variant: ${variant} -->`;
        }

        // Add CSS classes and attributes for better HTML usage
        const enhancedSvg = svgContent.replace(
            /<svg([^>]*)>/,
            `<svg$1 class="icon icon-${iconData.name}" aria-label="${iconData.name} icon">`
        );

        return enhancedSvg;
    }

    /**
     * Generate import statement for React
     */
    generateReactImport(iconData) {
        const componentName = this.toPascalCase(iconData.name);
        return `import { ${componentName} } from '@c4/icons/react';`;
    }

    /**
     * Generate usage example for React
     */
    generateReactUsage(iconData, variant = 'linear') {
        const componentName = this.toPascalCase(iconData.name);
        
        return `// Basic usage
<${componentName} />

// With custom props
<${componentName} 
  size={32}
  color="#3b82f6"
  className="my-icon"
/>

// With variant (if available)
<${componentName} variant="${variant}" />`;
    }

    /**
     * Generate CSS for icon styling
     */
    generateCss(iconData) {
        return `.icon-${iconData.name} {
  display: inline-block;
  width: 1em;
  height: 1em;
  stroke: currentColor;
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.icon-${iconData.name}:hover {
  color: #3b82f6;
  transition: color 0.2s ease;
}`;
    }

    /**
     * Get SVG content for specific variant
     */
    getSvgContent(iconData, variant = 'linear') {
        if (iconData.svgContent && iconData.svgContent[variant]) {
            return iconData.svgContent[variant];
        }
        
        // Fallback to other variants if requested variant not available
        const availableVariants = ['linear', 'bulk', 'bold'];
        for (const fallbackVariant of availableVariants) {
            if (iconData.svgContent && iconData.svgContent[fallbackVariant]) {
                return iconData.svgContent[fallbackVariant];
            }
        }
        
        return null;
    }

    /**
     * Convert string to PascalCase for component names
     */
    toPascalCase(str) {
        return str
            .replace(/[-_]/g, ' ')
            .replace(/\w\S*/g, (txt) => 
                txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
            )
            .replace(/\s+/g, '');
    }

    /**
     * Convert string to kebab-case for CSS classes
     */
    toKebabCase(str) {
        return str
            .replace(/([a-z])([A-Z])/g, '$1-$2')
            .replace(/[\s_]+/g, '-')
            .toLowerCase();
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
     * Generate download filename for SVG
     */
    generateSvgFilename(iconData, variant = 'linear') {
        return `${iconData.name}-${variant}.svg`;
    }

    /**
     * Create downloadable SVG blob
     */
    createSvgBlob(iconData, variant = 'linear') {
        const svgContent = this.getSvgContent(iconData, variant);
        if (!svgContent) return null;

        // Add XML declaration and clean up the SVG
        const cleanSvg = `<?xml version="1.0" encoding="UTF-8"?>
${svgContent}`;

        return new Blob([cleanSvg], { type: 'image/svg+xml' });
    }

    /**
     * Generate package.json dependencies for different frameworks
     */
    generateDependencies(framework) {
        const deps = {
            react: {
                dependencies: {
                    'react': '^18.0.0',
                    '@c4/icons': '^0.1.0'
                },
                devDependencies: {
                    '@types/react': '^18.0.0',
                    'typescript': '^5.0.0'
                }
            },
            vue: {
                dependencies: {
                    'vue': '^3.0.0',
                    '@c4/icons': '^0.1.0'
                },
                devDependencies: {
                    'typescript': '^5.0.0'
                }
            },
            svelte: {
                dependencies: {
                    'svelte': '^4.0.0',
                    '@c4/icons': '^0.1.0'
                },
                devDependencies: {
                    'typescript': '^5.0.0'
                }
            }
        };

        return deps[framework] || {};
    }
}