# @c4/reactui

[![npm version](https://badge.fury.io/js/%40component4%2Freact-components.svg)](https://www.npmjs.com/package/@c4/reactui)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Production-ready React components built with the Component4 Design System. Features automatic theming, Tailwind CSS integration, and comprehensive accessibility support.

## Features

- 🎨 **Automatic Theming** - Light, dark, and high-contrast theme support
- ♿ **Accessibility First** - WCAG AA compliant with screen reader support
- 🎯 **Type Safe** - Full TypeScript support with comprehensive types
- 🎨 **Tailwind Integration** - Pre-configured with design token classes
- 🔧 **Customizable** - CVA-based variants with className overrides
- 📦 **Tree Shakable** - Import only what you need
- 🔄 **Hot-Reload Ready** - Automatic updates when design tokens change

This package provides customizable, themeable UI components based on ShadCN UI and Radix UI, powered by the Component4 design token system.

## Quick Start

1. Install core dependencies:
   ```sh
   pnpm add react react-dom @tailwindcss/typography clsx lucide-react tailwind-merge
   ```
2. Install @c4/reactui:
   ```sh
   pnpm add @c4/reactui
   ```
3. Use components:
   ```tsx
   import { Button, Dialog } from '@c4/reactui'
   
   export function App() {
     return <Button>Click me</Button>
   }
   ```

## Optional Features

@c4/reactui uses **optional peer dependencies** to reduce bundle size. Install only what you need:

| Feature | Package | Install | Why Optional |
|---------|---------|---------|--------------|
| **Charts** | `recharts` | `pnpm add recharts` | Large charting library |
| **Syntax Highlighting** | `shiki` | `pnpm add shiki` | Heavyweight highlighter |
| **Guided Tours** | `shepherd.js` | `pnpm add shepherd.js` | Tour feature only |
| **Excel Export** | `xlsx` | `pnpm add xlsx` | Spreadsheet export only |
| **Confetti** | `canvas-confetti` | `pnpm add canvas-confetti` | Animation library |

**See [PEER_DEPENDENCIES.md](./PEER_DEPENDENCIES.md) for complete setup guides and migration from v0.2 → v0.3.**

## Storybook & Tailwind Setup
- Storybook is configured to use Vite and Tailwind CSS.
- All design tokens (CSS variables) are defined in `src/tokens.css` and imported in `src/index.css`.
- PostCSS is configured via `postcss.config.js` (do not override PostCSS config in `vite.config.js`).
- If you see PostCSS errors, ensure all dependencies are aligned (see below).

### Storybook Design Tokens Integration
- Design tokens are **automatically synced** from `@c4/design-tokens` to Storybook's manager UI
- The sync happens automatically when starting or building Storybook
- See [STORYBOOK_TOKENS_SYNC.md](./docs/STORYBOOK_TOKENS_SYNC.md) for complete documentation

## Dependency Alignment (for troubleshooting)
- `postcss`, `tailwindcss`, and `autoprefixer` must all be compatible (see package.json for working versions).
- Do not override PostCSS plugins in `vite.config.js`—use `postcss.config.js` only.
- If you see `[postcss] Cannot read properties of undefined (reading 'blocklist')`, check for duplicate or mismatched PostCSS versions.

## Adding/Updating Components
- You can add or update any ShadCN UI component in this library using one of the following methods:

### 1. Using the ShadCN CLI

1. Open a terminal in the `packages/dsm` directory.
2. Run:
   ```sh
   npx shadcn-ui@latest add <component>
   ```
   Replace `<component>` with the name of the component you want to add (e.g., `button`, `input`, `dialog`).
3. The CLI will copy the latest component code and install any required dependencies.

### 2. Manual Copy-Paste

1. Visit https://ui.shadcn.com/docs/components and select the component you want.
2. Click "Show code" and copy the code.
3. Paste it into the appropriate file in `src/components`.
4. Ensure all required dependencies are installed (see the component docs for details).

### 3. After Adding a Component
- Rebuild the DSM package:
  ```sh
  pnpm --filter @i2c/dsm run build
  ```
- If you add new theme tokens or CSS variables, update `tailwind.config.js` and `index.css` as needed.
- Test the component in the demo app.

## Theming & Tokens

- Update tokens in the `@c4/design-tokens` package.
- Document new tokens in [Storybook Design Tokens documentation](http://localhost:6006/?path=/docs/foundation-design-tokens--docs).

## Demo App
- See the demo app in `apps/demo` for integration examples.

---

For more details, see our [Storybook Documentation](http://localhost:6006) and COMPATIBILITY.md.

## Best Practices for DSM & ShadCN Integration

### 1. Keeping DSM in Sync with ShadCN
- Regularly check https://ui.shadcn.com/docs/components for new/updated components.
- Use the ShadCN CLI or manual copy-paste to update DSM components as needed.
- After adding/updating, always rebuild DSM and test in the demo app.

### 2. Automating Component Updates
- Use the ShadCN CLI for quick updates:
  ```sh
  npx shadcn-ui@latest add <component>
  ```
- For batch updates, create a script to run the CLI for multiple components.
- Add a script in `package.json` for easy rebuilds:
  ```json
  "scripts": {
    "update:shadcn": "npx shadcn-ui@latest add"
  }
  ```
- Consider using a changelog or tracking file to record DSM component updates.

### 3. Contributing & Maintenance
- All new components should follow the ShadCN style and use DSM theme tokens.
- Add/Update documentation for each component in Storybook and `COMPATIBILITY.md`.
- Run `pnpm --filter @i2c/dsm run build` after any change.
- Test all changes in the demo app before merging.

### 4. Theming & Customization
- Use design tokens and CSS variables for all theming and customization.
- Document any new tokens or variables in [Storybook Theming docs](http://localhost:6006/?path=/docs/foundation-theming-customization--docs).
- Expose theme/context providers for advanced use cases.

### 5. Example: Batch Add ShadCN Components
You can automate adding multiple components with a script like:
```sh
for comp in button input dialog; do
  npx shadcn-ui@latest add $comp
done
```

### 6. Further Reading
- [ShadCN UI Docs](https://ui.shadcn.com/docs/components)
- [Radix UI Primitives](https://www.radix-ui.com/primitives/docs/components/overview)
- [Tailwind CSS Theming](https://tailwindcss.com/docs/theme)
