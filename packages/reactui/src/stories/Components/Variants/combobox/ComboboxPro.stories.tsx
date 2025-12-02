import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ComboboxPro, ComboboxProItem } from '../../../../components/variants/combobox/combobox-pro';

const meta: Meta<typeof ComboboxPro> = {
  title: 'Variants/ComboboxPro',
  component: ComboboxPro,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Enhanced combobox with avatar support and multi-select functionality. Supports single-select with avatars and multi-select with checkboxes.',
      },
    },
  },
  argTypes: {
    mode: {
      control: 'radio',
      options: ['single', 'multi'],
      description: 'Selection mode',
    },
    withAvatar: {
      control: 'boolean',
      description: 'Show avatars/icons in items',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant',
    },
    placeholder: {
      control: 'text',
      description: 'Trigger placeholder text',
    },
    searchPlaceholder: {
      control: 'text',
      description: 'Search input placeholder',
    },
    emptyText: {
      control: 'text',
      description: 'Text shown when no results',
    },
    maxSelected: {
      control: 'number',
      description: 'Maximum items that can be selected (multi-select only)',
    },
    showSelectedCount: {
      control: 'boolean',
      description: 'Show count of selected items',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the combobox',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', minWidth: '400px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ComboboxPro>;

// Sample data
const frameworks: ComboboxProItem[] = [
  { value: 'next', label: 'Next.js', avatar: 'https://ui.shadcn.com/avatars/01.png' },
  { value: 'react', label: 'React', avatar: 'https://ui.shadcn.com/avatars/02.png' },
  { value: 'vue', label: 'Vue.js', avatar: 'https://ui.shadcn.com/avatars/03.png' },
  { value: 'nuxt', label: 'Nuxt.js', avatar: 'https://ui.shadcn.com/avatars/04.png' },
  { value: 'angular', label: 'Angular', avatar: 'https://ui.shadcn.com/avatars/05.png' },
];

const users: ComboboxProItem[] = [
  { value: 'shadcn', label: 'shadcn', description: 'Design Engineer', avatar: 'https://ui.shadcn.com/avatars/01.png' },
  { value: 'leerob', label: 'leerob', description: 'VP of Product', avatar: 'https://ui.shadcn.com/avatars/02.png' },
  { value: 'evilrabbit', label: 'evilrabbit', description: 'Software Engineer', avatar: 'https://ui.shadcn.com/avatars/03.png' },
  { value: 'john', label: 'John Doe', description: 'Product Manager', avatar: 'https://ui.shadcn.com/avatars/04.png' },
  { value: 'jane', label: 'Jane Smith', description: 'UX Designer', avatar: 'https://ui.shadcn.com/avatars/05.png' },
];

const languages: ComboboxProItem[] = [
  { value: 'javascript', label: 'JavaScript', group: 'Web' },
  { value: 'typescript', label: 'TypeScript', group: 'Web' },
  { value: 'python', label: 'Python', group: 'Backend' },
  { value: 'java', label: 'Java', group: 'Backend' },
  { value: 'go', label: 'Go', group: 'Backend' },
  { value: 'rust', label: 'Rust', group: 'Systems' },
  { value: 'cpp', label: 'C++', group: 'Systems' },
];

/**
 * Default single-select combobox without avatars
 */
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string>('');
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => {
          console.log('Value changed:', newValue);
          setValue(newValue as string);
        }}
      />
    );
  },
  args: {
    items: languages,
    placeholder: 'Select language...',
    searchPlaceholder: 'Search languages...',
    emptyText: 'No language found.',
  },
};

/**
 * Single-select combobox with avatar images
 */
export const WithAvatar: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string>('');
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => setValue(newValue as string)}
      />
    );
  },
  args: {
    items: frameworks,
    withAvatar: true,
    placeholder: 'Select framework...',
    searchPlaceholder: 'Search frameworks...',
    emptyText: 'No framework found.',
  },
};

/**
 * Single-select combobox with avatars and descriptions
 */
export const WithAvatarAndDescription: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string>('');
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => setValue(newValue as string)}
      />
    );
  },
  args: {
    items: users,
    withAvatar: true,
    placeholder: 'Select user...',
    searchPlaceholder: 'Search users...',
    emptyText: 'No user found.',
  },
};

/**
 * Multi-select combobox with checkboxes
 */
export const MultiSelect: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string[]>([]);
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => {
          console.log('Multi-select changed:', newValue);
          setValue(newValue as string[]);
        }}
      />
    );
  },
  args: {
    items: languages,
    mode: 'multi',
    placeholder: 'Select languages...',
    searchPlaceholder: 'Search languages...',
    emptyText: 'No language found.',
    showSelectedCount: true,
  },
};

/**
 * Multi-select with avatars
 */
export const MultiSelectWithAvatar: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string[]>([]);
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => setValue(newValue as string[])}
      />
    );
  },
  args: {
    items: frameworks,
    mode: 'multi',
    withAvatar: true,
    placeholder: 'Select frameworks...',
    searchPlaceholder: 'Search frameworks...',
    emptyText: 'No framework found.',
    showSelectedCount: true,
  },
};

/**
 * Multi-select with maximum selection limit
 */
export const MaxSelection: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string[]>([]);
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => setValue(newValue as string[])}
      />
    );
  },
  args: {
    items: frameworks,
    mode: 'multi',
    withAvatar: true,
    maxSelected: 3,
    placeholder: 'Select up to 3 frameworks...',
    searchPlaceholder: 'Search frameworks...',
    emptyText: 'No framework found.',
    showSelectedCount: true,
  },
};

/**
 * Grouped items with categories
 */
export const WithGroups: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string>('');
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => setValue(newValue as string)}
      />
    );
  },
  args: {
    items: languages,
    placeholder: 'Select language...',
    searchPlaceholder: 'Search languages...',
    emptyText: 'No language found.',
  },
};

/**
 * Small size variant
 */
export const SmallSize: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string>('');
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => setValue(newValue as string)}
      />
    );
  },
  args: {
    items: frameworks,
    withAvatar: true,
    size: 'sm',
    placeholder: 'Select framework...',
    searchPlaceholder: 'Search...',
  },
};

/**
 * Large size variant
 */
export const LargeSize: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string>('');
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => setValue(newValue as string)}
      />
    );
  },
  args: {
    items: frameworks,
    withAvatar: true,
    size: 'lg',
    placeholder: 'Select framework...',
    searchPlaceholder: 'Search...',
  },
};

/**
 * All size variants comparison
 */
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <ComboboxPro
        items={frameworks}
        withAvatar
        size="sm"
        placeholder="Small"
        searchPlaceholder="Search..."
      />
      <ComboboxPro
        items={frameworks}
        withAvatar
        size="md"
        placeholder="Medium (Default)"
        searchPlaceholder="Search..."
      />
      <ComboboxPro
        items={frameworks}
        withAvatar
        size="lg"
        placeholder="Large"
        searchPlaceholder="Search..."
      />
    </div>
  ),
};

/**
 * Disabled state
 */
export const Disabled: Story = {
  render: (args) => {
    const [value, setValue] = React.useState<string>('');
    
    return (
      <ComboboxPro
        {...args}
        value={value}
        onValueChange={(newValue) => setValue(newValue as string)}
      />
    );
  },
  args: {
    items: frameworks,
    withAvatar: true,
    disabled: true,
    placeholder: 'Select framework...',
  },
};

/**
 * With error state
 */
export const WithError: Story = {
  args: {
    items: frameworks,
    withAvatar: true,
    placeholder: 'Select framework...',
    error: 'Please select a framework',
  },
};

/**
 * Create new item option
 */
export const WithCreateNew: Story = {
  args: {
    items: users,
    withAvatar: true,
    placeholder: 'Select or create user...',
    searchPlaceholder: 'Search users...',
    emptyText: 'No user found.',
    allowCreate: true,
    onCreateNew: (value: string) => {
      alert(`Create new user: ${value}`);
    },
  },
};
