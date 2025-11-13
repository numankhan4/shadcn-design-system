import type { Meta, StoryObj } from '@storybook/react';
import { InputExtended } from '././../../../../components/variants/input/input-extended';

const meta: Meta<typeof InputExtended> = {
  title: 'Variants/InputExtended',
  component: InputExtended,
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
        component: 'Extends shadcn Input to add error display, size variants, filled state, and pill shape.',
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

// With error display
export const WithError: Story = {
  args: {
    placeholder: 'Enter your email',
    error: 'Please enter a valid email address',
    type: 'email',
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Input with error display - standard shadcn Input has no error handling.',
      },
    },
  },
};

// Pill variant
export const PillVariant: Story = {
  args: {
    placeholder: 'Search...',
    pill: true,
    type: 'search',
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates pill (rounded) variant for search fields and modern UI designs.',
      },
    },
  },
};

// Filled variant
export const FilledVariant: Story = {
  args: {
    placeholder: 'Type here...',
    filled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows filled background variant for different design aesthetics.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <InputExtended placeholder="Small input" size="sm" />
      <InputExtended placeholder="Medium input" size="md" />
      <InputExtended placeholder="Large input" size="lg" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes that standard shadcn Input does not provide.',
      },
    },
  },
};