# @c4/design-tokens

## 1.2.3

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

## 1.2.0

### Minor Changes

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

## 1.1.0

### Minor Changes

- Add custom icon support for ThemeProvider components

  Added support for users to provide their own custom icons for light and dark themes in the ThemeProvider system. Users can now pass custom icon components via props to customize the theme switcher appearance.

  **New Props:**

  - `lightIcon` - Custom icon for light theme
  - `darkIcon` - Custom icon for dark theme
  - `highContrastIcon` - Custom icon for high contrast theme
  - `highContrastDarkIcon` - Custom icon for high contrast dark theme
  - `systemIcon` - Custom icon for system theme

  **Updated Components:**

  - `ThemeToggleButton` - Now accepts custom icon props
  - `ThemeSwitcher` - Forwards custom icon props to ThemeToggleButton

## 1.0.0

### Major Changes

- Add 1511 new Lucide icons to shad-icons library
  - New tokens are defined for accessibility and AAA color compliance
  - Updated color values against some colors.
  - Some colors variables are renamed.
  - light, dark,high-contrast, and high-contrast-dark themes are updated with new color values.
  - sidebar color variables are updated and fixed.

## 0.1.0

### Major Changes

### 🎉 First Beta Release

#### 🎯 Design System Features

**Design Tokens System**

- Tailwind CSS v4 integration
- Theme tokens that are align with Figma exported json and tailwind variables.
- Multiple brand theme support
- Type-safe with full TypeScript definitions

**Theming System**

- Multi-theme support with system, light, dark, high contrast, high-contrast dark variants
- CSS Custom Properties for runtime theme switching
- Theme components: ThemeProvider, ThemeSwitcher, ThemeSelect, ThemeToggleButton
- React hook: useIsDarkMode, useIsLightMode, useIsHighContrast, useSystemTheme, useThemeClass, useThemeMounted
- Automatic localStorage persistence
- Figma exported colors tokens updated.
