# @c4/shad-icons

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
