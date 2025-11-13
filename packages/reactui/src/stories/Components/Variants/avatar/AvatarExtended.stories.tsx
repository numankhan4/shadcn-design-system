import type { Meta, StoryObj } from '@storybook/react';
import { AvatarExtended } from '../../../../components/variants/avatar/avatar-extended';

const meta: Meta<typeof AvatarExtended> = {
  title: 'Variants/AvatarExtended',
  component: AvatarExtended,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Extends shadcn Avatar to add label, info text, and error display. Perfect for user profiles and contact lists.',
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
    },
    variant: {
      control: 'select',
      options: ['default', 'square', 'rounded'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic example showing the extended features
export const WithLabel: Story = {
  args: {
    src: 'https://i.pravatar.cc/100?img=1',
    fallback: 'JD',
    label: 'Jane Doe',
    info: 'Product Manager',
    size: 'lg',
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Shows how the variant extends basic Avatar with label and info text - useful for user cards and contact lists.',
      },
    },
  },
};

// Show error state
export const WithError: Story = {
  args: {
    src: '',
    fallback: 'ER',
    label: 'Error User',
    info: 'user@example.com',
    error: 'Failed to load profile',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display capability that standard shadcn Avatar lacks.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <AvatarExtended src="https://i.pravatar.cc/100?img=2" fallback="XS" label="Extra Small" size="xs" />
      <AvatarExtended src="https://i.pravatar.cc/100?img=3" fallback="SM" label="Small" size="sm" />
      <AvatarExtended src="https://i.pravatar.cc/100?img=4" fallback="MD" label="Medium" size="md" />
      <AvatarExtended src="https://i.pravatar.cc/100?img=5" fallback="LG" label="Large" size="lg" />
      <AvatarExtended src="https://i.pravatar.cc/100?img=6" fallback="XL" label="Extra Large" size="xl" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Various sizes available - extends shadcn Avatar with consistent label sizing.',
      },
    },
  },
};