---
"@c4/component-variants": minor
"@c4/reactui": minor
---

Add CopyButtonPro component variant

## New Component: CopyButtonPro

Added an enhanced copy-to-clipboard button component with the following features:

### Features
- **One-Click Copy**: Automatic clipboard API integration with visual feedback
- **State Management**: Smooth transition from "Copy" to "Copied" with icon change (Copy → Check)
- **Size Variants**: Support for xs, sm, md, lg sizes with proportional icon scaling
- **Icon Positioning**: Configurable icon placement at start or end of label
- **Flexible Styling**: Custom colors for icon and text, customizable gap spacing
- **Button Variants**: Support for all shadcn/ui button variants (default, destructive, outline, secondary, ghost, link)
- **Callbacks**: `onCopySuccess` and `onCopyError` event handlers
- **Accessibility**: Proper ARIA labels and keyboard navigation support
- **TypeScript**: Full type safety with comprehensive prop interfaces

### API
```tsx
<CopyButtonPro
  textToCopy="npm install @c4/reactui"
  label="Copy"
  copiedLabel="Copied"
  size="md"
  iconPosition="end"
  gap="md"
  copiedDuration={2000}
  variant="default"
  onCopySuccess={() => console.log('Copied!')}
/>
```

### Use Cases
- Code snippet copy buttons
- Inline text copying (email, API keys, URLs)
- Documentation copy examples
- Form field value copying
- Configuration data copying

### Documentation
- Complete Storybook stories with multiple examples
- MDX documentation with usage guide
- Real-world implementation examples
- TypeScript type definitions
