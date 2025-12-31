---
"@c4/reactui": minor
---

## Storybook Decoupled from ReactUI Package

Storybook has been moved to a standalone application at `apps/storybook/`. This change reduces the `@c4/reactui` package size and improves build times.

### Breaking Changes

**ThemeCustomizer Component Moved**

The `ThemeCustomizer` component is no longer exported from `@c4/reactui`. It has been moved to the internal `@c4/internal` package for demo/storybook use only.

**Before:**
```tsx
import { ThemeCustomizer } from '@c4/reactui'
```

**After:**
```tsx
// ThemeCustomizer is only available in internal apps (demo, storybook)
import { ThemeCustomizer } from '@c4/internal/customizer'
```

> **Note:** If you were using `ThemeCustomizer` in your application, please contact the design system team for migration guidance.

### What's Changed

- Storybook stories moved from `packages/reactui/src/stories/` to `apps/storybook/stories/`
- Component variants moved to `apps/storybook/components/variants/`
- Theme customizer utilities extracted to `@c4/internal` package
- Reduced bundle size for `@c4/reactui` package

### Migration Steps

1. Update your dependencies:
   ```bash
   pnpm update @c4/reactui
   ```

2. If you were importing stories or storybook utilities directly (not recommended), update your imports accordingly.

3. No changes required for standard component usage - all components remain exported from `@c4/reactui`.
