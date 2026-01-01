---
"@c4/design-tokens": minor
"@c4/icons": patch
"@c4/component-variants": major
"@c4/shad-icons": major
"@c4/reactui": patch
"@c4/cli": patch
---

Improve tree-shaking and bundle optimization across packages

### @c4/design-tokens
- Added ESM support with `"type": "module"` for better bundler compatibility
- Added `"sideEffects": false` to enable proper tree-shaking
- Migrated build scripts from CommonJS to ESM

### @c4/icons
- Fixed missing package.json configuration
- **Removed barrel re-export of entire lucide-react** - this was bundling all 1500+ icons even when importing a single icon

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
