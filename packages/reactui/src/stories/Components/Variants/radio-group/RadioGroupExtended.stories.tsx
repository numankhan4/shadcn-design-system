import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroupExtended } from './../../../../components/variants/radio-group/radio-group-extended';
import { useState } from 'react';

const meta: Meta<typeof RadioGroupExtended> = {
  title: 'Variants/RadioGroupExtended',
  component: RadioGroupExtended,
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
        component: 'Extends shadcn RadioGroup to add option descriptions, error display, orientation control, and size variants.',
      },
    },
  },
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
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
  { value: 'basic', label: 'Basic Plan', description: '$9/month - Perfect for personal use' },
  { value: 'pro', label: 'Pro Plan', description: '$29/month - Great for small teams' },
  { value: 'enterprise', label: 'Enterprise', description: 'Custom pricing - For large organizations' },
];

// With descriptions
export const WithDescriptions: Story = {
  render: () => {
    const [value, setValue] = useState('pro');
    
    return (
      <RadioGroupExtended
        options={optionsWithDescription}
        value={value}
        onValueChange={setValue}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic RadioGroup with option descriptions - standard shadcn RadioGroup only supports labels.',
      },
    },
  },
};

// With error display
export const WithError: Story = {
  args: {
    options: basicOptions,
    error: 'Please select an option to continue',
    required: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display capability that standard shadcn RadioGroup lacks.',
      },
    },
  },
};

// Horizontal orientation
export const Horizontal: Story = {
  render: () => {
    const [value, setValue] = useState('');
    
    return (
      <RadioGroupExtended
        options={basicOptions}
        value={value}
        onValueChange={setValue}
        orientation="horizontal"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Horizontal layout for compact forms or inline selections.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-medium">Small</h3>
        <RadioGroupExtended options={basicOptions} size="sm" />
      </div>
      <div>
        <h3 className="mb-2 text-base font-medium">Medium</h3>
        <RadioGroupExtended options={basicOptions} size="md" />
      </div>
      <div>
        <h3 className="mb-2 text-lg font-medium">Large</h3>
        <RadioGroupExtended options={basicOptions} size="lg" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes with consistent styling - size control not available in standard shadcn RadioGroup.',
      },
    },
  },
};