/**
 * Icon System Configuration
 * Central configuration for the C4 Icon System
 */

import type { IconConfig, IconVariant, IconSize, IconCategory } from './types';

export const DEFAULT_CONFIG: IconConfig = {
  // Design System Configuration
  enabledVariants: ['linear','bulk', 'bold'], // Excluding 'broken' as requested
  defaultVariant: 'linear',
  defaultSize: 20,
  allowedSizes: [12, 16, 20, 24, 28, 32, 36, 40, 48],
  
  // Framework Support
  frameworks: ['react', 'vue', 'web-components', 'css'],
  
  // Bundle Optimization
  treeShaking: true,
  generateIndividualFiles: true,
  optimizeSVG: true,
  
  // Custom Icons
  customIconsPath: './src/custom',
  allowCustomIcons: true,
};

// Design System Integration
export const DESIGN_TOKENS = {
  sizes: {
    xs: 12,
    sm: 16, 
    md: 20,
    lg: 24,
    xl: 32,
    '2xl': 48,
  },
  
  // shadcn/ui compatible size mapping
  shadcn: {
    'h-3 w-3': 12,
    'h-4 w-4': 16, 
    'h-5 w-5': 20,
    'h-6 w-6': 24,
    'h-8 w-8': 32,
    'h-12 w-12': 48,
  }
} as const;

// Icon Categories with Metadata
export const ICON_CATEGORIES: Record<IconCategory, { label: string; description: string }> = {
  arrows: {
    label: 'Arrows & Navigation',
    description: 'Directional arrows, navigation elements'
  },
  business: {
    label: 'Business & Finance', 
    description: 'Charts, analytics, business icons'
  },
  communication: {
    label: 'Communication',
    description: 'Chat, email, phone, messaging'
  },
  design: {
    label: 'Design & Creative',
    description: 'Design tools, creative elements'
  },
  development: {
    label: 'Development & Code',
    description: 'Programming, code, technical icons'
  },
  devices: {
    label: 'Devices & Hardware',
    description: 'Computers, phones, hardware'
  },
  files: {
    label: 'Files & Documents',
    description: 'Documents, folders, file types'
  },
  media: {
    label: 'Media & Entertainment',
    description: 'Music, video, photos, entertainment'
  },
  money: {
    label: 'Money & Payment',
    description: 'Currency, payments, financial'
  },
  security: {
    label: 'Security & Privacy',
    description: 'Locks, shields, security elements'
  },
  shopping: {
    label: 'Shopping & Commerce',
    description: 'Cart, shopping, e-commerce'
  },
  social: {
    label: 'Social & People',
    description: 'Users, social media, people'
  },
  system: {
    label: 'System & Interface',
    description: 'Settings, system controls, UI elements'
  },
  travel: {
    label: 'Travel & Location',
    description: 'Maps, travel, transportation'
  },
  weather: {
    label: 'Weather & Nature',
    description: 'Weather conditions, nature elements'
  },
  custom: {
    label: 'Custom Icons',
    description: 'Brand and custom organization icons'
  }
};

// Variant Configurations
export const VARIANT_CONFIG: Record<IconVariant, {
  label: string;
  description: string;
  svgAttributes: Record<string, any>;
}> = {
  linear: {
    label: 'Linear',
    description: 'Thin line icons, minimal style',
    svgAttributes: {
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }
  },
  outline: {
    label: 'Outline', 
    description: 'Standard outline icons',
    svgAttributes: {
      fill: 'none',
      stroke: 'currentColor', 
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }
  },
  bulk: {
    label: 'Bulk',
    description: 'Filled icons with background',
    svgAttributes: {
      fill: 'currentColor',
      fillOpacity: 0.2,
      stroke: 'currentColor',
      strokeWidth: 1.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }
  },
  bold: {
    label: 'Bold',
    description: 'Thick stroke icons',
    svgAttributes: {
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2.5, 
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }
  },
  broken: {
    label: 'Broken',
    description: 'Dashed/broken line icons',
    svgAttributes: {
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.5,
      strokeLinecap: 'round', 
      strokeLinejoin: 'round',
      strokeDasharray: '4 2'
    }
  }
};

// Framework-specific configurations
export const FRAMEWORK_CONFIG = {
  react: {
    componentTemplate: 'react-component.template',
    indexTemplate: 'react-index.template',
    fileExtension: '.tsx',
    outputPath: './dist/react'
  },
  vue: {
    componentTemplate: 'vue-component.template',
    indexTemplate: 'vue-index.template', 
    fileExtension: '.vue',
    outputPath: './dist/vue'
  },
  'web-components': {
    componentTemplate: 'web-component.template',
    indexTemplate: 'web-components-index.template',
    fileExtension: '.js',
    outputPath: './dist/web-components'
  }
} as const;

export default DEFAULT_CONFIG;