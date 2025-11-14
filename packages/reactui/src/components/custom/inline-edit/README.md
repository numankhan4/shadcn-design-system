# InlineEdit Component

A versatile inline edit component that allows users to edit text directly in place with a seamless user experience.

## Features

- 🎨 **Multiple Variants**: primary, secondary, destructive, outline, ghost
- 📏 **Five Size Options**: xs, sm, base, lg, xl
- 🎯 **Two Edit Modes**: Button labels (Cancel/Save) or Icon buttons (✕/✓)
- ⌨️ **Keyboard Navigation**: Enter to save, Escape to cancel
- ✅ **Built-in Validation**: Required field support and custom validation
- 🔒 **State Management**: Disabled and loading states
- ♿ **Full Accessibility**: ARIA labels, keyboard navigation, screen reader support
- 🎭 **Flexible Control**: Controlled and uncontrolled modes

## Installation

```tsx
import { InlineEdit } from "@c4/reactui"
```

## Basic Usage

### Uncontrolled Mode

```tsx
<InlineEdit 
  defaultValue="Team Member"
  placeholder="Enter team member name"
  onSave={(value) => console.log("Saved:", value)}
/>
```

### Controlled Mode

```tsx
const [value, setValue] = React.useState("Team Member")

<InlineEdit 
  value={value}
  onChange={setValue}
  onSave={(newValue) => {
    // Perform async save operation
    console.log("Saved:", newValue)
  }}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | - | Controlled value |
| `defaultValue` | `string` | `""` | Initial value for uncontrolled component |
| `onChange` | `(value: string) => void` | - | Callback fired when value changes |
| `onSave` | `(value: string) => void` | - | Callback fired when edit is saved |
| `onCancel` | `() => void` | - | Callback fired when edit is cancelled |
| `onEditStart` | `() => void` | - | Callback fired when edit mode is activated |
| `placeholder` | `string` | `"Click to edit"` | Placeholder text when value is empty |
| `size` | `xs \| sm \| base \| lg \| xl` | `base` | Size of the component |
| `variant` | `primary \| secondary \| destructive \| outline \| ghost` | `primary` | Visual style variant |
| `disabled` | `boolean` | `false` | Whether the component is disabled |
| `loading` | `boolean` | `false` | Whether the component is in loading state |
| `iconMode` | `boolean` | `false` | Use icon buttons (✕/✓) instead of text buttons |
| `required` | `boolean` | `false` | Whether the field is required |
| `maxLength` | `number` | - | Maximum character length |
| `validate` | `(value: string) => boolean \| string` | - | Custom validation function |
| `inputProps` | `React.ComponentProps<"input">` | - | Additional props for the input element |

## Examples

### With Validation

```tsx
<InlineEdit
  defaultValue="user@example.com"
  validate={(value) => {
    if (!value.includes("@")) return "Please enter a valid email"
    return true
  }}
/>
```

### Required Field

```tsx
<InlineEdit
  defaultValue=""
  required
  placeholder="This field is required"
/>
```

### Icon Mode

```tsx
<InlineEdit
  defaultValue="Quick edit"
  iconMode
  size="sm"
/>
```

### Max Length with Counter

```tsx
<InlineEdit
  defaultValue="Bio text"
  maxLength={200}
  placeholder="Enter your bio"
/>
```

### Loading State

```tsx
const [loading, setLoading] = React.useState(false)

<InlineEdit
  defaultValue="Team Member"
  loading={loading}
  onSave={async (value) => {
    setLoading(true)
    await saveToAPI(value)
    setLoading(false)
  }}
/>
```

### Different Sizes

```tsx
<InlineEdit size="xs" defaultValue="Extra small" />
<InlineEdit size="sm" defaultValue="Small" />
<InlineEdit size="base" defaultValue="Base (default)" />
<InlineEdit size="lg" defaultValue="Large" />
<InlineEdit size="xl" defaultValue="Extra large" />
```

### Different Variants

```tsx
<InlineEdit variant="primary" defaultValue="Primary" />
<InlineEdit variant="secondary" defaultValue="Secondary" />
<InlineEdit variant="destructive" defaultValue="Destructive" />
<InlineEdit variant="outline" defaultValue="Outline" />
<InlineEdit variant="ghost" defaultValue="Ghost" />
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` / `Space` | Start editing (when not editing) |
| `Enter` | Save changes (when editing) |
| `Escape` | Cancel editing |

## Accessibility

The component includes comprehensive accessibility features:

- **ARIA Labels**: Proper labels for all interactive elements
- **Keyboard Navigation**: Full keyboard support for all interactions
- **Focus Management**: Automatic focus handling when entering/exiting edit mode
- **Screen Reader Support**: Announces errors and state changes
- **Error Messages**: Error messages have `role="alert"` for screen readers

## Design Specifications

The component implements the following design states:

1. **Preview Mode**: Display value with subtle hover effect
2. **Hover State**: Shows border and edit icon on hover
3. **Edit Mode (Text Buttons)**: Input field with "Cancel" and "Save" buttons
4. **Edit Mode (Icon Buttons)**: Input field with ✕ and ✓ icon buttons

## Integration Examples

### Profile Form

```tsx
const ProfileEditor = () => {
  const [profile, setProfile] = React.useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 234 567 8900",
  })

  return (
    <div className="space-y-4">
      <InlineEdit
        value={profile.name}
        onChange={(value) => setProfile({ ...profile, name: value })}
        required
      />
      <InlineEdit
        value={profile.email}
        onChange={(value) => setProfile({ ...profile, email: value })}
        validate={(value) => value.includes("@") || "Invalid email"}
      />
      <InlineEdit
        value={profile.phone}
        onChange={(value) => setProfile({ ...profile, phone: value })}
        iconMode
      />
    </div>
  )
}
```

### Editable Table

```tsx
<table>
  <tbody>
    {users.map((user) => (
      <tr key={user.id}>
        <td>
          <InlineEdit
            value={user.name}
            onChange={(value) => updateUser(user.id, "name", value)}
            size="sm"
            iconMode
          />
        </td>
      </tr>
    ))}
  </tbody>
</table>
```

## Theme Support

The component fully supports all theme variants:
- Light
- Dark
- High Contrast
- High Contrast Dark

All colors are applied via CSS variables ensuring consistent theming.

## TypeScript

Full TypeScript support with exported types:

```tsx
import type { InlineEditProps } from "@c4/reactui"
```

## Testing

The component includes comprehensive Storybook stories for visual testing and documentation. Run Storybook to explore all variants:

```bash
pnpm --filter @c4/reactui run storybook
```

## Browser Support

Supports all modern browsers with ES6+ support.
