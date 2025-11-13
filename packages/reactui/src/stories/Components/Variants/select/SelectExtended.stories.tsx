import type { Meta, StoryObj } from '@storybook/react';
import { SelectExtended } from './../../../../components/variants/select/select-extended';
import { useState } from 'react';

const meta: Meta<typeof SelectExtended> = {
  title: 'Variants/SelectExtended',
  component: SelectExtended,
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
     layout: 'fullscreen',
    viewport: {
      defaultViewport: 'responsive'
    },
    docs: {
      description: {
        component: 'Extends shadcn Select to add option descriptions, error display, search functionality, and size variants.',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const basicOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
];

const optionsWithDescription = [
  { value: 'us', label: 'United States', description: 'North America' },
  { value: 'uk', label: 'United Kingdom', description: 'Europe' },
  { value: 'ca', label: 'Canada', description: 'North America' },
  { value: 'de', label: 'Germany', description: 'Europe' },
  { value: 'jp', label: 'Japan', description: 'Asia' },
];

// With descriptions
export const WithDescriptions: Story = {
  render: () => {
    const [value, setValue] = useState('');
    
    return (
      <SelectExtended
        options={optionsWithDescription}
        value={value}
        onValueChange={setValue}
        placeholder="Select a country"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Select with option descriptions - standard shadcn Select only supports simple labels.',
      },
    },
  },
};

// With error display
export const WithError: Story = {
  args: {
    options: basicOptions,
    placeholder: 'Choose an option',
    error: 'This field is required',
    required: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display capability that standard shadcn Select lacks.',
      },
    },
  },
};

// Searchable select
export const Searchable: Story = {
  render: () => {
    const [value, setValue] = useState('');
    
    return (
      <SelectExtended
        options={optionsWithDescription}
        value={value}
        onValueChange={setValue}
        placeholder="Search countries..."
        searchable
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Search functionality for large option lists - not available in standard shadcn Select.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <SelectExtended options={basicOptions} placeholder="Small select" size="sm" />
      <SelectExtended options={basicOptions} placeholder="Medium select" size="md" />
      <SelectExtended options={basicOptions} placeholder="Large select" size="lg" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes that standard shadcn Select does not provide.',
      },
    },
  },
};