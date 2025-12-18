import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ComboboxPro, type ComboboxProOption, type ComboboxProGroup } from '../../../../components/variants/combobox/combobox-pro';
import { User, Mail, Phone, MapPin, Building2, Code, Database, Cloud } from '@c4/shad-icons';

const meta: Meta<typeof ComboboxPro> = {
  title: 'Variants/ComboboxPro',
  component: ComboboxPro,
  parameters: {
    layout: 'centered',
    docs: {
      page: () => {
        // This will be replaced by the MDX file
        return null;
      },
      description: {
        component: 'Advanced multi-select combobox with animations, grouping, search, and responsive design. Perfect for forms and complex selection scenarios.',
      },
    },
  },
  // tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ComboboxPro>;

// Sample data
const frameworks: ComboboxProOption[] = [
  { value: 'next', label: 'Next.js', icon: Code },
  { value: 'react', label: 'React', icon: Code },
  { value: 'vue', label: 'Vue.js', icon: Code },
  { value: 'angular', label: 'Angular', icon: Code },
  { value: 'svelte', label: 'Svelte', icon: Code },
];

const teamMembers: ComboboxProOption[] = [
  { value: 'john', label: 'John Doe' },
  { value: 'jane', label: 'Jane Smith' },
  { value: 'bob', label: 'Bob Johnson' },
  { value: 'alice', label: 'Alice Williams' },
  { value: 'charlie', label: 'Charlie Brown' },
  { value: 'diana', label: 'Diana Prince' },
    { value: 'john', label: 'John Doe' },
  { value: 'jane', label: 'Jane Smith' },
  { value: 'bob', label: 'Bob Johnson' },
  { value: 'alice', label: 'Alice Williams' },
  { value: 'charlie', label: 'Charlie Brown' },
  { value: 'diana', label: 'Diana Prince' },
      { value: 'john', label: 'John Doe' },
  { value: 'jane', label: 'Jane Smith' },
  { value: 'bob', label: 'Bob Johnson' },
  { value: 'alice', label: 'Alice Williams' },
  { value: 'charlie', label: 'Charlie Brown' },
  { value: 'diana', label: 'Diana Prince' },
      { value: 'john', label: 'John Doe' },
  { value: 'jane', label: 'Jane Smith' },
  { value: 'bob', label: 'Bob Johnson' },
  { value: 'alice', label: 'Alice Williams' },
  { value: 'charlie', label: 'Charlie Brown' },
  { value: 'diana', label: 'Diana Prince' },
      { value: 'john', label: 'John Doe' },
  { value: 'jane', label: 'Jane Smith' },
  { value: 'bob', label: 'Bob Johnson' },
  { value: 'alice', label: 'Alice Williams' },
  { value: 'charlie', label: 'Charlie Brown' },
  { value: 'diana', label: 'Diana Prince' },
      { value: 'john', label: 'John Doe' },
  { value: 'jane', label: 'Jane Smith' },
  { value: 'bob', label: 'Bob Johnson' },
  { value: 'alice', label: 'Alice Williams' },
  { value: 'charlie', label: 'Charlie Brown' },
  { value: 'diana', label: 'Diana Prince' },
      { value: 'john', label: 'John Doe' },
  { value: 'jane', label: 'Jane Smith' },
  { value: 'bob', label: 'Bob Johnson' },
  { value: 'alice', label: 'Alice Williams' },
  { value: 'charlie', label: 'Charlie Brown' },
  { value: 'diana', label: 'Diana Prince' },
];

const teamWithAvatars: ComboboxProOption[] = [
  { 
    value: 'john', 
    label: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?img=12'
  },
  { 
    value: 'jane', 
    label: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?img=5'
  },
  { 
    value: 'bob', 
    label: 'Bob Johnson',
    avatar: 'https://i.pravatar.cc/150?img=33'
  },
  { 
    value: 'alice', 
    label: 'Alice Williams',
    avatar: 'https://i.pravatar.cc/150?img=9'
  },
  { 
    value: 'charlie', 
    label: 'Charlie Brown',
    avatar: 'https://i.pravatar.cc/150?img=68'
  },
  { 
    value: 'diana', 
    label: 'Diana Prince',
    avatar: 'https://i.pravatar.cc/150?img=47'
  },
  { 
    value: 'john', 
    label: 'John Doe',
    avatar: 'https://i.pravatar.cc/150?img=12'
  },
  { 
    value: 'jane', 
    label: 'Jane Smith',
    avatar: 'https://i.pravatar.cc/150?img=5'
  },
  { 
    value: 'bob', 
    label: 'Bob Johnson',
    avatar: 'https://i.pravatar.cc/150?img=33'
  },
  { 
    value: 'alice', 
    label: 'Alice Williams',
    avatar: 'https://i.pravatar.cc/150?img=9'
  },
  { 
    value: 'charlie', 
    label: 'Charlie Brown',
    avatar: 'https://i.pravatar.cc/150?img=68'
  },
  { 
    value: 'babar', 
    label: 'Babar Ali',
    avatar: 'https://i.pravatar.cc/150?img=47'
  },
];

const technologies: ComboboxProGroup[] = [
  {
    heading: 'Frontend',
    options: [
      { value: 'react', label: 'React', icon: Code },
      { value: 'vue', label: 'Vue.js', icon: Code },
      { value: 'angular', label: 'Angular', icon: Code },
    ],
  },
  {
    heading: 'Backend',
    options: [
      { value: 'node', label: 'Node.js', icon: Database },
      { value: 'python', label: 'Python', icon: Database },
      { value: 'java', label: 'Java', icon: Database },
    ],
  },
  {
    heading: 'Cloud',
    options: [
      { value: 'aws', label: 'AWS', icon: Cloud },
      { value: 'azure', label: 'Azure', icon: Cloud },
      { value: 'gcp', label: 'Google Cloud', icon: Cloud },
    ],
  },
];

const styledOptions: ComboboxProOption[] = [
  { 
    value: 'error', 
    label: 'Error State', 
    icon: Mail,
    style: { badgeColor: '#ef4444', iconColor: '#fff' }
  },
  { 
    value: 'success', 
    label: 'Success State', 
    icon: Phone,
    style: { badgeColor: '#10b981', iconColor: '#fff' }
  },
  { 
    value: 'warning', 
    label: 'Warning State', 
    icon: MapPin,
    style: { badgeColor: '#f59e0b', iconColor: '#fff' }
  },
  { 
    value: 'gradient', 
    label: 'Gradient Badge', 
    icon: Building2,
    style: { gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }
  },
];

/**
 * Basic multi-select with default settings
 */
export const Default: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['john', 'jane']);
    
    return (
      <ComboboxPro
        options={teamMembers}
        onValueChange={setValue}
        placeholder="Select team members..."
        variant="secondary"
      />
    );
  },
};

/**
 * Different sizes: sm, md (default), lg, xl
 */
export const Sizes: Story = {
  render: () => {
    const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
    
    return (
      <div className="space-y-4">
        {sizes.map((size) => {
          const [value, setValue] = React.useState<string[]>(['react', 'vue']);
          
          return (
            <div key={size} className="space-y-2">
              <label className="text-sm font-medium uppercase">{size}</label>
              <ComboboxPro
                options={frameworks}
                onValueChange={setValue}
                placeholder={`Size: ${size}`}
                defaultValue={['react', 'vue']}
                variant="secondary"
                size={size}
              />
            </div>
          );
        })}
      </div>
    );
  },
};
/**
 * Disabled state
 */
export const Disabled: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['react', 'vue']);
    
    return (
      <ComboboxPro
        options={frameworks}
        onValueChange={setValue}
        placeholder="Disabled..."
        defaultValue={['react', 'vue']}
        disabled
        variant="secondary"
      />
    );
  },
};
/**
 * Different style variants
 */
export const Variants: Story = {
  render: () => {
    const variants = ['default', 'secondary', 'destructive'] as const;
    
    return (
      <div className="space-y-4">
        {variants.map((variant) => {
          const [value, setValue] = React.useState<string[]>(['react', 'vue']);
          
          return (
            <div key={variant} className="space-y-2">
              <label className="text-sm font-medium capitalize">{variant}</label>
              <ComboboxPro
                options={frameworks}
                onValueChange={setValue}
                placeholder={`${variant} variant`}
                defaultValue={['react', 'vue']}
                variant={variant}
              />
            </div>
          );
        })}
      </div>
    );
  },
};
/**
 * With avatars for user selection
 */
export const WithAvatars: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['john', 'jane', 'alice']);
    
    return (
      <ComboboxPro
        options={teamWithAvatars}
        onValueChange={setValue}
        placeholder="Select team members..."
        defaultValue={['john', 'jane', 'alice']}
        variant="secondary"
      />
    );
  },
};
/**
 * Responsive behavior for different screen sizes
 */
export const ResponsiveMode: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['react', 'vue', 'angular']);
    
    return (
      <ComboboxPro
        options={frameworks}
        onValueChange={setValue}
        placeholder="Responsive design..."
        defaultValue={['react', 'vue', 'angular']}
        responsive={{
          mobile: { maxCount: 1, compactMode: true },
          tablet: { maxCount: 2, compactMode: false },
          desktop: { maxCount: 4, compactMode: false },
        }}
        variant="secondary"
      />
    );
  },
};

/**
 * Organized options in groups
 */
export const WithGroups: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>([]);
    
    return (
      <ComboboxPro
        options={technologies}
        onValueChange={setValue}
        placeholder="Select technologies..."
        variant="secondary"
      />
    );
  },
};

/**
 * With bounce animation on badges
 */
export const WithAnimations: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['react', 'vue']);
    
    return (
      <ComboboxPro
        options={frameworks}
        onValueChange={setValue}
        placeholder="Select with animations..."
        defaultValue={['react', 'vue']}
        animation={0.3}
        animationConfig={{
          badgeAnimation: 'bounce',
          popoverAnimation: 'scale',
          duration: 0.3,
        }}
        variant="secondary"
      />
    );
  },
};

/**
 * Limit maximum displayed badges
 */
export const MaxCount: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['john', 'jane', 'bob', 'alice']);
    
    return (
      <ComboboxPro
        options={teamMembers}
        onValueChange={setValue}
        placeholder="Max 2 badges shown..."
        defaultValue={['john', 'jane', 'bob', 'alice']}
        maxCount={2}
        variant="secondary"
      />
    );
  },
};

/**
 * Single line with horizontal scroll
 */
export const SingleLine: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['john', 'jane', 'bob', 'alice', 'charlie']);
    
    return (
      <ComboboxPro
        options={teamMembers}
        onValueChange={setValue}
        placeholder="Single line scroll..."
        defaultValue={['john', 'jane', 'bob', 'alice', 'charlie']}
        singleLine
        variant="secondary"
      />
    );
  },
};

/**
 * Auto-close popover after selection
 */
export const CloseOnSelect: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>([]);
    
    return (
      <ComboboxPro
        options={frameworks}
        onValueChange={setValue}
        placeholder="Closes after each selection..."
        closeOnSelect
        variant="secondary"
      />
    );
  },
};
/**
 * With custom empty indicator
 */
export const CustomEmptyState: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>([]);
    
    return (
      <ComboboxPro
        options={frameworks}
        onValueChange={setValue}
        placeholder="Search for options..."
        emptyIndicator={
          <div className="py-6 text-center text-sm text-muted-foreground">
            <p>😕 No results found</p>
            <p className="text-xs mt-1">Try a different search term</p>
          </div>
        }
        variant="secondary"
      />
    );
  },
};
/**
 * Custom badge colors and gradients
 */
export const CustomStyling: Story = {
  render: () => {
    const [value, setValue] = React.useState<string[]>(['success', 'gradient']);
    
    return (
      <ComboboxPro
        options={styledOptions}
        onValueChange={setValue}
        placeholder="Select status..."
        defaultValue={['success', 'gradient']}
        maxCount={3}
      />
    );
  },
};
