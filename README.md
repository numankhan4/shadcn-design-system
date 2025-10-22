# Component4 Design System

A modern, accessible, and themeable React component library built with **Tailwind CSS**, **Radix UI**, and **TypeScript**.

## 📚 Documentation

**Primary Documentation**: [Interactive Storybook Documentation](http://localhost:6006)
- 🚀 [Getting Started](http://localhost:6006/?path=/docs/introduction-welcome--docs)
- 📖 [Usage Guide](http://localhost:6006/?path=/docs/introduction-usage--docs)
- 🎨 [Design Tokens](http://localhost:6006/?path=/docs/design-tokens-getting-started--docs)
- 🛠️ [Developer Guides](http://localhost:6006/?path=/docs/developer-getting-started--docs)

## Packages & Apps

- **`@c4/design-tokens`**: Core design tokens and theming system
- **`@c4/reactui`**: React component library with Storybook documentation
- **`apps/demo`**: Example Next.js app demonstrating integration and usage

## ⚡ Quick Start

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
pnpm run test             # Run all tests
pnpm run lint             # Lint all packages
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
