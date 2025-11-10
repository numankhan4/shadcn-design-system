# @c4/reactui

## 0.2.0

### Minor Changes

- Added PhoneNumberInput component with international phone number support
  - Searchable country selector with flag icons and E.164 validation
  - Real-time error handling with support for multiple phone formats
  - Full TypeScript support with type-safe definitions
  - WCAG 2.1 AA accessibility with keyboard navigation and screen reader support
  - Form validation system integration
  - Design token updates for component styling

- Enhanced Storybook with component refinements, Welcome page redesign, and design foundation documentation
  - Fixed component story variations and visual inconsistencies across interactive states
  - Redesigned Welcome page with improved navigation, tabs, and button styling for better UX
  - Added comprehensive design foundation documentation including typography, grid systems, shadows, and font specifications
  - Improved component story layouts for consistency and clarity
  - Updated design review documentation with detailed variation guides for each component
  - Enhanced Storybook UI with improved color palette and visual hierarchy
  - color explorer added in storybook for easy token browsing.
  - Sidebar border color align with design tokens.
- Import issues resolved of sidebar component. 

## 0.1.0

### Major Changes

- 7c4fdc4: # 🎉 First Beta Release - C4 Design System v0.1.0

### 🎉 First Beta Release

Initial beta release of the C4 Design System - a comprehensive, accessible, and themeable component library built with React, TypeScript, and Tailwind CSS. Built on top of shadcn/ui components with extensive customizations and enhancements.

### Added

#### 📦 Core Packages

- **@c4/reactui** - Complete React component library with 30+ production-ready components
- **@c4/design-tokens** - Design tokens system with multi-platform support (CSS, SCSS, JS, TypeScript)
- **@c4/shad-icons** - Icon library forked from lucide with 380+ custom icons and 5000+ lucide icons

#### 🎨 Component Library

- Typography
- Colors
- icons
- Alerts
- Alert Dialog
- Input
- Avatar, Avatar Group
- Accordions
- Dropdown Menu
- Checkboxes
- Context menu
- Badges
- Buttons
- Card
- DatePicker
- Calendar
- Select
- combo box
- Dialog
- Sidebar
- Menubar
- OTP Input
- Pagination
- spinner
- Radio
- Textarea
- Table
- Data table
- Tabs
- Switch
- Tooltips
- multi-step-form

**Extended Components**

- AsyncButton - Async operations with loading states
- Field - A composable form field system using Field, FieldGroup, FieldSet, and FieldLabel primitives with different size variations.
- Password - New password strength component with visibility toggle and strength meter.
- MultiStep - Multi-step progress indicator for forms and processes.
- RadioGroupEX - Extended RadioGroupEX component with size variants. Built on top of the base RadioGroupEX with additional customization options
- Upload - File upload component with drag-and-drop support, file previews, and validation.
- Phone Field - up-coming component.


#### ♿ Accessibility Features

**WCAG 2.1 Level AAA Compliance**

- 50+ automated accessibility rules via axe-core
- Level A (18 rules) - Basic accessibility
- Level AA (22 rules) - Industry standard compliance
- Level AAA (25 rules) - Enhanced accessibility
- Automatic checking in Storybook with real-time feedback
- Enhanced contrast: 7:1 ratio for text
- Target size compliance: 24x24px minimum for interactive elements

#### 🧪 Testing Infrastructure

**Visual Regression Testing**

- Playwright integration for automated visual testing
- 46 baseline snapshots covering all component variants
- Automatic diff generation with side-by-side comparison
- Customizable thresholds (0.01% default)
- CI/CD ready with automated workflow

**Accessibility Testing**

- Automated WCAG checking in Storybook
- Real-time violation reporting
- Fix suggestions with code examples

#### 📚 Documentation

**Storybook 8.6.14**

- Complete component documentation with interactive examples
- Live code editing with Controls addon
- Props documentation with TypeScript types
- Usage guidelines and best practices
- Accessibility tab with real-time checking
- Responsive viewport testing

**Developer Guides**

- Testing Guide - Comprehensive testing workflow documentation
- Theming Guide - Theme customization and creation
- Maintenance Guide - Component maintenance best practices
- Getting Started Guide - Quick setup and usage

**Testing Documentation**

- Accessibility testing guide with common violation fixes
- Visual regression testing workflow
- Code review checklist for authors and reviewers
- Troubleshooting guides and FAQs

#### 🏗️ Infrastructure

**Monorepo Architecture**

- Turborepo for build orchestration
- PNPM workspaces for dependency management
- TypeScript across all packages
- Changesets for version management
- Linked packages with automatic version coordination

**Developer Experience**

- Full TypeScript support
- Tree-shakeable ESM exports
- CSS-in-JS free (Tailwind CSS utility-first)
- SSR compatible (Next.js and other SSR frameworks)
- Hot reload with watch mode
- ESLint and Prettier for code quality

---

## Installation

```bash
# Install all packages
npm install @c4/reactui @c4/design-tokens @c4/reactui

# Or with pnpm
pnpm add @c4/reactui @c4/design-tokens @c4/reactui

# Or with yarn
yarn add @c4/reactui @c4/design-tokens @c4/reactui
```

## Quick Start

```tsx
import { Button, Card, InputEX } from '@c4/reactui';
import { ThemeProvider } from '@c4/reactui';
@import "@c4/design-tokens/tokens.theme.css";
@source "../node_modules/@c4/reactui";

function App() {
  return (
    <ThemeProvider>
      <Card>
        <h1>Hello C4 Design System!</h1>
        <InputEX placeholder="Type something..." />
        <Button variant="default">Click me</Button>
      </Card>
    </ThemeProvider>
  );
}
```

### Configure PostCSS

Create or update `postcss.config.js` in your project root:

```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

---

## Beta Release Notes

This is a **beta release (v0.1.0)**. While all components are production-ready and thoroughly tested, the API may still evolve based on feedback.

### What's Stable

- ✅ Core component APIs
- ✅ Design token structure
- ✅ Theme system
- ✅ Accessibility compliance
- ✅ Visual regression testing

### What May Change

- ⚠️ Additional component variants may be added
- ⚠️ Token naming conventions may be refined
- ⚠️ Extended component APIs may evolve

We follow semantic versioning. Breaking changes will result in major version bumps.

---

## Acknowledgments

- Built on [shadcn/ui](https://ui.shadcn.com/) components
- Icons forked from [Lucide](https://lucide.dev/icons/)
- Accessibility powered by [axe-core](https://github.com/dequelabs/axe-core)
- Visual testing with [Playwright](https://playwright.dev/)

---

## Version History

| Version | Date       | Description           |
| ------- | ---------- | --------------------- |
| 0.1.0   | 2025-10-11 | 🎉 First Beta Release |

---

### 📝 Note on Versioning

The C4 Design System follows [Semantic Versioning](https://semver.org/):

- **Major (1.0.0)** - Breaking changes
- **Minor (0.1.0)** - New features, backwards compatible
- **Patch (0.1.1)** - Bug fixes, backwards compatible

During beta (0.x.x), minor breaking changes may occur but will be clearly documented.
