# Component4 Design System

A modern, accessible, and themeable React component library built with **Tailwind CSS**, **Radix UI**, and **TypeScript**.

## 📚 Documentation & Installation

**Primary Documentation**: [Interactive Storybook Documentation](http://localhost:6006)
- 🚀 [Getting Started](http://localhost:6006/?path=/docs/introduction-welcome--docs)
- 📖 [Usage Guide](http://localhost:6006/?path=/docs/introduction-usage--docs)
- 🎨 [Design Tokens](http://localhost:6006/?path=/docs/design-tokens-getting-started--docs)
- 🛠️ [Developer Guides](http://localhost:6006/?path=/docs/developer-getting-started--docs)

**Component Variants** (Published NPM Packages):
- 📦 [Installation Guide](./INSTALLATION_GUIDE.md) - Complete setup guide
- ⚡ [Quick Start](./QUICK_START.md) - Get started in 2 minutes
- 🔧 [CLI Guide](./packages/cli/README.md) - Command-line tool
- 🎨 [Components Guide](./packages/component-variants/README.md) - Available variants

## Packages & Apps

- **`@c4/design-tokens`**: Core design tokens and theming system
- **`@c4/reactui`**: React component library with Storybook documentation
- **`@c4/cli`**: 🆕 Command-line tool for installing component variants
- **`@c4/component-variants`**: 🆕 Extended component variations (5 components)
- **`apps/demo`**: Example Next.js app demonstrating integration and usage

## ⚡ Quick Start

### For Component Variants (Recommended)
```bash
# Configure private registry for @c4 packages
npm config set @c4:registry https://artifacts-local.i2cinc.com/repository/dd-npm-private/
npm config set //artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken NpmToken.945d27da-49a1-34da-99f2-ab9274372824

# Install CLI
npm install -g @c4/cli

# Setup in your project
cd your-react-project
c4 init
c4 add button-duplicate
```

### For Core Library

```bash
# 1. Install dependencies
pnpm install

# 2. Build packages
pnpm run build

# 3. Run Storybook (Documentation)
pnpm run dev:storybook
# → http://localhost:6006

# 4. Run demo app
pnpm run dev:demo
# → http://localhost:3000
```

### 🐳 Docker Quick Start (Recommended for Testing)

```powershell
# Quick test with Docker (all services)
docker-compose up all-dev

# Access:
# - Demo: http://localhost:3000
# - Storybook: http://localhost:6006  
# - Icons: http://localhost:5500

# Stop
docker-compose down
```

📖 **Complete Docker Guide**: See [DOCKER_GUIDE.md](DOCKER_GUIDE.md) for detailed Docker documentation.

## 📦 Installation

```bash
# Install the design system
npm install @c4/design-tokens @c4/reactui

# Basic usage
import '@c4/reactui/dist/index.css';
import { Button, ThemeProvider } from '@c4/reactui';
```

## 🏗️ Architecture

```text
i2c-dsm-monorepo/
├── packages/
│   ├── design-tokens/    # 🎨 Core design tokens and theming
│   └── reactui/          # 🧩 React components + Storybook
└── apps/
    └── demo/             # 🖥️ Next.js demo application
```

## 🔧 Development

```bash
# Development modes
pnpm run dev:all          # All services (Storybook + Demo)
pnpm run dev:storybook    # Documentation only
pnpm run dev:demo         # Demo app only

# Building
pnpm run build            # Build all packages
pnpm run typecheck        # TypeScript type checking

# Testing
pnpm test                 # Run all tests (watch mode)
pnpm test:ui              # Interactive test UI
pnpm test:run             # Run tests once (CI mode)
pnpm test:coverage        # Run with coverage reports

# Linting
pnpm run lint             # Lint all packages
```

### 🧪 Testing

The project uses a comprehensive testing strategy:
- **Unit Tests**: Vitest + React Testing Library
- **Visual Tests**: Storybook Test Runner + Playwright
- **Accessibility**: Storybook a11y addon

📖 **Testing Documentation**:
- [Full Testing Guide](./docs/TESTING_GUIDE.md) - Comprehensive testing documentation
- [Quick Reference](./docs/TESTING_QUICK_REFERENCE.md) - Common commands and patterns
- [Implementation Summary](./docs/TESTING_IMPLEMENTATION_SUMMARY.md) - What's configured

```bash
# Quick start
pnpm test                           # Run all tests
pnpm test:coverage                  # With coverage
pnpm --filter storybook test:visual # Visual regression tests
```

## 🚀 Deployment

- **Storybook**: Deployed automatically to documentation site
- **Packages**: Published to private registry via Changesets
- **Demo**: Deployed to staging/production environments

## 📞 Support

- 📖 **Documentation**: Complete guide in [Storybook](http://localhost:6006)
- 🛠️ **Developer Guide**: [Getting Started](http://localhost:6006/?path=/docs/developer-getting-started--docs)  
- 🎨 **Theming**: [Customization Guide](http://localhost:6006/?path=/docs/developer-theming--docs)

---

Built with ❤️ by the Component4 team
