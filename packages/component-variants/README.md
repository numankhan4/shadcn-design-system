# @c4/component-variants

Extended component variations for the C4 Design System - installable via CLI.

## Overview

This package contains 5 production-ready component variants that extend the core C4 Design System with enhanced functionality and styling options.

## Components

- **button-duplicate** - Copy/duplicate button with customizable icon
- **button-loading** - Button with loading state and spinner  
- **alert-with-avatar** - Alert component with user avatar
- **alert-with-actions** - Alert component with action buttons
- **card-pricing** - Pricing card with features list and CTA

## Installation

### Via CLI (Recommended)

First configure the private registry:
```bash
npm config set @c4:registry https://artifacts-local.i2cinc.com/repository/dd-npm-private/
npm config set //artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken NpmToken.945d27da-49a1-34da-99f2-ab9274372824
```

Then install and use the CLI:
```bash
npm install -g @c4/cli
c4 add button-duplicate
```

### Manual Installation
```bash
npm install @c4/component-variants
```

Then copy component files from the registry to your project.

## Requirements

- **@c4/reactui** ^0.2.0
- **React** >=18.0.0
- **clsx** ^2.0.0
- **tailwind-merge** ^2.0.0
- **lucide-react** ^0.263.1

## Usage

Components are designed to work seamlessly with the C4 Design System:

```tsx
import { ButtonDuplicate } from '@/components/button-duplicate';
import { AlertWithAvatar } from '@/components/alert-with-avatar';
import { CardPricing } from '@/components/card-pricing';

function MyApp() {
  return (
    <div>
      <ButtonDuplicate />
      <AlertWithAvatar
        title="New message"
        description="You have a new message from John"
        avatarSrc="/avatars/john.jpg"
        avatarFallback="J"
      />
      <CardPricing
        title="Pro Plan"
        price="$29"
        features={[
          { name: "Feature 1", included: true },
          { name: "Feature 2", included: false }
        ]}
      />
    </div>
  );
}
```

## Registry

This package includes a `registry.json` file that contains all component metadata and source code. The CLI tool uses this registry to install components with proper import transformations.

## Development

To add new component variants:

1. Create component in `components/` directory
2. Run `npm run build` to update registry
3. Test installation via CLI

## More Information

See the complete [Installation Guide](../../INSTALLATION_GUIDE.md) for detailed usage examples and setup instructions.

## Installation

First, ensure you have the core design system installed:

```bash
npm install @c4/reactui
```

Then install the CLI tool:

```bash
npm install -g @c4/cli
```

## Usage

Install specific component variants:

```bash
# Install a specific variant
npx @c4/cli add alert-with-avatar

# List available variants
npx @c4/cli list

# Search for variants
npx @c4/cli search alert
```

## Available Variants

### Alert Variants
- `alert-with-avatar` - Alert with user avatar
- `alert-with-actions` - Alert with action buttons
- `alert-notification` - Notification-style alert

### Button Variants
- `button-loading` - Button with loading state
- `button-with-icon` - Button with icon variations
- `button-gradient` - Gradient button styles

### Card Variants
- `card-pricing` - Pricing card layout
- `card-profile` - User profile card
- `card-stats` - Statistics display card

## Development

See [DEVELOPMENT.md](./DEVELOPMENT.md) for contributing guidelines.

## Architecture

These variants:
- ✅ Use your existing @c4/reactui components
- ✅ Don't affect core bundle size
- ✅ Can be customized after installation
- ✅ Follow shadcn/ui patterns