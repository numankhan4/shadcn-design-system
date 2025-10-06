/**
 * Core Icon Types and Interfaces
 * Defines the fundamental icon system architecture
 */

export type IconVariant = 'linear' | 'outline' | 'bulk' | 'bold' | 'broken';

export type IconSize = 12 | 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64;

export type IconCategory = 
  | 'arrows'
  | 'business' 
  | 'communication'
  | 'design'
  | 'development'
  | 'devices'
  | 'files'
  | 'media'
  | 'money'
  | 'security'
  | 'shopping'
  | 'social'
  | 'system'
  | 'travel'
  | 'weather'
  | 'custom';

export interface IconMetadata {
  name: string;
  category: IconCategory;
  tags: string[];
  variants: IconVariant[];
  deprecated?: boolean;
  replacedBy?: string;
  customIcon?: boolean;
}

export interface IconConfig {
  // Design System Configuration
  enabledVariants: IconVariant[];
  defaultVariant: IconVariant;
  defaultSize: IconSize;
  allowedSizes: IconSize[];
  
  // Framework Support
  frameworks: ('react' | 'vue' | 'web-components' | 'css')[];
  
  // Bundle Optimization  
  treeShaking: boolean;
  generateIndividualFiles: boolean;
  optimizeSVG: boolean;
  
  // Custom Icons
  customIconsPath: string;
  allowCustomIcons: boolean;
}

export interface BaseIconProps {
  size?: IconSize | number;
  variant?: IconVariant;
  color?: string;
  className?: string;
  'data-testid'?: string;
}

// React specific props
export interface ReactIconProps extends BaseIconProps {
  onClick?: (event: React.MouseEvent<SVGSVGElement>) => void;
  onMouseEnter?: (event: React.MouseEvent<SVGSVGElement>) => void;
  onMouseLeave?: (event: React.MouseEvent<SVGSVGElement>) => void;
  ref?: React.Ref<SVGSVGElement>;
  style?: React.CSSProperties;
  tabIndex?: number;
  role?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean;
}

// Framework adapter interface
export interface FrameworkAdapter<T = any> {
  name: string;
  generateComponent(iconName: string, svgContent: string, metadata: IconMetadata): T;
  generateIndex(icons: IconMetadata[]): string;
  fileExtension: string;
}

// Icon source interface (for Iconsax integration)
export interface IconSource {
  getIcon(name: string, variant: IconVariant): Promise<string>;
  getAllIcons(): Promise<IconMetadata[]>;
  getCategories(): IconCategory[];
}

export default {}