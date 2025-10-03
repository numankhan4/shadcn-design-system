import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../../components/ui/Button';

const meta: Meta<typeof Button> = {
  title: 'UI Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Base Button component from shadcn/ui. This is the foundation component that should remain unchanged for easy CLI updates.'
      }
    }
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
    asChild: {
      control: { type: 'boolean' }
    }
  },
  args: {
    children: 'Button'
  },
  render: ({ children, asChild, ...args }) => {
    // When asChild is true, wrap text children in a span element
    // because Slot expects a React element, not a text node
    const childContent = asChild && typeof children === 'string' 
      ? <span>{children}</span> 
      : children;
      
    return <Button asChild={asChild} {...args}>{childContent}</Button>;
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Default Button'
  }
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary'
  }
}

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Destructive'
  }
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline'
  }
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost'
  }
}

export const Link: Story = {
  args: {
    variant: 'link',
    children: 'Link'
  }
}

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small'
  }
}

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large'
  }
}

export const Icon: Story = {
  args: {
    size: 'icon',
    children: '🚀'
  }
}

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled'
  }
}

// Showcase all variants
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon">🎯</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button disabled>Disabled</Button>
      </div>
    </div>
  ),
  name: '🎨 All Variants'
}

// Demonstrate asChild functionality
export const AsChildExample: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-sm font-medium mb-2">Normal Button:</h3>
        <Button>Regular Button</Button>
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">As Child (renders as anchor):</h3>
        <Button asChild>
          <a href="#" className="text-blue-600 hover:text-blue-800">
            Link styled as Button
          </a>
        </Button>
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">As Child with custom element:</h3>
        <Button asChild variant="outline">
          <div role="button" tabIndex={0} className="cursor-pointer">
            Custom Element as Button
          </div>
        </Button>
      </div>
    </div>
  ),
  name: '🔗 AsChild Examples',
  parameters: {
    docs: {
      description: {
        story: 'The asChild prop allows the Button to be rendered as a different element while keeping the button styling. This is useful for creating links that look like buttons, or using custom elements.'
      }
    }
  }
}