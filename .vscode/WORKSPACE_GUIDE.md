# 🛠️ Workspace Developer Guide

## 🚀 Quick Start Commands

### Ultra-Fast Shortcuts
- `Ctrl+Shift+D` → Start development  
- `Ctrl+Shift+B` → Build everything
- `Ctrl+Alt+D` → Demo app only
- `Ctrl+Alt+W` → Watch mode (components + demo)
- `Ctrl+Alt+S` → Start Storybook

### Command Scripts
```bash
# Super short commands
pnpm demo      # Start demo app
pnpm watch     # Start everything with hot reload
pnpm build     # Build all packages

# Standard commands  
pnpm dev:demo         # Demo app development
pnpm dev:components   # Components development  
pnpm dev:watch        # Both with hot reload
```

## 📁 Workspace Structure

```
c4-monorepo/
├── 📦 packages/
│   └── react-components/     # @component4/react-components
├── 🎨 apps/
│   └── demo/                 # Demo application
├── 🔧 .vscode/              # VS Code settings
└── 📋 Configuration files
```

## 🎯 VS Code Features

### Sidebar Panels
- **NPM Scripts** → Click to run any script
- **Dependencies** → Manage package versions  
- **File Explorer** → Organized with nesting

### Code Intelligence
- ✅ Auto-imports from workspace packages
- ✅ TypeScript intellisense across packages
- ✅ Version lens in package.json files
- ✅ Turborepo integration

### Snippets
- `rcp` → React component with props
- `mpi` → Import from @component4/react-components  
- `pnpm` → Add pnpm script
- `turbo` → Add turbo task

## 🔧 Configuration Files

### Performance Optimized
- File watching excludes `node_modules`, `dist`, `.next`
- Search excludes build directories
- Auto-format on save with ESLint

### Monorepo Ready
- PNPM package manager configured
- Multi-root workspace setup
- Turborepo task integration
- Cross-package TypeScript support

## 🎨 UI Customizations

### Color Theme
- **Title Bar:** Blue (`#2563eb`)
- **Status Bar:** Dark blue (`#1e40af`)
- **Brackets:** Color-coded pairs

### File Nesting
- `package.json` groups lock files
- `tsconfig.json` groups related configs
- `README.md` groups documentation

## 🐛 Debugging

Available debug configurations:
- **🎨 Debug Demo App** → Debug Next.js app
- **📦 Debug Components Build** → Debug component build
- **🚀 Debug Full Build** → Debug entire monorepo

## 📦 Extensions Used

- **Monorepo Workspace** → Multi-root support
- **Turborepo LSP** → Turbo integration  
- **NPM** → Dependency management
- **PNPM** → Package manager commands
- **Version Lens** → Version indicators
- **TypeScript Importer** → Auto-imports

## 🎯 Tips & Tricks

### Fastest Development
1. Use `Ctrl+Shift+D` to start development
2. Use NPM Scripts sidebar for one-click runs
3. Type `mpi` for quick component imports
4. File nesting keeps workspace clean

### Performance
- Files auto-save on focus change
- Git auto-fetch enabled
- Optimized file watching
- Smart commit enabled

## 🚨 Troubleshooting

### Build Issues
```bash
pnpm reset    # Clean & reinstall
pnpm clean    # Clear caches only
```

### Import Issues
- Check TypeScript auto-import settings
- Verify package is built: `pnpm build:components`
- Restart TypeScript server: `Ctrl+Shift+P` → "Restart TS Server"

---
*This workspace is optimized for maximum developer productivity! 🚀*