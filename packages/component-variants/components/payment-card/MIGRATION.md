# Migration Guide: PaymentCard → PaymentCardPro

This guide helps you migrate from the old `PaymentCard` component in `@c4/reactui` to the new `PaymentCardPro` component in `@c4/component-variants`.

## Why Migrate?

The new `PaymentCardPro` component offers:
- ✅ Self-contained implementation (no external utility dependencies)
- ✅ Atomic component pattern for more flexibility
- ✅ Improved TypeScript types
- ✅ Better performance (embedded utilities)
- ✅ Follows component-variants pattern

## Breaking Changes

### Import Path
```tsx
// Old
import { PaymentCard } from "@c4/reactui"

// New
import { PaymentCardPro } from "@c4/component-variants"
```

### Component Name
```tsx
// Old
<PaymentCard {...props} />

// New
<PaymentCardPro {...props} />
```

### Props Changes

All props remain the same! The API is fully compatible:

```tsx
// Both work identically
<PaymentCard
  cardNumber="4111111111111111"
  accountHolderName="John Doe"
  validity="12/25"
  cvv="123"
  variant="horizontal"
  size="md"
/>

<PaymentCardPro
  cardNumber="4111111111111111"
  accountHolderName="John Doe"
  validity="12/25"
  cvv="123"
  variant="horizontal"
  size="md"
/>
```

## Migration Steps

### Step 1: Install Dependencies

If you haven't already, ensure you have the component-variants package:

```bash
pnpm add @c4/component-variants
```

### Step 2: Update Imports

Find and replace all imports:

```tsx
// Before
import { PaymentCard } from "@c4/reactui"

// After
import { PaymentCardPro } from "@c4/component-variants"
```

### Step 3: Update Component Usage

Replace component names:

```tsx
// Before
<PaymentCard
  cardNumber="4111111111111111"
  accountHolderName="John Doe"
  validity="12/25"
  cvv="123"
/>

// After
<PaymentCardPro
  cardNumber="4111111111111111"
  accountHolderName="John Doe"
  validity="12/25"
  cvv="123"
/>
```

### Step 4: No Context Changes Needed

The old component used `PaymentCardProvider` internally. The new component uses `PaymentCardProContext` internally, but this is transparent to you if you're using the convenience component.

## New Atomic Components

The new version also provides atomic components for advanced use cases:

```tsx
import {
  PaymentCardProGroup,
  PaymentCardProHeader,
  PaymentCardProHolder,
  PaymentCardProNumber,
  PaymentCardProBalance,
  PaymentCardProValidity,
  PaymentCardProCVV,
  PaymentCardProFooter,
} from "@c4/component-variants"

// Custom layout
<PaymentCardProGroup variant="horizontal" size="lg">
  <PaymentCardProHeader brandLogo="logo.png" />
  <PaymentCardProHolder accountHolderName="Jane Smith" />
  <PaymentCardProNumber cardNumber="5500000000000004" />
  {/* Add your custom layout here */}
</PaymentCardProGroup>
```

## Utility Functions

### Before (External Utilities)
```tsx
import { detectCardType, maskCardNumber, formatCardNumber } from "@c4/reactui/utils/card-utils"
```

### After (Embedded in Component)
The utilities are now embedded in the component. If you need them separately, you'll need to implement them or extract them from the component file.

## Codemods

We don't provide automated codemods, but here's a regex pattern to help:

```regex
# Find
import\s*{\s*PaymentCard\s*}\s*from\s*["']@c4/reactui["']

# Replace with
import { PaymentCardPro } from "@c4/component-variants"

# Find
<PaymentCard

# Replace with
<PaymentCardPro

# Find
</PaymentCard>

# Replace with
</PaymentCardPro>
```

## Example Migration

### Before
```tsx
import React from "react"
import { PaymentCard } from "@c4/reactui"

export function MyCardComponent() {
  return (
    <PaymentCard
      brandLogo="https://example.com/logo.png"
      cardNumber="4111111111111111"
      accountHolderName="John Doe"
      cardBalance="1,234.56"
      validity="12/25"
      cvv="123"
      programName="Premium Card"
      variant="horizontal"
      size="md"
      cardStatus="success"
      cardStatusText="Active"
    />
  )
}
```

### After
```tsx
import React from "react"
import { PaymentCardPro } from "@c4/component-variants"

export function MyCardComponent() {
  return (
    <PaymentCardPro
      brandLogo="https://example.com/logo.png"
      cardNumber="4111111111111111"
      accountHolderName="John Doe"
      cardBalance="1,234.56"
      validity="12/25"
      cvv="123"
      programName="Premium Card"
      variant="horizontal"
      size="md"
      cardStatus="success"
      cardStatusText="Active"
    />
  )
}
```

## Testing Your Migration

After migration, test:
1. ✅ Visual appearance matches the old component
2. ✅ All variants (horizontal/vertical) work
3. ✅ All sizes (sm/md/lg/xl) work
4. ✅ Masking options work correctly
5. ✅ Status badges display properly
6. ✅ Custom colors and images work

## Troubleshooting

### Issue: Component doesn't render
**Solution**: Ensure you've installed `@c4/component-variants` and imported from the correct package.

### Issue: TypeScript errors
**Solution**: Update your TypeScript imports. The types are exported from the same file.

### Issue: Missing utilities
**Solution**: The utilities (detectCardType, maskCardNumber, formatCardNumber) are now embedded in the component. Extract them if needed separately.

## Support

If you encounter issues during migration, please:
1. Check this migration guide
2. Review the [README.md](./README.md) for full documentation
3. Open an issue in the repository

## Timeline

- ✅ PaymentCardPro released: [Date]
- ⚠️ PaymentCard deprecated: TBD
- ❌ PaymentCard removal: TBD

The old `PaymentCard` component will remain available during the deprecation period.
