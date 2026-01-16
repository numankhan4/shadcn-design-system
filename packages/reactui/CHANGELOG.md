# @c4/reactui

## 1.3.0

### Minor Changes

- ## Improvements and Fixes

  ### Dependencies
  - **Moved dev dependencies to peer dependencies**: Several development dependencies have been converted to peer dependencies to improve bundle size and prevent duplicate installations in consuming applications.
  - **Added missing dependency**: Added `@dnd-kit/modifiers` dependency that was previously missing, ensuring drag-and-drop functionality works correctly.

  ### Architecture
  - **Test cases restructuring**: Updated test architecture for better organization and maintainability. Test cases are now better categorized and follow improved patterns for easier navigation and debugging.

  ### Performance
  - **Story files optimization**: Large story files have been broken down into smaller, focused files to improve build performance and Storybook startup time. Stories are now organized by component functionality, enabling better code splitting and faster initial loads.

  ### Benefits
  - Reduced bundle size through optimized peer dependency structure
  - Faster Storybook development and build times
  - Improved test organization and maintainability
  - Enhanced drag-and-drop component reliability

## 1.2.0

### Minor Changes

- 642d1ab: ## Storybook Decoupled from ReactUI Package

  Storybook has been moved to a standalone application at `apps/storybook/`. This change reduces the `@c4/reactui` package size and improves build times.

  ### Breaking Changes

  **ThemeCustomizer Component Moved**

  The `ThemeCustomizer` component is no longer exported from `@c4/reactui`. It has been moved to the internal `@c4/internal` package for demo/storybook use only.

  **Before:**

  ```tsx
  import { ThemeCustomizer } from "@c4/reactui";
  ```

  **After:**

  ```tsx
  // ThemeCustomizer is only available in internal apps (demo, storybook)
  import { ThemeCustomizer } from "@c4/internal/customizer";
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

### Patch Changes

- ef5ec16: Build improvements: Exclude test files from package distribution
  - Test files (_.test.ts, _.test.tsx, _.spec.ts, _.spec.tsx) are now excluded from the compiled output
  - Reduces package size by removing development-only files
  - No breaking changes or API modifications
  - Consumers no longer receive unnecessary test files in node_modules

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

- Updated dependencies [13ab38e]
- Updated dependencies [5d7974b]
  - @c4/shad-icons@2.0.0
  - @c4/design-tokens@1.2.0

## 1.1.0

### Minor Changes

- fa0242c: Developed a new component named CalendarPro/CalendarWithPresets, which extends the functionality of the Calendar component by adding enhanced preset features.
- # Recent Enhancements & Improvements

  **Dynamic Icon Rendering with ShadIconComponent**: Introduced new `ShadIconComponent` that supports both custom SVG icons from JSON and automatic fallback to lucide-react DynamicIcon. Component checks `lucide-icons-data.json` first for custom icon paths, then falls back to lucide-react, with full TypeScript typing and forwardRef support.

  **Architectural Separation for Better Performance**: Separated extended shadcn component variations into dedicated `@c4/component-variants` package, allowing developers to install only needed components via CLI. This significantly reduces bundle size and improves build optimization with tree-shaking support.

  **Advanced Pro Components Suite**: Introduced ComboboxPro with multi-select badge display, avatar/icon support, and advanced animations; CopyButtonPro with one-click clipboard integration and visual state transitions; TourPro for interactive product walkthroughs with smart positioning and collision detection; and FileTree component with modular Tree, Folder, and File composition, full keyboard navigation, and screen reader support.

  **Enhanced Rating & PhoneNumberInput Components**: Added comprehensive rating component supporting both star mode (cumulative, fractional) and sentiment mode (single-select emoji ratings) with full keyboard navigation and ARIA compliance. Introduced international PhoneNumberInput with searchable country selector, flag icons, E.164 validation, and WCAG 2.1 AA accessibility compliance.

  **Design Tokens & WCAG AAA Compliance**: Implemented comprehensive design tokens system with Tailwind CSS v4 integration, WCAG AAA color variables with `--opacity-*` prefix, multi-theme support (light, dark, high-contrast, high-contrast-dark), and sidebar color variables fixes. Updated all components in Storybook for accessibility compliance and optimized ReactUI package build with multi-format output (CJS + ESM) for improved tree-shaking.

- d3ecd11: Add custom icon support for ThemeProvider components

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

## 1.0.1

### Patch Changes

- Updated dependencies
- Updated dependencies [4a6c14d]
  - @c4/design-tokens@1.0.0
  - @c4/shad-icons@1.2.0

## 1.0.0

### Major Changes

- 4120e7c: # 🏗️ Architectural Overhaul: Component Variants Separation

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

  ***

  This update makes the C4 Design System more modular, performant, and maintainable for all users.

- f0caea3: ### Minor Changes
  - Added Phase 2 components to @c4/reactui with advanced variants and pro versions
    - **Core Components**: alert-dialog, aspect-ratio, carousel, chart, command, context-menu, drawer, empty, field, item, kbd, menubar, resizable, scroll-area, separator, sidebar, skeleton, slider, sortable, toggle, toggle-group, popover, textarea, sheet

  ### Change

  Variant-based components have been separated into a dedicated package (`components-variants`) and are now consumed at the application level via the CLI.

  ### Impact
  - Applications include only the variants they actually use.
  - Unused variants remain in the repository and do not affect the core bundle size, resulting in a leaner and more efficient build.
    - **Pro Components**: avatar-pro, calendar-pro, colorPicker-pro, combobox-pro, confetti-pro, copy-button-pro, label-pro, pagination-pro, password-pro, payment-card-pro, rating-pro, sidebar-pro, tour-pro
    - All Phase 2 components.
    - Pro components are those which are added in a serpate package
    - Full Storybook documentation with interactive stories and usage examples
    - Custom variants and additional component features in active development
    - WCAG AAA color variables added with prefix --opacity-\*.
    - Storybook level updates in all component to make it complience with WCAG and desgin review.
    - Core components updates to meet the AA color starandards.
    - Icons are updated
    - reactui package build optimized and treeshaking handled.

### Minor Changes

- 459971a: feat(variants): add ComboboxPro with advanced multi-select features

  # ComboboxPro Component

  A comprehensive multi-select combobox component with advanced features including animations, responsive design, and rich customization options.

  ## Features

  ### Multi-Select with Visual Feedback
  - Badge-based display of selected items
  - Configurable max count display (remaining items shown as "+N more")
  - Individual badge removal with X button
  - Clear all functionality
  - "Select All" option with visual checkbox

  ### Avatar & Icon Support
  - Display avatar images with selected items
  - Icon component support
  - Custom avatar/icon per option
  - Automatic fallback handling

  ### Advanced Animations
  - Badge animations (bounce, pulse, wiggle, fade, slide)
  - Popover animations (scale, slide, fade, flip)
  - Option hover animations (highlight, scale, glow)
  - Configurable duration and delay
  - Toggle animation on/off with wand icon

  ### Search & Filter
  - Built-in search functionality
  - Real-time filtering across options
  - Custom empty state message
  - Searchable can be disabled
  - Screen reader announcements for search results

  ### Grouping
  - Organize options into categories
  - Visual group headers
  - Maintains groups during search
  - Group-based filtering

  ### Responsive Design
  - Mobile-optimized popover (95vw width, proper touch scrolling)
  - Tablet and desktop configurations
  - Per-device maxCount, hideIcons, compactMode settings
  - Auto-adjusting layout (single-line or wrap)
  - Collision detection and padding for mobile

  ### Customization
  - Style variants (default, secondary, destructive, inverted)
  - Custom badge colors and gradients per option
  - Icon color customization
  - Auto-size or fixed-width modes
  - Min/max width constraints
  - Custom popover className

  ### Advanced Features
  - Imperative ref methods (reset, getSelectedValues, setSelectedValues, clear, focus)
  - Duplicate option detection and auto-deduplication
  - Reset on defaultValue change (React Hook Form compatible)
  - Close on select option
  - Disabled state support
  - Modal popover option

  ### Accessibility
  - Full keyboard navigation (↑↓ arrows, Enter, Esc, Space)
  - Comprehensive ARIA attributes (role, aria-selected, aria-multiselectable, aria-label)
  - Live region announcements (polite and assertive)
  - Screen reader support for selection changes
  - Focus management with visual indicators
  - Proper labeling and descriptions

  ## API Example

  ```tsx
  // Basic multi-select
  <ComboboxPro
    options={frameworks}
    onValueChange={(values) => console.log(values)}
    placeholder="Select frameworks..."
  />

  // With avatars and icons
  <ComboboxPro
    options={[
      {
        value: 'react',
        label: 'React',
        avatar: 'https://example.com/react.png',
        icon: ReactIcon
      },
      // ...more options
    ]}
    onValueChange={(values) => console.log(values)}
  />

  // Multi-select with animations
  <ComboboxPro
    options={languages}
    onValueChange={(values) => console.log(values)}
    animation={0.5}
    animationConfig={{
      badgeAnimation: 'bounce',
      popoverAnimation: 'scale',
      optionHoverAnimation: 'highlight',
      duration: 0.3,
      delay: 0.1
    }}
  />

  // Responsive with custom config
  <ComboboxPro
    options={items}
    responsive={{
      mobile: { maxCount: 2, compactMode: true },
      tablet: { maxCount: 4 },
      desktop: { maxCount: 6 }
    }}
    onValueChange={(values) => console.log(values)}
  />

  // With groups
  <ComboboxPro
    options={[
      {
        heading: 'Frontend',
        options: [
          { value: 'react', label: 'React' },
          { value: 'vue', label: 'Vue' }
        ]
      },
      {
        heading: 'Backend',
        options: [
          { value: 'node', label: 'Node.js' },
          { value: 'python', label: 'Python' }
        ]
      }
    ]}
    onValueChange={(values) => console.log(values)}
  />

  // With imperative ref methods
  const comboboxRef = useRef<ComboboxProRef>(null);

  <ComboboxPro
    ref={comboboxRef}
    options={items}
    onValueChange={(values) => console.log(values)}
  />

  // Later use: comboboxRef.current?.reset()
  // comboboxRef.current?.setSelectedValues(['value1', 'value2'])
  // comboboxRef.current?.clear()
  // comboboxRef.current?.focus()
  ```

  ## Component Structure
  - Source: `packages/component-variants/components/combobox/combobox-pro.tsx`
  - Synced: `packages/reactui/src/components/variants/combobox/combobox-pro.tsx`
  - Stories: `packages/reactui/src/stories/Components/Variants/combobox/ComboboxPro.stories.tsx`
  - Docs: `packages/reactui/src/stories/Components/Variants/combobox/ComboboxPro-docs.mdx`

  ## Key Props

  ### Core Props
  - `options`: Array of options or groups to display
  - `onValueChange`: Callback with selected values array
  - `defaultValue`: Initial selected values
  - `placeholder`: Trigger placeholder text
  - `variant`: Style variant (default, secondary, destructive, inverted)

  ### Display Props
  - `maxCount`: Max badges to display (default: 3, remaining shown as "+N more")
  - `autoSize`: Auto-grow/shrink with content
  - `singleLine`: Badges in single line with horizontal scroll
  - `minWidth` / `maxWidth`: Size constraints

  ### Animation Props
  - `animation`: Duration in seconds for effects
  - `animationConfig`: Detailed animation settings (badge, popover, hover)

  ### Feature Toggles
  - `searchable`: Enable/disable search (default: true)
  - `hideSelectAll`: Hide "Select All" option
  - `modalPopover`: Modal behavior for popover
  - `disabled`: Disable component
  - `closeOnSelect`: Auto-close after selection

  ### Responsive Props
  - `responsive`: Boolean or object with mobile/tablet/desktop configs
    - `maxCount`: Per-device badge limit
    - `hideIcons`: Hide icons on specific devices
    - `compactMode`: Compact styling

  ### Advanced Props
  - `deduplicateOptions`: Auto-remove duplicate values
  - `resetOnDefaultValueChange`: Reset on defaultValue change (for forms)
  - `emptyIndicator`: Custom empty state content
  - `popoverClassName`: Custom popover styles

  ## Use Cases
  - Multi-tag/category selection
  - Team member selection with avatars
  - Framework/language/tool selection
  - Filter selections with visual feedback
  - Form inputs requiring multiple selections
  - Responsive multi-select needs
  - Animated, interactive selections

- db61b0f: Add CopyButtonPro component variant

  ## New Component: CopyButtonPro

  Added an enhanced copy-to-clipboard button component with the following features:

  ### Features
  - **One-Click Copy**: Automatic clipboard API integration with visual feedback
  - **State Management**: Smooth transition from "Copy" to "Copied" with icon change (Copy → Check)
  - **Size Variants**: Support for xs, sm, md, lg sizes with proportional icon scaling
  - **Icon Positioning**: Configurable icon placement at start or end of label
  - **Flexible Styling**: Custom colors for icon and text, customizable gap spacing
  - **Button Variants**: Support for all shadcn/ui button variants (default, destructive, outline, secondary, ghost, link)
  - **Callbacks**: `onCopySuccess` and `onCopyError` event handlers
  - **Accessibility**: Proper ARIA labels and keyboard navigation support
  - **TypeScript**: Full type safety with comprehensive prop interfaces

  ### API

  ```tsx
  <CopyButtonPro
    textToCopy="npm install @c4/reactui"
    label="Copy"
    copiedLabel="Copied"
    size="md"
    iconPosition="end"
    gap="md"
    copiedDuration={2000}
    variant="default"
    onCopySuccess={() => console.log("Copied!")}
  />
  ```

  ### Use Cases
  - Code snippet copy buttons
  - Inline text copying (email, API keys, URLs)
  - Documentation copy examples
  - Form field value copying
  - Configuration data copying

  ### Documentation
  - Complete Storybook stories with multiple examples
  - MDX documentation with usage guide
  - Real-world implementation examples
  - TypeScript type definitions

- 4a6c14d: Add FeedbackButton component story with enhanced sentiment rating
  - Added FeedbackButton story demonstrating feedback collection with sentiment emoji ratings
  - Utilizes Rating component in sentiment mode with custom emoji shapes (Angry, Frown, Meh, Smile)
  - Implemented popover-based feedback widget combining textarea and rating interaction
  - Features `isShapedItem` prop for enhanced visual feedback with padding and selected state styling
  - Supports `selectedClassName` and `itemPadding` props for customizing selected item appearance
  - Includes customizable color classes via `shapeClassFilled` and `shapeClassEmpty`

  **New Props:**
  - `isShapedItem`: Boolean to enable padding and selected state visual feedback for sentiment items
  - `selectedClassName`: Custom className for selected sentiment item (defaults to "bg-accent rounded-lg")
  - `itemPadding`: Custom padding class for rating items (defaults to "p-2")

- 25eec4b: feat(rating): introduce accessible Rating component (star & sentiment modes)

  Adds new `Rating` and `RatingItem` components providing:
  - Star (cumulative, fractional display) & Sentiment (single-select) modes
  - Full keyboard support: Arrow keys, Home/End, Space/Enter (select), Delete/Backspace (clear in star mode)
  - Hover preview (fractional display when hovering in star mode)
  - Custom shapes via `shape` prop or child `RatingItem shape={Icon}`
  - Tooltip integration example (wrapping items with `TooltipTrigger asChild`)
  - Enhanced sentiment mode with `isShapedItem`, `selectedClassName`, and `itemPadding` props for visual feedback
  - Comprehensive Storybook: playground, sizes, editable, custom shape, controlled, accessibility, sentiment icons, sentiment icons with tooltips

  No breaking changes; existing exports unaffected.

  **New Props:**
  - `isShapedItem`: Boolean to enable padding and selected state visual feedback for sentiment items
  - `selectedClassName`: Custom className for selected sentiment item (defaults to "bg-accent rounded-lg")
  - `itemPadding`: Custom padding class for rating items (defaults to "p-2")
  - `shapeClassEmpty`: Custom className for empty/unselected shape icons
  - `shapeClassFilled`: Custom className for filled/selected shape icons

  Keyboard: Arrows/Home/End navigate; Space/Enter select; Delete clears (star mode). Uses radiogroup semantics when editable.

- 18a35b0: Add TourPro component variant

  ## New Component: TourPro

  Added an interactive product tour component with the following features:

  ### Features
  - **Step-by-Step Guidance**: Sequential walkthrough of product features with automatic positioning
  - **Smart Positioning**: Intelligent placement around target elements with collision detection
  - **Overlay Management**: Configurable backdrop overlay with customizable opacity and blur
  - **Navigation Controls**: Built-in next/previous/skip navigation with keyboard support
  - **Progress Tracking**: Visual step indicators with current step highlighting
  - **Spotlight Effect**: Optional element highlighting with customizable spotlight styles
  - **Flexible Content**: Support for titles, descriptions, images, and custom content per step
  - **Event Callbacks**: Comprehensive lifecycle hooks (onStart, onComplete, onSkip, onStepChange)
  - **Responsive Design**: Mobile-friendly with adaptive positioning and touch support
  - **Animation Options**: Smooth transitions between steps with customizable animation timing
  - **Accessibility**: Full ARIA support, keyboard navigation, and focus management
  - **TypeScript**: Complete type safety with detailed prop interfaces

  ### Use Cases
  - Product onboarding flows
  - Feature announcements and highlights
  - Guided tutorials and walkthroughs
  - Interactive help systems
  - New user orientation
  - Feature discovery experiences

  ### Documentation
  - Complete Storybook stories with multiple tour scenarios
  - MDX documentation with usage guide and best practices
  - Real-world implementation examples
  - TypeScript type definitions with detailed comments

- 4120e7c: **New Component: FileTree**

  Added a modular, composable FileTree component inspired by Magic UI's design but adapted for shadcn/ui principles and C4 design system standards.

  ## Features
  - **Modular Architecture**: Tree, Folder, and File components that can be composed flexibly
  - **Accessibility First**: Full keyboard navigation, screen reader support, and ARIA attributes
  - **Selection Management**: Controlled and uncontrolled selection states with callbacks
  - **Expansion Control**: Expandable/collapsible folder states with visual indicators
  - **Custom Icons**: Support for custom file and folder icons via props
  - **Theme Integration**: Automatic theming with CSS variables and Tailwind classes
  - **TypeScript Support**: Comprehensive type definitions and JSDoc documentation

  ## API Components
  - **Tree**: Root container managing global state and providing context
  - **Folder**: Expandable container with chevron indicators and nesting support
  - **File**: Individual selectable items with proper keyboard interaction

  ## Usage

  ```tsx
  import { File, Folder, Tree } from "@c4/reactui";

  <Tree initialSelectedId="file-1" initialExpandedItems={["folder-1"]}>
    <Folder element="src" value="folder-1">
      <File value="file-1">
        <p>component.tsx</p>
      </File>
    </Folder>
  </Tree>;
  ```

  ## Technical Implementation
  - Built with shadcn/ui patterns using forwardRef and proper React conventions
  - Uses class-variance-authority (CVA) for variant management
  - Implements sb-unstyled classes for Storybook compatibility
  - Context-based state management for selection and expansion
  - Keyboard navigation with Arrow keys, Enter, and Space support
  - Responsive design with mobile-first approach

### Patch Changes

- Updated dependencies [4a6c14d]
- Updated dependencies [10ee8e5]
  - @c4/shad-icons@1.1.0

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
