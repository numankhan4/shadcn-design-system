---
"@c4/component-variants": major
"@c4/reactui": major
---

# 🏗️ Architectural Overhaul: Component Variants Separation

## Summary

This release introduces a major architectural change to the C4 Design System, separating extended shadcn components into a new package and streamlining the core React UI package for better performance, modularity, and future-proofing.

## 🚨 Breaking Changes
- **Monolithic extension removed:** Extended shadcn components are no longer bundled in `@c4/reactui`.
- **All extended/variant components moved to `@c4/component-variants`.**

## 🚀 New Features & Improvements
- **New `@c4/component-variants` package:**
  - Contains only extended components not available in shadcn by default (e.g., Password Input with strength meter, Toggle Button).
  - CLI-driven installation: Users can install only the components they need, keeping bundle size minimal.
  - Follows shadcn principles: Atomic, composable, and installable individually.
- **Streamlined `@c4/reactui` package:**
  - Contains only shadcn default components and custom scratch-built components (e.g., Color Picker, Phone Input).
  - No extended/variant components bundled by default.

## 🎯 Impact for End Users
- **Install only what you need:** Use the CLI to add extended components from `@c4/component-variants` to your project, reducing bundle size and improving performance.
- **Future-proof design system:** The new architecture ensures the design system remains lean, modular, and easy to maintain as it grows.
- **Clear separation:**
  - `@c4/reactui`: Core shadcn components + custom scratch-built components.
  - `@c4/component-variants`: Only extended/variant components, installable on demand.

## 🛠️ Migration Guide
- To use extended components:
  ```sh
  pnpm add @c4/component-variants
  # Then use CLI to install only the needed components
  ```
- For core shadcn components and custom elements:
  Continue using `@c4/reactui` as before.

---
This update makes the C4 Design System more modular, performant, and maintainable for all users.