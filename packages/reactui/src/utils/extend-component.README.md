# Component Extension Utility

A powerful, type-safe utility for extending React components with additional functionality, variants, and props while maintaining full TypeScript support.

## Features

- ✅ **Type-Safe**: Full TypeScript support with proper type inference
- ✅ **Ref Handling**: Automatically handles ref forwarding for components that support it
- ✅ **CVA Integration**: Built-in support for Class Variance Authority (CVA) variants
- ✅ **Variant Merging**: Combine base and extended variants seamlessly
- ✅ **Display Names**: Automatic display name generation for debugging
- ✅ **Flexible**: Works with both ref-forwarding and non-ref-forwarding components

## Core Functions

### `extendComponent`

Creates a wrapper around a component with additional functionality.

```tsx
import { extendComponent } from "./extend-component";
import { Button } from "./button";

const ExtendedButton = extendComponent(Button, (props, ref) => {
  return (
    <Button ref={ref} {...props} className={cn("custom-class", props.className)} />
  );
});
```

### `createExtendedComponent`

High-level function for creating extended components with variant support.

```tsx
import { createExtendedComponent } from "./extend-component";
import { cva } from "class-variance-authority";
import { Button } from "./button";

const buttonVariants = cva("btn", {
  variants: {
    size: {
      sm: "btn-sm",
      lg: "btn-lg",
    },
  },
});

const ExtendedButton = createExtendedComponent({
  baseComponent: Button,
  mergedVariants: buttonVariants,
  render: ({ className, ...props }, ref) => (
    <Button
      ref={ref}
      className={cn(buttonVariants(), className)}
      {...props}
    />
  ),
});
```

### `mergeVariants`

Combines two CVA variant functions.

```tsx
import { mergeVariants } from "./extend-component";
import { cva } from "class-variance-authority";

const baseVariants = cva("base", {
  variants: { size: { sm: "text-sm" } },
});

const extraVariants = cva("", {
  variants: { color: { red: "text-red-500" } },
});

const merged = mergeVariants(baseVariants, extraVariants);
// Now supports both size and color variants
```

### `extractVariants` / `getComponentVariants`

Attach and retrieve variants from components.

```tsx
import { extractVariants, getComponentVariants } from "./extend-component";

// Attach variants
extractVariants(Button, buttonVariants);

// Retrieve later
const variants = getComponentVariants(Button);
```

### `autoExtractVariants`

Automatically find variants in a component by searching common property names.

```tsx
import { autoExtractVariants } from "./extend-component";

const variants = autoExtractVariants(Button);
// Searches for Button.variants, Button.buttonVariants, etc.
```

## Usage Examples

### Example 1: Extending with Error Handling

```tsx
import { createExtendedComponent } from "../../utils/extend-component";
import { InputEX } from "../ui/input";
import { cva, type VariantProps } from "class-variance-authority";

const inputVariants = cva("", {
  variants: {
    hasError: {
      true: "border-destructive",
      false: "",
    },
  },
});

interface ExtendedInputProps extends VariantProps<typeof inputVariants> {
  error?: string;
}

export const ExtendedInput = createExtendedComponent<
  typeof InputEX,
  ExtendedInputProps
>({
  baseComponent: InputEX,
  mergedVariants: inputVariants,
  render: ({ error, className, ...props }, ref) => {
    const hasError = Boolean(error);

    return (
      <div className="w-full">
        <InputEX
          ref={ref}
          className={cn(inputVariants({ hasError }), className)}
          aria-invalid={hasError}
          {...props}
        />
        {hasError && (
          <p className="text-destructive text-sm mt-1" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  },
});
```

### Example 2: Merging Variants

```tsx
import { mergeVariants, createExtendedComponent } from "../../utils/extend-component";
import { Field, fieldVariants as coreFieldVariants } from "../ui/field";
import { cva } from "class-variance-authority";

const extraFieldVariants = cva("", {
  variants: {
    size: {
      sm: "gap-1.5 text-sm",
      lg: "gap-3 text-base",
    },
  },
  defaultVariants: {
    size: "lg",
  },
});

const fieldVariants = mergeVariants(coreFieldVariants, extraFieldVariants);

export const ExtendedField = createExtendedComponent({
  baseComponent: Field,
  baseVariants: coreFieldVariants,
  extraVariants: extraFieldVariants,
  mergedVariants: fieldVariants,
  render: (props, ref) => <Field ref={ref} {...props} />,
});

// Access variants
ExtendedField.baseVariants;   // Core variants
ExtendedField.extraVariants;  // Extra variants
ExtendedField.variants;       // Merged variants
```

### Example 3: Non-Ref Components (like Radix Select.Root)

For components that don't support refs, simply don't use the ref parameter:

```tsx
import { createExtendedComponent } from "../../utils/extend-component";
import { Select } from "../ui/select";

interface SelectBaseProps {
  error?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children?: React.ReactNode;
}

const SelectBase = createExtendedComponent<typeof Select, { error?: string }>({
  baseComponent: Select,
  render: ({ error, ...props }) => {
    // Note: No ref parameter used, which is fine
    return (
      <div className="w-full">
        <Select {...props} />
        {error && <p className="text-destructive text-sm mt-1">{error}</p>}
      </div>
    );
  },
});
```

## Type Safety

The utility provides excellent TypeScript support:

- **Prop Inference**: Component props are automatically inferred
- **Variant Props**: CVA variants are properly typed
- **Ref Types**: Ref types are correctly inferred from base components
- **Export Safety**: Avoids exposing internal library types that can't be named

## Best Practices

1. **Use `createExtendedComponent` for most cases**: It handles variants and ref forwarding automatically
2. **Explicit props for complex components**: For components with complex internal types (like Radix primitives), define explicit prop interfaces
3. **Don't force refs**: If a component doesn't support refs, don't try to pass them
4. **Document limitations**: Add JSDoc comments noting when components don't support certain features

## Common Patterns

### Pattern 1: Simple Extension with Variants

```tsx
const Extended = createExtendedComponent({
  baseComponent: Base,
  mergedVariants: variants,
  render: (props, ref) => <Base ref={ref} {...props} />,
});
```

### Pattern 2: Extension with Custom Logic

```tsx
const Extended = createExtendedComponent({
  baseComponent: Base,
  render: (props, ref) => {
    const [state, setState] = useState();
    // Custom logic here
    return <Base ref={ref} {...props} />;
  },
});
```

### Pattern 3: Wrapping with Additional UI

```tsx
const Extended = createExtendedComponent({
  baseComponent: Base,
  render: ({ label, helper, ...props }, ref) => (
    <div>
      {label && <Label>{label}</Label>}
      <Base ref={ref} {...props} />
      {helper && <p>{helper}</p>}
    </div>
  ),
});
```

## Troubleshooting

### Error: "Exported variable has or is using name X from external module but cannot be named"

**Solution**: Create an explicit interface for your component props instead of using type inference:

```tsx
// ❌ Problem
export type MyProps = React.ComponentPropsWithoutRef<typeof RadixComponent>;

// ✅ Solution
export interface MyProps {
  value?: string;
  onChange?: (value: string) => void;
  children?: React.ReactNode;
}
```

### Error: "Property 'ref' does not exist"

**Solution**: Don't pass `ref` to components that don't support it:

```tsx
// ❌ Problem
render: (props, ref) => <NonRefComponent ref={ref} {...props} />

// ✅ Solution
render: (props, ref) => <NonRefComponent {...props} />
```

### Variants not working

**Solution**: Use `extractVariants` to attach variants to your component:

```tsx
import { extractVariants } from "./extend-component";

const myVariants = cva(...);
extractVariants(MyComponent, myVariants);
```

## API Reference

### Types

- `ExtractRefType<T>`: Extracts the ref type from a component
- `ComponentWithVariants`: Internal type for components with attached variants

### Functions

| Function | Purpose | Returns |
|----------|---------|---------|
| `extendComponent` | Create a wrapped component | ForwardRef component |
| `createExtendedComponent` | Create extended component with variants | ForwardRef component with variant properties |
| `mergeVariants` | Combine two CVA functions | Merged CVA function |
| `extractVariants` | Attach variants to a component | Variant function |
| `getComponentVariants` | Retrieve attached variants | Variant function or undefined |
| `autoExtractVariants` | Auto-find variants in component | Variant function or undefined |
| `createVariantExports` | Create organized variant exports | Variant exports object |

## Contributing

When extending this utility:

1. Maintain backward compatibility
2. Add comprehensive JSDoc comments
3. Include usage examples
4. Update this README
5. Test with both ref-forwarding and non-ref components
