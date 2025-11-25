import type { Meta, StoryObj } from '@storybook/react';
import { LabelPro } from '../../../../components/variants/label/label-pro';

const meta: Meta<typeof LabelPro> = {
  title: 'Variants/Label Pro',
  component: LabelPro,
  parameters: {
    docs: {
      description: {
        component: `
Enhanced label component that extends shadcn Label with required indicator support and error handling.

## Features

- **Required Indicator**: Configurable asterisk(s) with customizable count, color, and position
- **Error State**: Built-in error message display with accessibility
- **Flexible Positioning**: Place required indicators at start or end of label text
- **Color Variants**: Multiple color options for required indicators
- **Spacing Control**: Adjustable gap between label text and indicators
- **Accessibility**: Full ARIA support and screen reader compatibility

## Usage

\`\`\`tsx
// Basic required label
<LabelPro required>Email Address</LabelPro>

// Multiple indicators with custom styling
<LabelPro 
  required 
  requiredCount={2} 
  requiredPosition="start" 
  requiredColor="primary"
  gap="md"
>
  Password
</LabelPro>

// With error state
<LabelPro required error="This field is required">
  Phone Number
</LabelPro>
\`\`\`
        `
      }
    }
  },
  argTypes: {
    required: {
      control: { type: 'boolean' },
      description: 'Show required indicator'
    },
    requiredCount: {
      control: { type: 'number', min: 1, max: 5 },
      description: 'Number of asterisks to display'
    },
    requiredPosition: {
      control: { type: 'select' },
      options: ['start', 'end'],
      description: 'Position of required indicator relative to label text'
    },
    requiredColor: {
      control: { type: 'select' },
      options: ['destructive', 'primary', 'muted', 'accent'],
      description: 'Color of required indicator'
    },
    gap: {
      control: { type: 'select' },
      options: ['none', 'xs', 'sm', 'md', 'lg'],
      description: 'Gap between label text and required indicator'
    },
    error: {
      control: { type: 'text' },
      description: 'Error message to display'
    }
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', maxWidth: '600px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof LabelPro>;

// Basic label without required indicator
export const Default: Story = {
  args: {
    children: 'Email Address',
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic label without any additional features.',
      },
    },
  },
};

// Required label with default settings
export const Required: Story = {
  args: {
    children: 'Email Address',
    required: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Label with required indicator using default settings (single asterisk at the end).',
      },
    },
  },
};

// Multiple required indicators
export const MultipleIndicators: Story = {
  args: {
    children: 'Password',
    required: true,
    requiredCount: 3,
  },
  parameters: {
    docs: {
      description: {
        story: 'Label with multiple required indicators (asterisks).',
      },
    },
  },
};

// Required indicator at start
export const RequiredAtStart: Story = {
  args: {
    children: 'Full Name',
    required: true,
    requiredPosition: 'start',
  },
  parameters: {
    docs: {
      description: {
        story: 'Label with required indicator positioned at the start of the text.',
      },
    },
  },
};

// Different colors for required indicator
export const ColorVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <LabelPro required requiredColor="destructive">Destructive (Default)</LabelPro>
      <LabelPro required requiredColor="primary">Primary Color</LabelPro>
      <LabelPro required requiredColor="muted">Muted Color</LabelPro>
      <LabelPro required requiredColor="accent">Accent Color</LabelPro>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different color options for the required indicator.',
      },
    },
  },
};

// Different gap sizes
export const GapVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <LabelPro required gap="none">No Gap</LabelPro>
      <LabelPro required gap="xs">Extra Small Gap</LabelPro>
      <LabelPro required gap="sm">Small Gap</LabelPro>
      <LabelPro required gap="md">Medium Gap</LabelPro>
      <LabelPro required gap="lg">Large Gap</LabelPro>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Different spacing options between label text and required indicator.',
      },
    },
  },
};

// With error state
export const WithError: Story = {
  args: {
    children: 'Phone Number',
    required: true,
    error: 'This field is required',
  },
  parameters: {
    docs: {
      description: {
        story: 'Label with error state displaying an error message.',
      },
    },
  },
};

// Complex example with all features
export const ComplexExample: Story = {
  args: {
    children: 'Confirm Password',
    required: true,
    requiredCount: 2,
    requiredPosition: 'start',
    requiredColor: 'primary',
    gap: 'md',
    error: 'Passwords do not match',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example showcasing multiple features: custom count, position, color, gap, and error state.',
      },
    },
  },
};

// Form integration example
export const FormIntegration: Story = {
  render: () => (
    <div className="space-y-6 max-w-md">
      <div className="space-y-2">
        <LabelPro htmlFor="email" required>Email Address</LabelPro>
        <input 
          id="email" 
          type="email" 
          className="w-full px-3 py-2 border border-input rounded-md" 
          placeholder="Enter your email"
        />
      </div>
      
      <div className="space-y-2">
        <LabelPro htmlFor="password" required requiredCount={2} requiredColor="primary">Password</LabelPro>
        <input 
          id="password" 
          type="password" 
          className="w-full px-3 py-2 border border-input rounded-md" 
          placeholder="Enter your password"
        />
      </div>
      
      <div className="space-y-2">
        <LabelPro htmlFor="phone" required error="Invalid phone number format">Phone Number</LabelPro>
        <input 
          id="phone" 
          type="tel" 
          className="w-full px-3 py-2 border border-destructive rounded-md" 
          placeholder="Enter your phone"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Real-world form integration example with various label configurations.',
      },
    },
  },
};
