/**
 * React Framework Adapter for C4 Icons
 * Provides React components with full shadcn/ui compatibility
 */

import { forwardRef, createElement } from 'react';
import type { ReactIconProps, IconVariant, IconSize } from '../core/types';
import { DEFAULT_CONFIG, VARIANT_CONFIG, DESIGN_TOKENS } from '../core/config';
import { cn } from '../utils/cn';

// Utility to convert size to number
const getSizeValue = (size: IconSize | number | string): number => {
  if (typeof size === 'number') return size;
  if (typeof size === 'string') {
    // Handle shadcn/ui class names
    const shadcnSize = DESIGN_TOKENS.shadcn[size as keyof typeof DESIGN_TOKENS.shadcn];
    if (shadcnSize) return shadcnSize;
    
    // Handle token names
    const tokenSize = DESIGN_TOKENS.sizes[size as keyof typeof DESIGN_TOKENS.sizes];
    if (tokenSize) return tokenSize;
    
    // Handle string numbers
    const parsed = parseInt(size, 10);
    if (!isNaN(parsed)) return parsed;
  }
  
  return DEFAULT_CONFIG.defaultSize;
};

// Base Icon Component Factory
export function createIconComponent(
  iconName: string,
  svgContent: string | Record<string, string>,
  displayName?: string
) {
  const IconComponent = forwardRef<SVGSVGElement, ReactIconProps>((props, ref) => {
    const {
      size = DEFAULT_CONFIG.defaultSize,
      variant = DEFAULT_CONFIG.defaultVariant,
      color = 'currentColor',
      className,
      style,
      onClick,
      onMouseEnter,
      onMouseLeave,
      tabIndex,
      role,
      'aria-label': ariaLabel,
      'aria-hidden': ariaHidden,
      'data-testid': testId,
      ...restProps
    } = props;

    const sizeValue = getSizeValue(size);
    const variantConfig = VARIANT_CONFIG[variant];
    
    // Enhanced SVG attributes for design system integration
    const svgProps = {
      ref,
      width: sizeValue,
      height: sizeValue,
      viewBox: "0 0 24 24",
      xmlns: "http://www.w3.org/2000/svg",
      className: cn(
        'c4-icon', // Base class for styling
        `c4-icon--${variant}`, // Variant class
        `c4-icon--${iconName}`, // Icon-specific class
        className
      ),
      style: {
        color,
        ...style
      },
      // Variant-specific attributes
      ...variantConfig.svgAttributes,
      
      // Event handlers
      onClick,
      onMouseEnter, 
      onMouseLeave,
      
      // Accessibility
      tabIndex: onClick ? (tabIndex ?? 0) : tabIndex,
      role: onClick ? (role ?? 'button') : role,
      'aria-label': ariaLabel || `${iconName} icon`,
      'aria-hidden': ariaHidden,
      
      // Testing
      'data-testid': testId || `icon-${iconName}`,
      
      // Additional props
      ...restProps
    };

    // Create SVG element with inner content
    return createElement('svg', svgProps, 
      // Parse and inject SVG content
      ...parseSVGContent(svgContent, variant)
    );
  });

  IconComponent.displayName = displayName || `${iconName}Icon`;
  
  // Add static properties for introspection
  (IconComponent as any).iconName = iconName;
  (IconComponent as any).variants = DEFAULT_CONFIG.enabledVariants;
  
  return IconComponent;
}

// Parse SVG content and apply variant modifications
function parseSVGContent(svgContent: string | Record<string, string>, variant: IconVariant): React.ReactNode[] {
  // Handle both single SVG string and variant object formats
  let actualSvgContent: string;
  
  if (typeof svgContent === 'object' && svgContent !== null) {
    // Icon data is an object with variants (e.g., {linear: "...", bulk: "...", bold: "..."})
    actualSvgContent = svgContent[variant] || svgContent.linear || Object.values(svgContent)[0] || '';
  } else {
    // Icon data is a single SVG string
    actualSvgContent = svgContent || '';
  }
  
  // Extract and create all SVG elements from the content
  const elements: React.ReactNode[] = [];
  let index = 0;

  // Match path elements with all their attributes
  const pathRegex = /<path[^>]*>/g;
  let pathMatch;
  while ((pathMatch = pathRegex.exec(actualSvgContent)) !== null) {
    const pathElement = pathMatch[0];
    
    // Extract attributes using regex
    const attrs: Record<string, string> = {};
    const attrRegex = /(\w+(?:-\w+)*)="([^"]*)"/g;
    let attrMatch;
    
    while ((attrMatch = attrRegex.exec(pathElement)) !== null) {
      const [, attrName, attrValue] = attrMatch;
      // Convert kebab-case to camelCase for React props
      const reactPropName = attrName.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      attrs[reactPropName] = attrValue;
    }
    
    elements.push(
      createElement('path', {
        key: `path-${index++}`,
        ...attrs,
      })
    );
  }

  // Match other SVG elements (circle, rect, line, etc.)
  const otherElementRegex = /<(circle|rect|line|polygon|polyline|ellipse|g)[^>]*>/g;
  let elementMatch;
  while ((elementMatch = otherElementRegex.exec(actualSvgContent)) !== null) {
    const [fullElement, tagName] = elementMatch;
    
    // Extract attributes
    const attrs: Record<string, string> = {};
    const attrRegex = /(\w+(?:-\w+)*)="([^"]*)"/g;
    let attrMatch;
    
    while ((attrMatch = attrRegex.exec(fullElement)) !== null) {
      const [, attrName, attrValue] = attrMatch;
      const reactPropName = attrName.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      attrs[reactPropName] = attrValue;
    }
    
    elements.push(
      createElement(tagName, {
        key: `${tagName}-${index++}`,
        ...attrs,
      })
    );
  }

  return elements;
}

// Main Icon Component (Unified API)
export interface IconProps extends ReactIconProps {
  name: string;
}

export const Icon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
  const { name, ...iconProps } = props;
  
  // Dynamic import of icon component
  // This would be replaced with actual icon registry in production
  const IconComponent = getIconComponent(name);
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }
  
  return createElement(IconComponent, { ...iconProps, ref });
});

Icon.displayName = 'Icon';

// Icon registry (will be populated by build process)
const iconRegistry = new Map<string, React.ComponentType<ReactIconProps>>();

function getIconComponent(name: string): React.ComponentType<ReactIconProps> | undefined {
  return iconRegistry.get(name);
}

// Register icon component (used by build process)
export function registerIcon(
  name: string, 
  component: React.ComponentType<ReactIconProps>
): void {
  iconRegistry.set(name, component);
}

// shadcn/ui Helper Components
type ButtonSize = 'sm' | 'md' | 'lg';

export const IconButton = forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: React.ReactNode;
    size?: ButtonSize;
    variant?: 'default' | 'ghost' | 'outline';
  }
>(({ icon, size = 'md', variant = 'ghost', className, children, ...props }, ref) => {
  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10', 
    lg: 'h-12 w-12'
  };
  
  const variantClasses = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90',
    ghost: 'hover:bg-accent hover:text-accent-foreground',
    outline: 'border border-input hover:bg-accent hover:text-accent-foreground'
  };
  
  return createElement('button', {
    ref,
    className: cn(
      'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
      'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring',
      'disabled:pointer-events-none disabled:opacity-50',
      sizeClasses[size],
      variantClasses[variant],
      className
    ),
    ...props
  }, children || icon);
});

IconButton.displayName = 'IconButton';

export default Icon;