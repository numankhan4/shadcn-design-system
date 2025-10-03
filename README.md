# I2C DSM Monorepo

This monorepo contains the I2C Design System (DSM) and related applications, built for scalable, themeable UI development using ShadCN UI, Radix UI, Tailwind CSS, and Next.js.

## Packages & Apps

- **`packages/dsm`**: The DSM package. Customizable, themeable UI components, design tokens, and utilities. Includes Storybook for component documentation.
- **`apps/demo`**: Example Next.js app that consumes the DSM package and demonstrates integration, theming, and SSR.

## Quick Start

1. **Install dependencies** (from the monorepo root):
   ```sh
   pnpm install
   ```
2. **Build the DSM package**:
   ```sh
   pnpm --filter @i2c/dsm run build
   ```
3. **Run Storybook for DSM**:
   ```sh
   cd packages/dsm
   pnpm run storybook
   ```
   Storybook: http://localhost:6006/
4. **Run the demo app**:
   ```sh
   pnpm --filter apps/demo run dev
   ```
   Demo app: http://localhost:3000/

## Workspace Structure

```
monorepo-root/
  packages/
    dsm/         # Design system package (components, tokens, Storybook)
  apps/
    demo/        # Next.js demo app
```

## Documentation

- [DSM README](./packages/dsm/README.md): DSM usage, theming, tokens, and component docs
- [Storybook](http://localhost:6006) (after running): Interactive DSM component docs
- [Demo App](./apps/demo): Example integration and SSR

## Troubleshooting
- If you see PostCSS or Tailwind errors, ensure all dependencies are aligned (see DSM README).
- Do not override PostCSS config in `vite.config.js`—use `postcss.config.js` only.
- For more help, see the DSM package docs.

---

For details on adding/updating components, theming, and design tokens, see the DSM package documentation.
