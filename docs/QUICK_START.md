# 🚀 Quick Start Card

## Configure Registry (Required First)
```bash
npm config set @c4:registry https://artifacts-local.i2cinc.com/repository/dd-npm-private/
npm config set //artifacts-local.i2cinc.com/repository/dd-npm-private/:_authToken NpmToken.945d27da-49a1-34da-99f2-ab9274372824
```

## Install CLI
```bash
npm install -g @c4/cli
```

## Setup Project
```bash
cd your-react-project
c4 init
npm install @c4/reactui@latest @c4/component-variants@latest react react-dom clsx tailwind-merge
```

## Browse & Install
```bash
c4 list                    # See all components
c4 add button-duplicate    # Install component
c4 search pricing          # Find components
```

## Use Components
```tsx
import { ButtonDuplicate } from '@/components/button-duplicate';

<ButtonDuplicate />
```

## Available Components
- `button-duplicate` - Copy button with icon
- `button-loading` - Button with spinner
- `alert-with-avatar` - Avatar alerts
- `alert-with-actions` - Action alerts  
- `card-pricing` - Pricing cards

**Get started in 2 minutes!** ⚡