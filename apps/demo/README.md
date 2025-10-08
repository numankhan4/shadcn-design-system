# Demo App - C4 Design System

A modular demonstration application for the C4 Design System, showcasing components, icons, themes, and developer tools.

## 🏗️ Architecture Overview

This demo app is built with a **modular, feature-based architecture** that makes it easy for developers to work on specific areas of the design system without affecting others.

### Directory Structure

```
apps/demo/
├── src/                           # New modular architecture
│   ├── features/                  # Feature-specific modules
│   │   ├── components/           # ReactUI Components playground
│   │   │   ├── ComponentBrowser.tsx
│   │   │   ├── PlaygroundControls.tsx
│   │   │   └── index.ts
│   │   ├── icons/                # Icon system showcase
│   │   │   ├── IconBrowser.tsx   ✅ Implemented
│   │   │   ├── IconUsageGuide.tsx
│   │   │   └── index.ts
│   │   └── themes/               # Theme system and customization
│   │       ├── ThemePreview.tsx
│   │       ├── ColorPicker.tsx
│   │       └── index.ts
│   └── shared/                   # Shared utilities and components
│       ├── components/           # Reusable UI components ✅ Implemented
│       │   ├── CodeBlock.tsx
│       │   ├── Search.tsx
│       │   ├── Layout.tsx
│       │   ├── MainNavigation.tsx
│       │   └── index.ts
│       ├── hooks/                # Custom React hooks ✅ Implemented
│       │   └── index.ts
│       └── utils/                # Utility functions ✅ Implemented
│           ├── navigation.ts
│           └── helpers.ts
├── app/                          # Next.js App Router ✅ Updated
│   ├── components/page.tsx       # Component playground route
│   ├── icons/page.tsx           # Icon showcase route ✅ Implemented
│   ├── themes/page.tsx          # Theme system route
│   ├── docs/page.tsx            # Documentation route
│   ├── layout.tsx               # Root layout ✅ Updated
│   └── page.tsx                 # Homepage ✅ Redesigned
├── components/                   # Legacy components (to be migrated)
│   └── showcase/
└── [config files]
```

## 🚀 Getting Started

### Development

```bash
# Start the demo app
cd apps/demo
pnpm dev

# Or run from monorepo root
pnpm run dev --filter=demo
```

### Key Features

- **🔍 Icon Browser**: Search and explore 990+ icons with live code examples
- **🎨 Component Playground**: Interactive demos of all ReactUI components
- **🌈 Theme System**: Live theme preview and customization tools
- **📚 Documentation**: Developer guides and API reference
- **⚡ Performance**: Optimized with tree-shaking and lazy loading
- **♿ Accessibility**: Full keyboard navigation and screen reader support

## 🎯 Development Guidelines

### Working on Features

Each feature is self-contained in its own directory under `src/features/`. To work on a specific area:

1. **Icons Feature** (`src/features/icons/`):
   - Icon browser and search functionality
   - Usage examples and code generation
   - Performance demonstrations

2. **Components Feature** (`src/features/components/`):
   - Interactive component playground
   - Props documentation and controls
   - Live code examples

3. **Themes Feature** (`src/features/themes/`):
   - Theme preview and switching
   - Color customization tools
   - Design token documentation

### Adding New Features

1. Create a new directory under `src/features/`
2. Follow the established pattern:
   ```
   src/features/your-feature/
   ├── YourFeatureMain.tsx
   ├── YourFeatureComponent.tsx
   ├── hooks.ts (if needed)
   ├── utils.ts (if needed)
   └── index.ts
   ```
3. Add navigation links in `src/shared/utils/navigation.ts`
4. Create route page in `app/your-feature/page.tsx`
5. Update this README

### Shared Resources

- **Components** (`src/shared/components/`): Reusable UI components used across features
- **Hooks** (`src/shared/hooks/`): Custom React hooks for common functionality
- **Utils** (`src/shared/utils/`): Helper functions and utilities

### Code Standards

- **TypeScript**: Full type safety required
- **Components**: Use functional components with hooks
- **Styling**: Tailwind CSS with design system tokens
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Optimize for bundle size and runtime performance

## 🔧 Technical Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Design System tokens
- **Components**: @c4/reactui package
- **Icons**: @c4/icons package (990+ icons)
- **State**: React hooks + Context API (no external state library)
- **Build**: Turbo (monorepo build system)

## 📊 Current Status

### ✅ Completed
- [x] Modular architecture setup
- [x] Core infrastructure (navigation, layout, shared components)
- [x] Icon browser with search and filters
- [x] Updated homepage with feature overview
- [x] Documentation structure

### 🚧 In Progress
- [ ] Component playground implementation
- [ ] Theme system and customization tools
- [ ] Performance optimization features
- [ ] Comprehensive documentation

### 📋 Planned
- [ ] Advanced search and filtering
- [ ] Code playground with live editing
- [ ] Export and sharing functionality
- [ ] Analytics and usage tracking
- [ ] Mobile-optimized interface

## 🤝 Contributing

### For Developers
1. Pick a feature area that interests you
2. Check the current status and planned work
3. Follow the established patterns and conventions
4. Add tests for new functionality
5. Update documentation

### For Designers
1. Review the theme system in `src/features/themes/`
2. Provide feedback on component demonstrations
3. Help with accessibility and usability improvements
4. Contribute to design token documentation

## 📞 Support

- **Architecture Questions**: Check `ARCHITECTURE.md`
- **API Reference**: Visit `/docs` in the demo app
- **Issues**: Create an issue in the monorepo
- **Development**: Join our development discussions

---

**Built with ❤️ by the C4 Design System team**