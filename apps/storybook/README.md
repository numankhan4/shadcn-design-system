# Storybook Documentation App

This is the standalone Storybook application for the i2c DSM Monorepo. It provides comprehensive documentation and interactive examples for all components in the `@c4/reactui` design system.

## Overview

This app has been decoupled from the `@c4/reactui` package to:
- Reduce the reactui package size and dependencies
- Enable independent versioning and deployment of documentation
- Improve build performance
- Provide clearer separation of concerns

## Dependencies

The Storybook app depends on:
- `@c4/reactui` - Core UI components
- `@c4/design-tokens` - Design tokens for theming
- `@c4/shad-icons` - Icon library
- Storybook 8.6.14 and related addons

## Directory Structure

```
apps/storybook/
├── .storybook/          # Storybook configuration
│   ├── main.ts          # Main config (stories, addons, vite)
│   ├── preview.ts       # Preview config (decorators, themes)
│   └── manager.ts       # Manager UI customization
├── stories/             # Story files
│   ├── Introduction/    # Getting started, changelog
│   ├── Foundation/      # Typography, colors, grids
│   ├── Components/      # Component stories
│   │   ├── Basic/       # Core UI components
│   │   ├── Custom/      # Custom components
│   │   ├── Variants/    # Extended variant components
│   │   └── hooks/       # Hook demonstrations
│   └── Developer/       # Developer guides
├── components/          # Local components for documentation
│   └── variants/        # Variant components (from component-variants package)
├── scripts/             # Build and utility scripts
│   ├── sync-tokens-to-storybook.js
│   └── generate-component-stats.js
└── package.json         # Dependencies and scripts

```

## Development

### Start Storybook Dev Server
```bash
pnpm storybook
```

This will:
1. Sync design tokens to Storybook manager UI
2. Generate component statistics
3. Start Storybook dev server on port 6006

### Build Static Site
```bash
pnpm storybook:build
```

Output will be in `storybook-static/` directory.

## Scripts

- `storybook` - Start dev server
- `storybook:build` - Build static documentation site
- `storybook:sync-tokens` - Sync design tokens to manager UI
- `generate:component-stats` - Generate component metadata

## Variant Components

Variant components are copied from the `@c4/component-variants` package. They are:
- Used for documentation purposes only
- Not exported from `@c4/reactui`
- Installed by users via the `@c4/cli` tool

Current variants:
- avatar, badge, calendar, color-picker, combobox
- confetti, copy-button, input, label, pagination
- payment-card, rating, sidebar, signature-pro, tour

## Design Token Integration

Design tokens are automatically synced from `@c4/design-tokens` to the Storybook manager UI:
- Tokens are copied from `@c4/design-tokens/dist/tokens.theme.css`
- Synced to `.storybook/static/manager-tokens.css`
- Loaded in manager UI via `manager.ts`

This ensures the Storybook UI uses the same theming as the components.

## Component Stories

Stories are organized by category:
- **Introduction**: Welcome, installation, changelog
- **Foundation**: Design principles, typography, colors
- **Components/Basic**: Core UI components (buttons, inputs, etc.)
- **Components/Custom**: Custom composite components
- **Components/Variants**: Extended component variants
- **Developer**: Architecture, theming, getting started

## Build Pipeline

The Storybook app is part of the monorepo build pipeline:

```
turbo run build
  ├─> @c4/design-tokens#build
  ├─> @c4/reactui#build
  └─> storybook#build  (depends on above)
```

## Deployment

The static Storybook site can be deployed to:
- Static hosting (Netlify, Vercel, S3)
- Internal documentation servers
- Docker containers (via provided Dockerfile)

## Visual Testing

Storybook integrates with Chromatic and Playwright for visual regression testing:
- `test:visual` - Run visual tests against running Storybook
- `test:visual:ci` - Run in CI environment
- `chromatic` - Upload to Chromatic for visual diff

## Notes

- Stories use `@c4/reactui` package imports (not relative paths)
- Variant components use local relative imports
- Component statistics are generated at build time
- Design tokens must be built before Storybook
