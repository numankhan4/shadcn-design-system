# Demo App Architecture

## Overview
This demo application showcases the C4 Design System with a modular, developer-friendly architecture. The app is organized into distinct features for components, themes, and icons, making it easy for developers to work on specific areas.

## Directory Structure

```
apps/demo/
├── src/
│   ├── features/              # Feature-specific modules
│   │   ├── components/        # ReactUI Components playground
│   │   ├── icons/             # Icon system showcase
│   │   └── themes/            # Theme system and customization
│   ├── shared/                # Shared utilities and components
│   │   ├── components/        # Reusable UI components
│   │   ├── hooks/             # Custom React hooks
│   │   └── utils/             # Utility functions
│   └── app/                   # Next.js App Router
├── components/                # Legacy components (to be migrated)
└── [other config files]
```

## Architecture Principles

### 1. **Feature-Based Organization**
- Each major feature (components, icons, themes) has its own directory
- Self-contained modules with their own components, hooks, and utilities
- Clear separation of concerns

### 2. **Shared Resources**
- Common components, hooks, and utilities in `src/shared/`
- Reusable across all features
- Prevents code duplication

### 3. **Developer Experience**
- Clear documentation and examples
- Easy-to-find code organization
- Consistent patterns across features

## Feature Modules

### Components Feature (`src/features/components/`)
- Interactive component playground
- Live code examples
- Props documentation
- Usage guidelines

### Icons Feature (`src/features/icons/`)
- Icon browser and search
- Usage examples
- Performance demonstrations
- Customization tools

### Themes Feature (`src/features/themes/`)
- Theme preview and switching
- Color system documentation
- Customization tools
- Design tokens showcase

## Development Guidelines

### Adding New Features
1. Create a new directory under `src/features/`
2. Follow the established pattern with components, hooks, utils
3. Add navigation links in the main layout
4. Include comprehensive documentation

### Working on Existing Features
1. Navigate to the specific feature directory
2. Each feature is self-contained
3. Shared utilities are in `src/shared/`
4. Follow the established naming conventions

### Testing Guidelines
- Feature-specific tests alongside the feature code
- Shared component tests in `src/shared/`
- Integration tests for cross-feature functionality

## Technology Stack
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS + Design System tokens
- **Components**: @c4/reactui package
- **Icons**: @c4/icons package
- **TypeScript**: Full type safety
- **State Management**: React hooks + Context API

## Getting Started
1. Clone the repository
2. Navigate to `apps/demo`
3. Run `pnpm dev` to start development server
4. Open specific feature files to work on that area
5. Changes are automatically reflected in the browser

## Navigation Structure
- **Home**: Overview and quick navigation
- **Components**: ReactUI component playground
- **Icons**: Icon system showcase
- **Themes**: Theme customization and preview
- **Docs**: Development guidelines and API reference