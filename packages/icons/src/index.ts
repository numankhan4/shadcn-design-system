/**
 * C4 Icons Package - Main Entry Point
 * 
 * Provides a unified API for accessing icons across different frameworks
 */

// Core types and configuration
export type { 
  IconVariant, 
  IconSize, 
  IconCategory,
  IconMetadata,
  BaseIconProps,
  ReactIconProps 
} from './core/types';

export { 
  DEFAULT_CONFIG, 
  DESIGN_TOKENS, 
  ICON_CATEGORIES,
  VARIANT_CONFIG 
} from './core/config';

// React components (primary framework)
export { Icon, IconButton, createIconComponent } from './frameworks/react';

// Utilities
export { cn } from './utils/cn';

// Framework-specific exports
export * as ReactIcons from './frameworks/react';

// Re-export individual icons (will be populated by build process)
// Individual icons will be added here by the build process
// Example: export { Home, User, Settings } from './icons';

// Default export
export default {
  // Will be populated by build process
};

export * from "./lucide-icon/icons";

//  "build": "node src/lucide-icon/scripts/buildwithassets.js && node scripts/build-icons.js && tsc --project tsconfig.json && tsc --project tsconfig.react.json && pnpm run postbuild:react-index && pnpm run postbuild:react-deps",