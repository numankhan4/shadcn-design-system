import type { Meta, StoryObj } from '@storybook/react';
import { FieldExtended } from './../../../../components/variants/field/field-extended';
import { Input } from '../../../../components/ui/Input';

const meta: Meta<typeof FieldExtended> = {
  title: 'Variants/FieldExtended',
  component: FieldExtended,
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
        component: 'Extends shadcn Label to add description, error messages, hints, and required indicators for complete form fields.',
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

// Complete form field example
export const CompleteField: Story = {
  args: {
    label: 'Email Address',
    description: 'We will use this to send you important updates',
    hint: 'Enter a valid email address',
    required: true,
    children: <Input type="email" placeholder="you@example.com" />,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Label with description, hints, and required indicators - creating a complete form field.',
      },
    },
  },
};

// With error state
export const WithError: Story = {
  args: {
    label: 'Password',
    description: 'Must be at least 8 characters long',
    error: 'Password is too short',
    required: true,
    children: <Input type="password" placeholder="Enter password" className="border-destructive" />,
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display capability that standard shadcn Label lacks.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      <FieldExtended label="Small Field" description="Small size description" size="sm">
        <Input placeholder="Small input" />
      </FieldExtended>
      <FieldExtended label="Medium Field" description="Medium size description" size="md">
        <Input placeholder="Medium input" />
      </FieldExtended>
      <FieldExtended label="Large Field" description="Large size description" size="lg">
        <Input placeholder="Large input" />
      </FieldExtended>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes with consistent typography scaling.',
      },
    },
  },
};