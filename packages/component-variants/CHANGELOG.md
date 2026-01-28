# @c4/component-variants

## 2.0.1

### Patch Changes

- b9a47fa: Update React dependencies and standardize versions across monorepo

  ### apps/demo

  - Update React from 19.0.0 to 19.2.1 for improved performance and bug fixes
  - Update Next.js from 15.4.7 to 15.5.9 with latest features and improvements
  - Optimize dependency versions across the monorepo for better compatibility
  - Security and performance fixes

  ### apps/storybook

  - Standardize React version to 19.2.1 across all packages
  - Downgrade Next.js from 16.1.1 to 15.5.9 for better stability and compatibility with monorepo
  - Align dependency versions for consistent behavior across development environments
  - Security and performance fixes

  ### packages/design-tokens

  - Update React dependencies from 19.2.0 to 19.2.1 for latest bug fixes and improvements
  - Maintain consistency with monorepo-wide dependency versions
  - Security and performance fixes

  ### packages/component-variants

  - Update peer dependency requirements to React >=19.0.0 for better version flexibility
  - Ensure compatibility with latest React 19.x releases
  - Align with monorepo-wide dependency standardization

  ### packages/internal

  - Update peer dependency requirements from "^18.0.0 || ^19.0.0" to ">=19.0.0"
  - Simplify React version requirements while maintaining compatibility
  - Standardize dependency management across the monorepo

  ### packages/shad-icons

  - Update peer dependency requirements from ">=18" to ">=19.0.0" for React and React DOM
  - Clarify minimum supported React version alignment with React 19
  - Improve dependency version specification for better package management
  - Security and performance fixes

## 2.0.0

### Major Changes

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

### Patch Changes

- ef5ec16: Build improvements: Exclude test files from package distribution
  - Test files (_.test.ts, _.test.tsx, _.spec.ts, _.spec.tsx) are now excluded from the compiled output
  - Reduces package size by removing development-only files
  - No breaking changes or API modifications
  - Consumers no longer receive unnecessary test files in node_modules

## 1.1.0

### Minor Changes

- fa0242c: Developed a new component named CalendarPro/CalendarWithPresets, which extends the functionality of the Calendar component by adding enhanced preset features.
- # Recent Enhancements & Improvements

  **Dynamic Icon Rendering with ShadIconComponent**: Introduced new `ShadIconComponent` that supports both custom SVG icons from JSON and automatic fallback to lucide-react DynamicIcon. Component checks `lucide-icons-data.json` first for custom icon paths, then falls back to lucide-react, with full TypeScript typing and forwardRef support.

  **Architectural Separation for Better Performance**: Separated extended shadcn component variations into dedicated `@c4/component-variants` package, allowing developers to install only needed components via CLI. This significantly reduces bundle size and improves build optimization with tree-shaking support.

  **Advanced Pro Components Suite**: Introduced ComboboxPro with multi-select badge display, avatar/icon support, and advanced animations; CopyButtonPro with one-click clipboard integration and visual state transitions; TourPro for interactive product walkthroughs with smart positioning and collision detection; and FileTree component with modular Tree, Folder, and File composition, full keyboard navigation, and screen reader support.

  **Enhanced Rating & PhoneNumberInput Components**: Added comprehensive rating component supporting both star mode (cumulative, fractional) and sentiment mode (single-select emoji ratings) with full keyboard navigation and ARIA compliance. Introduced international PhoneNumberInput with searchable country selector, flag icons, E.164 validation, and WCAG 2.1 AA accessibility compliance.

  **Design Tokens & WCAG AAA Compliance**: Implemented comprehensive design tokens system with Tailwind CSS v4 integration, WCAG AAA color variables with `--opacity-*` prefix, multi-theme support (light, dark, high-contrast, high-contrast-dark), and sidebar color variables fixes. Updated all components in Storybook for accessibility compliance and optimized ReactUI package build with multi-format output (CJS + ESM) for improved tree-shaking.

## 1.0.1

### Patch Changes

- Updated dependencies [4a6c14d]
  - @c4/shad-icons@1.2.0
  - @c4/reactui@1.0.1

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

### Patch Changes

- Updated dependencies [459971a]
- Updated dependencies [db61b0f]
- Updated dependencies [4a6c14d]
- Updated dependencies [25eec4b]
- Updated dependencies [18a35b0]
- Updated dependencies [4120e7c]
- Updated dependencies [4120e7c]
- Updated dependencies [f0caea3]
- Updated dependencies [4a6c14d]
- Updated dependencies [10ee8e5]
  - @c4/reactui@1.0.0
  - @c4/shad-icons@1.1.0
