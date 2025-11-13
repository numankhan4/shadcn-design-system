import type { Meta, StoryObj } from '@storybook/react';
import { ComponentName } from './component-name';
import { useState } from 'react';

const meta: Meta<typeof ComponentName> = {
  title: 'Variants/ComponentName',
  component: ComponentName,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Description of what this variant extends from shadcn UI.',
      },
    },
  },
  argTypes: {
    // Define controls for interactive props
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic example showing the main feature
export const Example: Story = {
  args: {
    // Use safe strings without apostrophes or escape properly
    placeholder: 'Enter text here',
    label: 'Field Label',
    description: 'This field demonstrates the extended functionality',
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows how this variant extends the base shadcn component with additional features.',
      },
    },
  },
};

// Interactive example with state
export const Interactive: Story = {
  render: () => {
    const [value, setValue] = useState('');
    
    return (
      <ComponentName
        value={value}
        onValueChange={setValue}
        placeholder="Interactive example"
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive example showing state management.',
      },
    },
  },
};

// Different variants or sizes
export const Variants: Story = {
  render: () => (
    <div className="space-y-4">
      <ComponentName variant="default" placeholder="Default variant" />
      <ComponentName variant="outline" placeholder="Outline variant" />
      <ComponentName variant="filled" placeholder="Filled variant" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different visual variants of the component.',
      },
    },
  },
};
