# PaymentCardPro Component

A flexible and feature-rich payment card component with multiple variants, sizes, and customization options.

## Features

- 🎨 **Two Variants**: Horizontal and Vertical layouts
- 📏 **Four Sizes**: sm, md, lg, xl
- 🔒 **Card Masking**: Multiple masking options (full, partial, last-four, custom, none)
- 💳 **Auto Card Detection**: Automatically detects Visa, Mastercard, and American Express
- 🎭 **Status Badges**: Success, warning, error, info, default
- 🖼️ **Custom Backgrounds**: Support for gradient colors and custom images
- 🧩 **Atomic Components**: Build custom layouts with granular control
- ♿ **Accessible**: Built with React forwardRef for proper ref handling
- 🔧 **Reusable Utilities**: Uses global card utilities from `@c4/reactui` (detectCardType, formatCardNumber, maskCardNumber) - reusable across your application

## Installation

This component is part of the `@c4/component-variants` package.

```bash
pnpm add @c4/component-variants
```

## Usage

### Simple Usage (Convenience Component)

```tsx
import { PaymentCardPro } from "@c4/component-variants"

function MyComponent() {
  return (
    <PaymentCardPro
      brandLogo="https://example.com/logo.png"
      cardNumber="4111111111111111"
      accountHolderName="John Doe"
      validity="12/25"
      cvv="123"
      cardBalance="1,234.56"
      variant="horizontal"
      size="md"
      cardStatus="success"
      cardStatusText="Active"
    />
  )
}
```

### Advanced Usage (Atomic Components)

For more control over the layout and structure:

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

function MyCustomCard() {
  return (
    <PaymentCardProGroup
      variant="horizontal"
      size="lg"
      cardColor="bg-gradient-to-br from-blue-500 to-purple-600"
    >
      <PaymentCardProHeader
        brandLogo="logo.png"
        cardStatus="success"
        cardStatusText="Active"
      />
      <PaymentCardProHolder accountHolderName="Jane Smith" />
      <PaymentCardProNumber cardNumber="5500000000000004" />
      <PaymentCardProBalance cardBalance="5,000.00" currencyCode="EUR" />
      <div className="flex gap-6">
        <PaymentCardProValidity validity="10/26" />
        <PaymentCardProCVV cvv="456" />
      </div>
      <PaymentCardProFooter programName="Premium" cardNumber="5500000000000004" />
    </PaymentCardProGroup>
  )
}
```

## Props

### PaymentCardPro (Convenience Component)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `cardNumber` | `string` | **required** | Card number to display |
| `accountHolderName` | `string` | **required** | Account holder name |
| `validity` | `string` | **required** | Validity date (MM/YY) |
| `cvv` | `string` | **required** | CVV number |
| `variant` | `"horizontal" \| "vertical"` | `"horizontal"` | Card layout variant |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Card size |
| `brandLogo` | `string` | - | Brand logo URL |
| `cardBalance` | `string` | - | Card balance |
| `programName` | `string` | - | Program name |
| `cardMaskType` | `"full" \| "partial" \| "last-four" \| "custom" \| "none"` | `"partial"` | Masking type |
| `cardMaskCustomRange` | `string` | - | Custom range for masking (e.g., "6-11") |
| `maskCVV` | `boolean` | `false` | Mask CVV |
| `maskValidity` | `boolean` | `false` | Mask validity |
| `validityLabel` | `string` | `"VALID THRU"` | Validity label |
| `cvvLabel` | `string` | `"CVV"` | CVV label |
| `cardStatus` | `"success" \| "warning" \| "error" \| "info" \| "default"` | `"default"` | Card status |
| `cardStatusText` | `string` | `"Active"` | Status badge text |
| `currencyCode` | `string` | `"USD"` | Currency code |
| `balancePrefix` | `string` | `"Balance"` | Balance prefix text |
| `hideStatus` | `boolean` | `false` | Hide status badge |
| `hideLogo` | `boolean` | `false` | Hide brand logo |
| `cardColor` | `string` | `"bg-gradient-to-br from-indigo-500 to-purple-600"` | Card background color (Tailwind classes) |
| `customCardImage` | `string` | - | Custom background image URL |
| `cardImage` | `string` | - | Card background image URL |
| `className` | `string` | - | Additional CSS classes |

### Atomic Components

#### PaymentCardProGroup
Container component that provides context to child components.

Props: `variant`, `size`, `cardMaskType`, `cardMaskCustomRange`, `maskCVV`, `maskValidity`, `hideStatus`, `hideLogo`, `cardColor`, `customCardImage`, `cardImage`, `className`

#### PaymentCardProHeader
Header section with brand logo and status badge.

Props: `brandLogo`, `cardStatus`, `cardStatusText`, `className`

#### PaymentCardProHolder
Account holder name display.

Props: `accountHolderName`, `className`

#### PaymentCardProNumber
Card number with formatting and masking.

Props: `cardNumber`, `className`

#### PaymentCardProBalance
Card balance display.

Props: `cardBalance`, `currencyCode`, `balancePrefix`, `className`

#### PaymentCardProValidity
Validity date display.

Props: `validity`, `validityLabel`, `className`

#### PaymentCardProCVV
CVV display.

Props: `cvv`, `cvvLabel`, `className`

#### PaymentCardProFooter
Footer with program name and card type logo.

Props: `programName`, `cardNumber`, `className`

## Masking Options

### Partial Masking (Default)
Shows first 4 and last 4 digits:
```
4111 •••• •••• 1111
```

### Full Masking
Masks all digits:
```
•••• •••• •••• ••••
```

### Last Four Only
Shows only last 4 digits:
```
•••• •••• •••• 1111
```

### Custom Range
Mask specific digit ranges:
```tsx
<PaymentCardPro
  cardNumber="4111111111111111"
  cardMaskType="custom"
  cardMaskCustomRange="6-11"
/>
// Result: 4111 11•••• ••11 11
```

## Variants

### Horizontal
Standard credit card layout (landscape orientation)
- Sizes: 280px (sm), 324px (md), 360px (lg), 400px (xl)

### Vertical
Compact vertical layout (portrait orientation)
- Sizes: 150px (sm), 196px (md), 240px (lg), 260px (xl)

## Styling

The component uses Tailwind CSS and supports custom colors through the `cardColor` prop:

```tsx
// Gradient background
<PaymentCardPro
  cardColor="bg-gradient-to-br from-blue-500 to-purple-600"
  {...otherProps}
/>

// Solid color
<PaymentCardPro
  cardColor="bg-slate-800"
  {...otherProps}
/>

// Custom image
<PaymentCardPro
  customCardImage="https://example.com/card-bg.jpg"
  {...otherProps}
/>
```

## Dependencies

- `@c4/reactui`: Card and Badge components
- `react`: React library

## Migration

See [MIGRATION.md](./MIGRATION.md) for migration guide from the old PaymentCard component.
