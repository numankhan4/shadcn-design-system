# @c4/reactui

## 0.1.0

### Minor Changes

- 7c4fdc4: # 🎉 First Beta Release - C4 Design System v0.1.0

  ## Overview

  Initial beta release of the C4 Design System - a comprehensive, accessible, and themeable component library built with React, TypeScript, and Tailwind CSS. Built on top of shadcn/ui components with extensive customizations and enhancements.

  ## 📦 Packages Included

  ### @c4/reactui

  Complete React component library with 30+ production-ready components.

  ### @c4/design-tokens

  Design tokens system with multi-platform support (CSS, SCSS, JS, TypeScript).

  ### @c4/icons

  Icon library forked from Iconsax with 1000+ icons in multiple variants (Linear, Outline, Bold, Bulk, TwoTone, Broken).

  ***

  ## ✨ Features

  ### 🎨 Comprehensive Component Library

  **30+ UI Components** (shadcn/ui based):

  - **Layout**: Card, Separator, Scroll Area, Aspect Ratio
  - **Forms**: Input, Textarea, Select, Checkbox, Radio Group, Switch, Slider, Form
  - **Buttons**: Button (8 variants), Toggle, Toggle Group
  - **Feedback**: Alert, Alert Dialog, Dialog, Tooltip, Popover, Hover Card
  - **Navigation**: Breadcrumb, Tabs, Menubar, Dropdown Menu, Context Menu
  - **Data Display**: Table, Badge, Avatar, Skeleton, Progress
  - **Interactive**: Accordion, Collapsible

  **Extended Components**:

  - `AsyncButton` - Async operations with loading states
  - `LoadingButton` - Button with loading indicator
  - `ExtendedButton` - Enhanced button with success/error states

  ### 🎯 Design Tokens System

  - **Multi-platform output**: CSS Custom Properties, SCSS variables, JavaScript/TypeScript modules
  - **Semantic token structure**: Colors, spacing, typography, shadows, borders
  - **Theme support**: Multiple brand themes with automatic token generation
  - **Type-safe**: Full TypeScript definitions for all tokens

  ### 🎨 Theming System

  - **Multi-theme support**: Light and dark variants for multiple brands
  - **CSS Custom Properties**: Runtime theme switching without rebuilds
  - **Theme Components**: `ThemeProvider`, `ThemeSwitcher`, `ThemeSelect`, `ThemeToggleButton`
  - **React Hook**: `useTheme()` for programmatic theme control
  - **Automatic persistence**: Theme preference saved to localStorage

  ### ♿ WCAG 2.1 Level AAA Accessibility

  - **50+ automated accessibility rules** via axe-core
  - **Comprehensive testing**:
    - Level A (18 rules) - Basic accessibility
    - Level AA (22 rules) - Industry standard
    - Level AAA (25 rules) - Enhanced accessibility
  - **Automatic checking** in Storybook with real-time feedback
  - **Enhanced contrast**: 7:1 ratio for text (AAA requirement)
  - **Target size compliance**: 24x24px minimum for interactive elements

  ### 🧪 Visual Regression Testing

  - **Playwright integration** for visual testing
  - **46 baseline snapshots** covering all component variants
  - **Automatic diff generation** with side-by-side comparison
  - **Customizable thresholds** (0.01% default)
  - **CI/CD ready** with automated testing workflow

  ### 📚 Comprehensive Documentation

  **Storybook 8.6.14** with complete documentation:

  - **Component stories** for all 30+ components
  - **Interactive examples** with live code editing
  - **Props documentation** with TypeScript types
  - **Usage guidelines** and best practices
  - **Accessibility tab** with real-time WCAG checking
  - **Developer guides**: Testing, Theming, Maintenance

  **Testing Documentation**:

  - Accessibility testing guide with violation fixes
  - Visual regression testing workflow
  - Code review checklist for authors and reviewers
  - Troubleshooting guides and FAQs

  ### 🏗️ Monorepo Architecture

  - **Turborepo** for build orchestration
  - **PNPM workspaces** for dependency management
  - **TypeScript** across all packages
  - **Changesets** for version management
  - **Linked packages**: Automatic version coordination

  ### 🔧 Developer Experience

  - **Type-safe**: Full TypeScript support
  - **Tree-shakeable**: ESM exports with side-effect annotations
  - **CSS-in-JS free**: Utility-first with Tailwind CSS
  - **SSR compatible**: Works with Next.js and other SSR frameworks
  - **Hot reload**: Fast development with watch mode
  - **ESLint/Prettier**: Consistent code quality

  ***

  ## 📥 Installation

  ```bash
  # Install all packages
  npm install @c4/reactui @c4/design-tokens @c4/icons

  # Or with pnpm
  pnpm add @c4/reactui @c4/design-tokens @c4/icons

  # Or with yarn
  yarn add @c4/reactui @c4/design-tokens @c4/icons
  ```

  ## 🚀 Quick Start

  ```tsx
  import { Button, Card, Input } from "@c4/reactui";
  import { ThemeProvider } from "@c4/reactui";
  import "@c4/reactui/dist/index.css";

  function App() {
    return (
      <ThemeProvider>
        <Card>
          <h1>Hello C4 Design System!</h1>
          <Input placeholder="Type something..." />
          <Button variant="default">Click me</Button>
        </Card>
      </ThemeProvider>
    );
  }
  ```

  ***

  ## 🎨 Theming

  ```tsx
  import { ThemeProvider, ThemeSwitcher } from "@c4/reactui";

  function App() {
    return (
      <ThemeProvider defaultTheme="light">
        <ThemeSwitcher />
        {/* Your app */}
      </ThemeProvider>
    );
  }
  ```

  ***

  ## 📊 Package Stats

  - **@c4/reactui**: 30+ components, 3 extended components
  - **@c4/design-tokens**: 100+ design tokens across 8 categories
  - **@c4/icons**: 1000+ icons in 6 style variants
  - **Total bundle size**: Optimized for tree-shaking (only import what you use)

  ***

  ## ⚠️ Beta Release Notes

  This is a **beta release (v0.1.0)**. While all components are production-ready and thoroughly tested, the API may still evolve based on feedback.

  ### What's Stable:

  - ✅ Core component APIs
  - ✅ Design token structure
  - ✅ Theme system
  - ✅ Accessibility compliance
  - ✅ Visual regression testing

  ### What May Change:

  - ⚠️ Additional component variants may be added
  - ⚠️ Token naming conventions may be refined
  - ⚠️ Extended component APIs may evolve

  We follow semantic versioning. Breaking changes will result in major version bumps.

  ***

  ## 🔗 Links

  - **Storybook**: [View Documentation](http://localhost:6006)
  - **Repository**: [GitHub](https://github.com/your-org/c4-monorepo)
  - **Issues**: [Report Bug](https://github.com/your-org/c4-monorepo/issues)

  ***

  ## 🙏 Acknowledgments

  - Built on [shadcn/ui](https://ui.shadcn.com/) components
  - Icons forked from [Iconsax](https://iconsax.io/)
  - Accessibility powered by [axe-core](https://github.com/dequelabs/axe-core)
  - Visual testing with [Playwright](https://playwright.dev/)

  ***

  ## 📝 Next Steps

  After installing, check out:

  1. 📖 [Storybook Documentation](http://localhost:6006) - Interactive component examples
  2. 🎨 [Theming Guide](http://localhost:6006/?path=/docs/developer-theming--docs) - Customize your theme
  3. ♿ [Accessibility Guide](http://localhost:6006/?path=/docs/developer-testing-guide--docs) - Testing workflow
  4. 🧪 [Testing Guide](http://localhost:6006/?path=/docs/developer-testing-guide--docs) - Visual regression testing

  ***

  **Ready to build accessible, beautiful UIs with C4 Design System!** 🚀

### Patch Changes

- Updated dependencies [7c4fdc4]
  - @c4/design-tokens@0.2.0
  - @c4/icons@0.2.0
