# @c4/cli

## 0.1.1

### Patch Changes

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
