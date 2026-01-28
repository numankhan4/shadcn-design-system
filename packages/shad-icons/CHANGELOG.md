# @c4/shad-icons

## 2.0.1

### Patch Changes

- b9a47fa: Update React dependencies and standardize versions across monorepo

  ### apps/demo

  - Update React from 19.0.0 to 19.2.1 for improved performance and bug fixes
  - Update Next.js from 15.4.7 to 15.5.9 with latest features and improvements
  - Optimize dependency versions across the monorepo for better compatibility
  - Security and performance fixes

  ### apps/storybook

  - Standardize React version to 19.2.1 across all packages
  - Downgrade Next.js from 16.1.1 to 15.5.9 for better stability and compatibility with monorepo
  - Align dependency versions for consistent behavior across development environments
  - Security and performance fixes

  ### packages/design-tokens

  - Update React dependencies from 19.2.0 to 19.2.1 for latest bug fixes and improvements
  - Maintain consistency with monorepo-wide dependency versions
  - Security and performance fixes

  ### packages/component-variants

  - Update peer dependency requirements to React >=19.0.0 for better version flexibility
  - Ensure compatibility with latest React 19.x releases
  - Align with monorepo-wide dependency standardization

  ### packages/internal

  - Update peer dependency requirements from "^18.0.0 || ^19.0.0" to ">=19.0.0"
  - Simplify React version requirements while maintaining compatibility
  - Standardize dependency management across the monorepo

  ### packages/shad-icons

  - Update peer dependency requirements from ">=18" to ">=19.0.0" for React and React DOM
  - Clarify minimum supported React version alignment with React 19
  - Improve dependency version specification for better package management
  - Security and performance fixes

## 2.0.0

### Major Changes

- 5d7974b: Improve tree-shaking and bundle optimization across packages

  ### @c4/design-tokens

  - Added ESM support with `"type": "module"` for better bundler compatibility
  - Added `"sideEffects": false` to enable proper tree-shaking
  - Migrated build scripts from CommonJS to ESM

  ### @c4/shad-icons

  - Fixed missing package.json configuration
  - Improved icon bundling optimization

  ### @c4/component-variants (BREAKING)

  - Added `"sideEffects": false` for tree-shaking support
  - Added proper `exports` field
  - **BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project

  ### @c4/shad-icons (BREAKING)

  - **BREAKING**: `lucide-react` moved from dependencies to peerDependencies - you must install it in your project

  ### @c4/reactui

  - Added `"module"` field for ESM bundlers
  - Added `types` conditions to exports for better TypeScript support

  ### @c4/cli

  - Added `"sideEffects": false` for tree-shaking support

  ## Migration Guide

  If you use `@c4/component-variants` or `@c4/shad-icons`, add `lucide-react` to your project dependencies:

  ```bash
  npm install lucide-react
  # or
  pnpm add lucide-react
  ```

### Patch Changes

- 13ab38e: Fix module resolution error by removing invalid lucide-react/dynamic import
  - Removed non-existent `lucide-react/dynamic` import that caused "Module not found" errors in published package
  - Implemented proper dynamic icon loading using React.lazy() and standard lucide-react imports
  - Added kebab-case to PascalCase conversion for icon names (e.g., "arrow-right" → "ArrowRight")
  - Added fallback to CircleHelp icon when requested icon is not found
  - Fixed ref forwarding in DynamicLazyIcon component
  - Improved error handling with helpful console warnings for debugging

## 1.2.0

### Minor Changes

- 4a6c14d: Add 1511 new Lucide icons to shad-icons library

  - Expanded icon library with 1511 additional Lucide icons
  - Enhanced icon coverage for comprehensive design system support
  - All new icons follow consistent naming conventions and export patterns

  Add new ShadIconComponent for dynamic icon rendering

  - Added `ShadIconComponent` that supports both custom SVG icons from JSON and fallback to lucide-react DynamicIcon
  - Component checks `lucide-icons-data.json` first for custom icon paths
  - Falls back to lucide-react's DynamicIcon when icon not found in JSON
  - Supports all LucideProps including size, color, strokeWidth, and absoluteStrokeWidth
  - Properly typed with TypeScript and uses forwardRef for ref support

### Patch Changes

- Updated dependencies
  - @c4/design-tokens@1.0.0

## 1.1.0

### Minor Changes

- 4a6c14d: Add 1511 new Lucide icons to shad-icons library

  - Expanded icon library with 1511 additional Lucide icons
  - Enhanced icon coverage for comprehensive design system support
  - All new icons follow consistent naming conventions and export patterns

- 10ee8e5: more than 1000 icons are added. The export pattern is updated for the icons without breaking changes."

## 0.1.0

### Major Changes

### 🎉 First Beta Release

#### 🎯 Shad icons

**Shad Icons**

- Integrated Lucide icon set for full shadcn/ui component compatibility
- Extended with 380+ custom SVG icons for C4 brand and product needs
- Automatic fallback to Lucide icons when custom SVG is not provided
- Unified icon API for React components and Figma exports
- Optimized for tree-shaking and minimal bundle size
- Supports theming, color inheritance, and accessibility best practices
