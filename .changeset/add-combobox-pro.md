---
"@c4/component-variants": minor
"@c4/reactui": minor
---

feat(variants): add ComboboxPro with avatar and multi-select support

# ComboboxPro Component

A comprehensive enhanced combobox component with advanced features for better user experience.

## Features

### Avatar Support
- Display avatar images or icons with items
- Automatic fallback to initials
- Three size variants (sm: 24px, md: 32px, lg: 40px)
- Support for image URLs and icon components

### Multi-Select Mode
- Checkbox-based multi-selection
- Visual selected items display with chips/badges
- "Select All" functionality
- Selected count indicator
- Maximum selection limit
- Clear all button

### Search & Filter
- Built-in search functionality
- Async search support via onSearch prop
- Real-time filtering
- Custom empty state message

### Grouping
- Organize items into categories
- Visual group headers
- Maintains groups during search

### Create New Items
- Allow users to create new items
- Custom creation callback
- "Create user" option in dropdown
- Validation support

### Size Variants
- Small (sm): Compact for dense layouts
- Medium (md): Default comfortable size
- Large (lg): Prominent for important selections

### Accessibility
- Full keyboard navigation (↑↓ arrows, Enter, Esc, Space)
- Proper ARIA attributes (role, aria-selected, aria-checked)
- Focus management and focus trap
- Screen reader announcements

## API Example

```tsx
// Single-select with avatars
<ComboboxPro
  items={frameworks}
  withAvatar
  placeholder="Select framework..."
  onValueChange={(value) => console.log(value)}
/>

// Multi-select with max limit
<ComboboxPro
  items={languages}
  mode="multi"
  maxSelected={3}
  showSelectedCount
  placeholder="Select up to 3 languages..."
  onValueChange={(values) => console.log(values)}
/>

// With async search
<ComboboxPro
  items={users}
  withAvatar
  onSearch={async (query) => {
    const results = await fetchUsers(query);
    return results;
  }}
  placeholder="Search users..."
/>

// With create new
<ComboboxPro
  items={users}
  allowCreate
  onCreateNew={(value) => createUser(value)}
  placeholder="Select or create user..."
/>
```

## Component Structure

- Source: `packages/component-variants/components/combobox/combobox-pro.tsx`
- Synced: `packages/reactui/src/components/variants/combobox/combobox-pro.tsx`
- Stories: `packages/reactui/src/stories/Components/Variants/combobox/ComboboxPro.stories.tsx`
- Docs: `packages/reactui/src/stories/Components/Variants/combobox/ComboboxPro-docs.mdx`

## Documentation

Comprehensive Storybook stories and MDX documentation included:
- 15+ interactive stories
- Complete props reference
- Usage examples for all features
- Accessibility guidelines
- Best practices

## Use Cases

- User selection with avatars
- Framework/language selection
- Multi-tag selection
- Team member selection
- Category filtering
- Dynamic search with API
- Create-on-the-fly items
    