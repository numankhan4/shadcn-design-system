import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../../../components/ui/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Basic/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Base Button component from shadcn/ui. This is the foundation component that should remain unchanged for easy CLI updates.'
      }
    },
    // Visual testing configuration
    visualTest: {
      disable: false,
      viewport: {
        width: 1280,
        height: 720,
      },
      threshold: 0.01, // Allow 1% visual difference
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link']
    },
    size: {
      control: { type: 'select' },
      options: ['default', 'sm', 'lg', 'icon']
    },
    disabled: {
      control: 'boolean'
    }
  },
  args: {
    children: 'Button'
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button'
  },
  parameters: {
    // Force the panel to be visible for testing
    layout: 'centered',
  }
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary'
  }
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Destructive'
  }
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline'
  }
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost'
  }
};

export const Link: Story = {
  args: {
    variant: 'link',
    children: 'Link'
  }
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small'
  }
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large'
  }
};

export const Icon: Story = {
  args: {
    size: 'icon',
    children: '🚀'
  }
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled'
  }
};

// Showcase all variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  )
};

// Showcase all sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon">🚀</Button>
    </div>
  )
};

// Interactive states showcase
export const InteractiveStates: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 max-w-lg">
      <div className="space-y-2">
        <h4 className="text-sm font-medium">Normal State</h4>
        <Button>Hover me</Button>
        <Button variant="outline">Focus me</Button>
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-medium">Disabled State</h4>
        <Button disabled>Disabled</Button>
        <Button variant="outline" disabled>Disabled Outline</Button>
      </div>
    </div>
  )
};

// Loading state (if implemented)
export const WithLoading: Story = {
  render: () => (
    <div className="flex gap-2">
      <Button disabled>
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25"></circle>
          <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" className="opacity-75"></path>
        </svg>
        Loading...
      </Button>
      <Button variant="outline" disabled>
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25"></circle>
          <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" className="opacity-75"></path>
        </svg>
        Loading...
      </Button>
    </div>
  )
};

// Accessibility examples
export const Accessibility: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <div>
        <h4 className="text-sm font-medium mb-2">Screen Reader Friendly</h4>
        <Button aria-label="Delete item permanently">
          🗑️
        </Button>
      </div>
      <div>
        <h4 className="text-sm font-medium mb-2">Keyboard Navigation</h4>
        <div className="flex gap-2">
          <Button>Tab to me</Button>
          <Button>Then to me</Button>
          <Button>Finally here</Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Use Tab to navigate, Enter/Space to activate
        </p>
      </div>
    </div>
  )
};