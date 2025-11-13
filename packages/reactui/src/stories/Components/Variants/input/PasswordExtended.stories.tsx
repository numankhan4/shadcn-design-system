import type { Meta, StoryObj } from '@storybook/react';
import { PasswordExtended } from './../../../../components/variants/input/password-extended';

const meta: Meta<typeof PasswordExtended> = {
  title: 'Variants/PasswordExtended',
  component: PasswordExtended,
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
        component: 'Extends shadcn Input to add password visibility toggle and strength meter - essential for secure password entry.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// With strength meter
export const WithStrengthMeter: Story = {
  args: {
    label: 'Create Password',
    placeholder: 'Enter a strong password',
    showStrength: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how the variant extends basic Input with password strength indication - standard shadcn Input has no password-specific features.',
      },
    },
  },
};

// Basic password field
export const BasicPassword: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic password field with visibility toggle - a common requirement not available in standard shadcn Input.',
      },
    },
  },
};

// With error
export const WithError: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    error: 'Password must be at least 8 characters',
    showStrength: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display combined with strength meter.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <PasswordExtended label="Small" placeholder="Small password field" size="sm" />
      <PasswordExtended label="Medium" placeholder="Medium password field" size="md" />
      <PasswordExtended label="Large" placeholder="Large password field" size="lg" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes with consistent password functionality.',
      },
    },
  },
};