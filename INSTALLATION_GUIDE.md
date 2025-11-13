# 🚀 C4 Component Variants - Installation Guide

A professional CLI tool for installing extended component variations for the C4 Design System.

## 📦 What's Included

- **@c4/cli** - Command-line tool for component installation
- **@c4/component-variants** - 5 production-ready component variants
- Seamless integration with existing React projects
- Zero bundle impact on core design system

---

## ⚙️ Registry Configuration (Required First Step)

The @c4 packages are hosted on a private registry. Configure your NPM settings before installation:

### Option 1: Global NPM Configuration (Recommended)
```bash
# Configure private registry for @c4 scope
npm config set @c4:registry https://artifacts-local.i2cinc.com/repository/dd-npm-private/

# Set authentication token
npm config set //artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken NpmToken.945d27da-49a1-34da-99f2-ab9274372824
```

### Option 2: Project-level .npmrc File
Create `.npmrc` in your project root:
```
# Public packages
registry=https://registry.npmjs.org/

# Private @c4 packages
@c4:registry=https://artifacts-local.i2cinc.com/repository/dd-npm-private/
//artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken=NpmToken.945d27da-49a1-34da-99f2-ab9274372824

# Security
strict-ssl=true
```

---

## 🎯 Quick Start

### 1. Configure Private Registry (Required)
```bash
# Configure @c4 scope for private registry
npm config set @c4:registry https://artifacts-local.i2cinc.com/repository/dd-npm-private/
npm config set //artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken NpmToken.945d27da-49a1-34da-99f2-ab9274372824
```

### 2. Install the CLI

```bash
# Install globally (recommended)
npm install -g @c4/cli

# Or use with npx (no installation)
npx @c4/cli --help
```

### 3. Initialize in Your Project

```bash
cd your-react-project
c4 init
```

This creates a `c4.json` configuration file with your project settings.

### 4. Install Core Dependencies

```bash
# Install core design system and component variants package
# Note: Use @latest to ensure version compatibility
npm install @c4/reactui@latest @c4/component-variants@latest react react-dom clsx tailwind-merge
```

**Note**: For private registries, the CLI requires `@c4/component-variants` to be installed locally to access the component registry. Using `@latest` ensures compatible versions.

### 5. Browse Available Components

```bash
c4 list
```

### 6. Install Component Variants

```bash
c4 add button-duplicate
c4 add alert-with-avatar
c4 add card-pricing
```

---

## 📋 Available Components

| Component | Description | Category |
|-----------|-------------|----------|
| `button-duplicate` | Copy/duplicate button with customizable icon | Button |
| `button-loading` | Button with loading state and spinner | Button |
| `alert-with-avatar` | Alert with user avatar for notifications | Alert |
| `alert-with-actions` | Alert with built-in action buttons | Alert |
| `card-pricing` | Pricing card with features and CTA | Card |

---

## 💻 CLI Commands

### `c4 init`
Initialize C4 configuration in your project
```bash
c4 init
# Creates c4.json with your preferences
```

### `c4 list`
Show all available component variants
```bash
c4 list
# Displays categorized components with descriptions
```

### `c4 add <component>`
Install a specific component variant
```bash
c4 add button-duplicate
c4 add alert-with-avatar --yes  # Skip confirmations
c4 add card-pricing --overwrite # Replace existing file
```

### `c4 search <query>`
Search for components by name or description
```bash
c4 search button
c4 search pricing
c4 search alert
```

---

## 🛠️ Usage Examples

### Button Duplicate
```tsx
import { ButtonDuplicate } from '@/components/button-duplicate';
import { Download, Copy } from 'lucide-react';

function MyComponent() {
  return (
    <div>
      {/* Basic usage */}
      <ButtonDuplicate />
      
      {/* With custom icon and text */}
      <ButtonDuplicate icon={Download}>
        Download Copy
      </ButtonDuplicate>
      
      {/* Different variants */}
      <ButtonDuplicate variant="secondary" size="sm">
        Small Duplicate
      </ButtonDuplicate>
    </div>
  );
}
```

### Alert with Avatar
```tsx
import { AlertWithAvatar } from '@/components/alert-with-avatar';

function MyComponent() {
  return (
    <AlertWithAvatar
      title="Sara replied to your comment"
      description="Check out her response on the design feedback thread."
      avatarSrc="https://example.com/sara.jpg"
      avatarFallback="SR"
      avatarAlt="Sara Richards"
    />
  );
}
```

### Card Pricing
```tsx
import { CardPricing } from '@/components/card-pricing';

function MyComponent() {
  return (
    <CardPricing
      title="Professional"
      description="Perfect for growing teams"
      price="$29"
      period="/month"
      features={[
        { name: "Up to 10 team members", included: true },
        { name: "Advanced analytics", included: true, highlight: true },
        { name: "Priority support", included: true },
        { name: "Custom integrations", included: false }
      ]}
      popular={true}
      ctaText="Get Started"
      onCtaClick={() => console.log('Subscribe clicked')}
    />
  );
}
```

---

## 📁 Project Structure

After installation, your components will be organized like this:

```
your-project/
├── c4.json                 # C4 configuration
├── src/
│   ├── components/
│   │   ├── button-duplicate.tsx
│   │   ├── alert-with-avatar.tsx
│   │   └── card-pricing.tsx
│   └── lib/
│       └── utils.ts         # Required utility functions
└── package.json
```

---

## ⚙️ Configuration

The `c4.json` file controls how components are installed:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib"
  }
}
```

---

## 🔧 Troubleshooting

### Common Issues

**Q: "Command not found: c4"**
```bash
# Configure registry first, then install CLI globally
npm config set @c4:registry https://artifacts-local.i2cinc.com/repository/dd-npm-private/
npm config set //artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken NpmToken.945d27da-49a1-34da-99f2-ab9274372824
npm install -g @c4/cli

# Or use with npx
npx @c4/cli list
```

**Q: "401 Unauthorized" or "404 Not Found" for @c4 packages**
```bash
# Verify registry configuration
npm config get @c4:registry
# Should show: https://artifacts-local.i2cinc.com/repository/dd-npm-private/

# Verify authentication
npm config get //artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken
# Should show your token

# Test access
npm view @c4/cli
```

**Q: "ERESOLVE unable to resolve dependency tree" for @c4/component-variants**
```bash
# Option 1: Update @c4/reactui to latest version (recommended)
npm install @c4/reactui@latest @c4/component-variants

# Option 2: Force install with legacy peer deps (if updating reactui is not possible)
npm install @c4/component-variants --legacy-peer-deps

# Option 3: Use exact version compatibility
npm install @c4/reactui@^0.2.0 @c4/component-variants
```

**Q: "Registry not accessible" or "Registry not found locally" errors**
```bash
# The CLI requires @c4/component-variants to be installed locally for private registries
npm install @c4/component-variants

# Then try again
c4 list
```

**Q: "Module not found: @c4/reactui"**
```bash
# Install the core design system from private registry
npm install @c4/reactui
```

**Q: "Module not found: @/components"**
- Ensure your TypeScript/bundler supports path aliases
- Check your `tsconfig.json` or `vite.config.js` for proper alias configuration

**Q: "Component already exists"**
```bash
# Use --overwrite flag to replace existing files
c4 add button-duplicate --overwrite
```

### Registry Issues

**Q: "Certificate errors" or SSL issues**
```bash
# Verify SSL configuration
npm config get strict-ssl
# Should be true

# If you have corporate firewall issues, contact your IT administrator
```

**Q: "Token expired" errors**
```bash
# Contact your administrator for a new authentication token
# Update the token in your configuration:
npm config set //artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken YOUR_NEW_TOKEN
```

### Path Aliases Setup

For **Vite** projects:
```js
// vite.config.js
export default {
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}
```

For **Next.js** projects:
```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## 🔗 Resources

- **CLI Package**: [@c4/cli](https://artifacts-local.i2cinc.com/repository/dd-npm-private/-/web/detail/@c4/cli)
- **Components Package**: [@c4/component-variants](https://artifacts-local.i2cinc.com/repository/dd-npm-private/-/web/detail/@c4/component-variants)
- **Core Design System**: [@c4/reactui](https://artifacts-local.i2cinc.com/repository/dd-npm-private/-/web/detail/@c4/reactui)
- **GitHub Repository**: [i2c-dsm-monorepo](https://github.com/i2c-org/i2c-dsm-monorepo)
- **Private Registry**: [I2C NPM Registry](https://artifacts-local.i2cinc.com/repository/dd-npm-private/)

---

## 🆕 Updates

To get the latest component variants:

```bash
# Update the CLI
npm update -g @c4/cli

# Check for new components
c4 list
```

Component variants are automatically updated when you run `c4 add` commands.

---

## 💡 Contributing

Found a bug or want to contribute a new component variant? 

1. Fork the repository
2. Create your component in `packages/component-variants/components/`
3. Add it to the registry with `npm run build`
4. Submit a pull request

---

**Built with ❤️ for the React community**