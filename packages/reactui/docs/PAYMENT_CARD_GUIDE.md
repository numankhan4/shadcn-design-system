# PaymentCard Component Usage Guide

## Overview

The `PaymentCard` component provides a highly customizable card display for showing payment card information. It supports automatic card type detection, multiple masking options, two orientations (horizontal/vertical), and four size variants.

## Installation

Place the component files in `components/custom/payment-card/` directory:

```
components/custom/payment-card/
├── index.ts
├── payment-card-context.tsx
└── payment-card.tsx
```

Ensure the card utilities exist in `utils/card-utils.ts`.

## Basic Usage

```tsx
import { PaymentCard } from "@/components/custom/payment-card"

export function BasicCard() {
  return (
    <PaymentCard
      cardNumber="5400225544662234"
      accountHolderName="John Doe"
      validity="12/25"
      cvv="123"
      variant="horizontal"
      size="md"
    />
  )
}
```

## Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"horizontal" \| "vertical"` | `"horizontal"` | Card orientation |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Card size |
| `brandLogo` | `string` | - | URL to brand logo image |
| `cardNumber` | `string` | - | Full card number (auto-detected type) |
| `accountHolderName` | `string` | - | Cardholder's name |
| `cardBalance` | `string` | - | Current balance amount |
| `validity` | `string` | - | Expiry date (MM/YY) |
| `cvv` | `string` | - | Card CVV number |
| `programName` | `string` | - | Card program/tier name |
| `cardMaskType` | `"none" \| "partial" \| "last-four" \| "full" \| "custom" \| "cvv"` | `"partial"` | How to mask card number |
| `cardMaskCustomRange` | `{ start: number; end: number }` | - | Custom mask range (for `custom` type) |
| `maskCVV` | `boolean` | `false` | Mask CVV with bullets |
| `maskValidity` | `boolean` | `false` | Mask expiry date with bullets |
| `validityLabel` | `string` | `"Valid Thru"` | Label for validity field |
| `cvvLabel` | `string` | `"CVV"` | Label for CVV field |
| `cardStatus` | `"success" \| "warning" \| "error" \| "info" \| "default"` | `"default"` | Card status indicator |
| `cardStatusText` | `string` | - | Status badge text |
| `currencyCode` | `string` | `"USD"` | Currency code for balance |
| `balancePrefix` | `string` | `"Balance:"` | Prefix text for balance |
| `hideStatus` | `boolean` | `false` | Hide status badge |
| `hideLogo` | `boolean` | `false` | Hide brand logo |
| `customCardImage` | `string` | - | Custom card background image |
| `cardImage` | `string` | - | Additional card background |
| `className` | `string` | - | Additional CSS classes |

## Card Orientations

### Horizontal Layout (Default)

```tsx
<PaymentCard
  variant="horizontal"
  cardNumber="4532015112830366"
  accountHolderName="Jane Smith"
  validity="03/26"
  cvv="456"
  size="md"
/>
```

**Size Dimensions:**
- `sm`: 280px × 176px
- `md`: 320px × 200px
- `lg`: 360px × 225px
- `xl`: 400px × 250px

### Vertical Layout

```tsx
<PaymentCard
  variant="vertical"
  cardNumber="4532015112830366"
  accountHolderName="Jane Smith"
  validity="03/26"
  cvv="456"
  size="md"
/>
```

**Size Dimensions:**
- `sm`: 200px × 320px
- `md`: 220px × 360px
- `lg`: 240px × 400px
- `xl`: 260px × 440px

## Card Masking Types

### None (Full Display)

```tsx
<PaymentCard
  cardNumber="5400225544662234"
  cardMaskType="none"
/>
// Displays: 5400 2255 4466 2234
```

### Partial Masking (Default)

```tsx
<PaymentCard
  cardNumber="5400225544662234"
  cardMaskType="partial"
/>
// Displays: 5400 •••• •••• 2234
```

### Last Four Only

```tsx
<PaymentCard
  cardNumber="5400225544662234"
  cardMaskType="last-four"
/>
// Displays: •••• 2234
```

### Full Masking

```tsx
<PaymentCard
  cardNumber="5400225544662234"
  cardMaskType="full"
/>
// Displays: •••• •••• •••• ••••
```

### Custom Range Masking

```tsx
<PaymentCard
  cardNumber="5400225544662234"
  cardMaskType="custom"
  cardMaskCustomRange={{ start: 4, end: 12 }}
/>
// Displays: 5400 •••• •••• 2234
```

## Automatic Card Type Detection

The component automatically detects the card type based on the card number pattern:

```tsx
<PaymentCard cardNumber="4532015112830366" />
// Auto-detects: Visa (starts with 4)

<PaymentCard cardNumber="5400225544662234" />
// Auto-detects: Mastercard (starts with 51-55)

<PaymentCard cardNumber="374245455400126" />
// Auto-detects: American Express (starts with 34 or 37)

<PaymentCard cardNumber="6011000990139424" />
// Auto-detects: Discover (starts with 6011, 644-649, 65)
```

**Supported Card Types:**
- Visa
- Mastercard
- American Express
- Discover
- JCB
- Diners Club
- Maestro
- UnionPay
- ELO
- Hipercard
- MIR
- Troy
- Rupay
- Dankort
- Carte Bancaire
- Uatp
- Verve
- Interac
- Eftpos
- Korean Local Cards

## Status Indicators

```tsx
// Success Status (Green)
<PaymentCard
  cardNumber="5400225544662234"
  cardStatus="success"
  cardStatusText="Active"
/>

// Warning Status (Yellow)
<PaymentCard
  cardNumber="5400225544662234"
  cardStatus="warning"
  cardStatusText="Expiring Soon"
/>

// Error Status (Red)
<PaymentCard
  cardNumber="5400225544662234"
  cardStatus="error"
  cardStatusText="Blocked"
/>

// Info Status (Blue)
<PaymentCard
  cardNumber="5400225544662234"
  cardStatus="info"
  cardStatusText="New Card"
/>
```

## Sensitive Data Masking

### Mask CVV

```tsx
<PaymentCard
  cardNumber="4532015112830366"
  cvv="123"
  maskCVV={true}
/>
// CVV displays as: •••
```

### Mask Validity

```tsx
<PaymentCard
  cardNumber="4532015112830366"
  validity="12/25"
  maskValidity={true}
/>
// Validity displays as: ••/••
```

### Combined Masking

```tsx
<PaymentCard
  cardNumber="5400225544662234"
  cvv="456"
  validity="03/26"
  cardMaskType="partial"
  maskCVV={true}
  maskValidity={true}
/>
// Card: 5400 •••• •••• 2234
// CVV: •••
// Expiry: ••/••
```

## Custom Branding

### With Brand Logo

```tsx
<PaymentCard
  brandLogo="https://example.com/logo.png"
  cardNumber="5400225544662234"
  accountHolderName="John Doe"
  programName="Platinum Rewards"
/>
```

### With Custom Background

```tsx
<PaymentCard
  customCardImage="https://example.com/card-bg.jpg"
  cardNumber="5400225544662234"
/>
```

### Hide Elements

```tsx
<PaymentCard
  cardNumber="5400225544662234"
  hideLogo={true}
  hideStatus={true}
/>
```

## Full-Featured Example

```tsx
<PaymentCard
  variant="horizontal"
  size="lg"
  brandLogo="https://example.com/bank-logo.png"
  cardNumber="5400225544662234"
  accountHolderName="Stephen Diamond"
  cardBalance="$2,345.09"
  validity="06/25"
  cvv="123"
  programName="Consumer Cashback Signature"
  cardMaskType="partial"
  maskCVV={false}
  maskValidity={false}
  cardStatus="success"
  cardStatusText="Active"
  currencyCode="USD"
  balancePrefix="Available:"
  validityLabel="Expires"
  cvvLabel="Security Code"
  hideStatus={false}
  hideLogo={false}
/>
```

## Card Validation

Use the utility functions from `card-utils.ts` for validation:

```tsx
import { validateCardNumber, detectCardType } from "@/utils/card-utils"

const cardNumber = "5400225544662234"

// Validate using Luhn algorithm
const isValid = validateCardNumber(cardNumber)
// Returns: true or false

// Detect card type
const cardType = detectCardType(cardNumber)
// Returns: CardType object { name: "Mastercard", type: "mastercard", ... }
```

## Responsive Design

The component is fully responsive within its size constraints:

```tsx
// Small cards for mobile
<div className="sm:hidden">
  <PaymentCard size="sm" cardNumber="4532015112830366" />
</div>

// Medium cards for tablets
<div className="hidden sm:block lg:hidden">
  <PaymentCard size="md" cardNumber="4532015112830366" />
</div>

// Large cards for desktop
<div className="hidden lg:block">
  <PaymentCard size="lg" cardNumber="4532015112830366" />
</div>
```

## Accessibility

The component includes ARIA attributes and semantic HTML:

- Uses `role="region"` with `aria-label="Payment Card"`
- Sensitive data can be masked for privacy
- Color contrast meets WCAG AA standards
- Keyboard navigation support through focus states

```tsx
<PaymentCard
  cardNumber="5400225544662234"
  accountHolderName="John Doe"
  aria-label="Your Mastercard ending in 2234"
/>
```

## TypeScript Support

Full TypeScript definitions are included:

```tsx
import type { 
  PaymentCardProps,
  PaymentCardVariant,
  PaymentCardSize,
  PaymentCardMaskType,
  PaymentCardStatus
} from "@/components/custom/payment-card"

const cardProps: PaymentCardProps = {
  variant: "horizontal",
  size: "md",
  cardNumber: "5400225544662234",
  cardMaskType: "partial",
  cardStatus: "success",
}
```

## Best Practices

1. **Always mask sensitive data in production**
   ```tsx
   <PaymentCard
     cardMaskType="partial"
     maskCVV={true}
   />
   ```

2. **Use appropriate sizes for context**
   - Mobile: `sm` or `md`
   - Tablet: `md` or `lg`
   - Desktop: `lg` or `xl`

3. **Provide meaningful status indicators**
   ```tsx
   <PaymentCard
     cardStatus="warning"
     cardStatusText="Expires in 30 days"
   />
   ```

4. **Validate card numbers before display**
   ```tsx
   const isValid = validateCardNumber(cardNumber)
   if (isValid) {
     return <PaymentCard cardNumber={cardNumber} />
   }
   ```

5. **Use custom ranges for specific masking needs**
   ```tsx
   <PaymentCard
     cardMaskType="custom"
     cardMaskCustomRange={{ start: 6, end: 12 }}
   />
   ```

## Troubleshooting

### Card type not detected
- Ensure the card number is complete and valid
- Check that the number matches a supported card pattern
- Use `detectCardType()` utility to debug

### Masking not working correctly
- Verify the `cardMaskType` value is valid
- For custom masking, ensure `cardMaskCustomRange` is provided
- Check that the card number contains only digits

### Styling issues
- Ensure Tailwind CSS is properly configured
- Check that the component's size fits within parent container
- Verify custom classes don't conflict with component styles

## Advanced Usage

### With React Hook Form

```tsx
import { useForm } from "react-hook-form"
import { PaymentCard } from "@/components/custom/payment-card"

function CardForm() {
  const { watch } = useForm()
  const cardNumber = watch("cardNumber")
  const holderName = watch("holderName")
  const expiry = watch("expiry")
  const cvv = watch("cvv")

  return (
    <>
      <PaymentCard
        cardNumber={cardNumber}
        accountHolderName={holderName}
        validity={expiry}
        cvv={cvv}
        variant="horizontal"
        size="md"
      />
      {/* Form fields */}
    </>
  )
}
```

### With Animation

```tsx
import { motion } from "framer-motion"
import { PaymentCard } from "@/components/custom/payment-card"

function AnimatedCard() {
  return (
    <motion.div
      initial={{ rotateY: 0 }}
      whileHover={{ rotateY: 180 }}
      transition={{ duration: 0.6 }}
    >
      <PaymentCard
        cardNumber="5400225544662234"
        variant="horizontal"
        size="md"
      />
    </motion.div>
  )
}
```

## Related Components

- **Signature**: Custom signature capture component
- **FAB**: Floating Action Button with smart positioning
- **MultiStep**: Multi-step form wizard component

## Support

For issues, questions, or contributions, please refer to the main project repository.
