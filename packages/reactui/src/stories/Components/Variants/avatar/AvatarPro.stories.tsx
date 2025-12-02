/**
 * Avatar Pro Component Stories
 *
 * Enhanced Avatar component with size variants and flexible positioning options.
 * Supports both convenience pattern (single component) and composite pattern (granular control).
 *
 * Features Covered:
 * - Size variants (xs, sm, md, lg, xl, 2xl) with proportional scaling
 * - Position options: left, right, top, bottom for label/description placement
 * - Alignment control: start, center, end within each position
 * - Gap sizes: none, sm, md, lg for flexible spacing
 * - Variant styles: default, square, rounded
 * - Error state handling
 * - Composite pattern with AvatarProGroup, AvatarProLabel, AvatarProDescription
 *
 * Controls Available:
 * - size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 * - variant: 'default' | 'square' | 'rounded'
 * - position: 'left' | 'right' | 'top' | 'bottom'
 * - align: 'start' | 'center' | 'end'
 * - gap: 'none' | 'sm' | 'md' | 'lg'
 */

import type { Meta, StoryObj } from '@storybook/react';
import { AvatarPro, AvatarProGroup, AvatarProLabel, AvatarProDescription } from '../../../../components/variants/avatar/avatar-pro';

interface AvatarProStoryProps {
  src?: string;
  fallback: string;
  label?: string;
  description?: string;
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant: 'default' | 'square' | 'rounded';
  position: 'left' | 'right' | 'top' | 'bottom';
  align: 'start' | 'center' | 'end';
  gap: 'none' | 'sm' | 'md' | 'lg';
  error?: string;
}

const meta: Meta<AvatarProStoryProps> = {
  title: 'Variants/Avatar Pro',
  component: AvatarPro,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Enhanced Avatar component with size variants and flexible positioning. Supports both convenience pattern (single component) and composite pattern (granular control with AvatarProGroup, AvatarProLabel, AvatarProDescription) for maximum flexibility in UI layouts.'
      }
    }
  },
  tags: ['autodocs'],
  args: {
    fallback: 'AP',
    size: 'md',
    variant: 'default',
    position: 'right',
    align: 'center',
    gap: 'md',
  },
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      description: 'Avatar size - affects all proportions',
      defaultValue: 'md',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'square', 'rounded'],
      description: 'Avatar shape variant',
      defaultValue: 'default',
    },
    position: {
      control: { type: 'select' },
      options: ['left', 'right', 'top', 'bottom'],
      description: 'Label and description position relative to avatar',
      defaultValue: 'right',
    },
    align: {
      control: { type: 'select' },
      options: ['start', 'center', 'end'],
      description: 'Alignment within the chosen position',
      defaultValue: 'center',
    },
    gap: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Spacing between avatar and text content',
      defaultValue: 'md',
    },
    src: {
      control: 'text',
      description: 'Image URL for avatar',
    },
    fallback: {
      control: 'text',
      description: 'Fallback text when image fails to load',
    },
    label: {
      control: 'text',
      description: 'Main label text',
    },
    description: {
      control: 'text',
      description: 'Description text below label',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', maxWidth: '800px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive Playground
export const Playground: Story = {
  render: (args) => (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Avatar Pro Playground</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Experiment with different avatar configurations using the controls below. Try different sizes, positions, alignments, and gaps.
        </p>
      </div>

      <AvatarPro
        src={args.src || 'https://i.pravatar.cc/100?img=1'}
        fallback={args.fallback}
        label={args.label || 'Jane Doe'}
        description={args.description || 'Product Manager'}
        size={args.size}
        variant={args.variant}
        position={args.position}
        align={args.align}
        gap={args.gap}
        error={args.error}
      />

      <div className="text-xs text-muted-foreground">
        <p className="font-medium mb-1">Current Configuration:</p>
        <ul className="space-y-0.5">
          <li>Size: <span className="font-medium">{args.size}</span></li>
          <li>Variant: <span className="font-medium">{args.variant}</span></li>
          <li>Position: <span className="font-medium">{args.position}</span></li>
          <li>Align: <span className="font-medium">{args.align}</span></li>
          <li>Gap: <span className="font-medium">{args.gap}</span></li>
        </ul>
      </div>
    </div>
  ),
  args: {
    src: 'https://i.pravatar.cc/100?img=1',
    label: 'Jane Doe',
    description: 'Product Manager',
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive playground to experiment with all AvatarPro features and customization options.'
      },
      source: {
        code: `import { AvatarPro } from '@c4/reactui';

function App() {
  return (
    <AvatarPro
      src="https://i.pravatar.cc/100?img=1"
      fallback="JD"
      label="Jane Doe"
      description="Product Manager"
      size="md"
      position="right"
      align="center"
      gap="md"
    />
  );
}`,
      },
    },
  },
};

// Default example
export const Default: Story = {
  args: {
    src: 'https://i.pravatar.cc/100?img=2',
    label: 'John Doe',
    description: 'Software Engineer',
    size: 'md',
    variant: 'default',
    position: 'right',
    align: 'center',
    gap: 'md',
  },
  parameters: {
    docs: {
      source: {
        code: `<AvatarPro
  src="https://i.pravatar.cc/100?img=2"
  fallback="JD"
  label="John Doe"
  description="Software Engineer"
  size="md"
  position="right"
  align="center"
  gap="md"
/>`,
      },
      description: {
        story: 'Default avatar with label and description using right positioning.'
      }
    }
  }
};

// Show error state
export const WithError: Story = {
  args: {
    src: '',
    fallback: 'ER',
    label: 'Error User',
    description: 'user@example.com',
    error: 'Failed to load profile',
    size: 'md',
  },
  parameters: {
    docs: {
      source: {
        code: `<AvatarPro
  src=""
  fallback="ER"
  label="Error User"
  description="user@example.com"
  error="Failed to load profile"
  size="md"
/>`,
      },
      description: {
        story: 'Demonstrates error display capability with proper validation states.'
      }
    }
  }
};

// Different sizes
export const SizeVariants: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Horizontal Sizes</h3>
        <div className="flex flex-col gap-4">
          <AvatarPro src="https://i.pravatar.cc/100?img=3" fallback="XS" label="Extra Small" description="Compact" size="xs" position="right" />
          <AvatarPro src="https://i.pravatar.cc/100?img=4" fallback="SM" label="Small" description="Minimal" size="sm" position="right" />
          <AvatarPro src="https://i.pravatar.cc/100?img=5" fallback="MD" label="Medium" description="Default" size="md" position="right" />
          <AvatarPro src="https://i.pravatar.cc/100?img=6" fallback="LG" label="Large" description="Prominent" size="lg" position="right" />
          <AvatarPro src="https://i.pravatar.cc/100?img=7" fallback="XL" label="Extra Large" description="Featured" size="xl" position="right" />
          <AvatarPro src="https://i.pravatar.cc/100?img=8" fallback="2X" label="2X Large" description="Hero" size="2xl" position="right" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `<AvatarPro src="..." fallback="XS" label="Extra Small" size="xs" position="right" />
<AvatarPro src="..." fallback="SM" label="Small" size="sm" position="right" />
<AvatarPro src="..." fallback="MD" label="Medium" size="md" position="right" />
<AvatarPro src="..." fallback="LG" label="Large" size="lg" position="right" />
<AvatarPro src="..." fallback="XL" label="Extra Large" size="xl" position="right" />
<AvatarPro src="..." fallback="2X" label="2X Large" size="2xl" position="right" />`,
      },
      description: {
        story: 'All available sizes with consistent label and description sizing.'
      }
    }
  }
};

// Variant styles
export const VariantStyles: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-8 p-4">
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Default</h3>
        <AvatarPro
          src="https://i.pravatar.cc/100?img=9"
          fallback="DEF"
          label="Default Variant"
          description="Circular avatar"
          size="lg"
          variant="default"
          position="right"
        />
      </div>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Square</h3>
        <AvatarPro
          src="https://i.pravatar.cc/100?img=10"
          fallback="SQR"
          label="Square Variant"
          description="Sharp corners"
          size="lg"
          variant="square"
          position="right"
        />
      </div>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Rounded</h3>
        <AvatarPro
          src="https://i.pravatar.cc/100?img=11"
          fallback="RND"
          label="Rounded Variant"
          description="Rounded corners"
          size="lg"
          variant="rounded"
          position="right"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `<AvatarPro src="..." fallback="DEF" label="Default" variant="default" />
<AvatarPro src="..." fallback="SQR" label="Square" variant="square" />
<AvatarPro src="..." fallback="RND" label="Rounded" variant="rounded" />`,
      },
      description: {
        story: 'Different avatar shape variants: default (circular), square, and rounded.'
      }
    }
  }
};

// Positioning examples - all four directions
export const PositionOptions: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 p-4">
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Left Position</h3>
        <AvatarPro
          src="https://i.pravatar.cc/100?img=12"
          fallback="L"
          label="Left Position"
          description="Text on left side"
          position="left"
          size="lg"
        />
      </div>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Right Position</h3>
        <AvatarPro
          src="https://i.pravatar.cc/100?img=13"
          fallback="R"
          label="Right Position"
          description="Text on right side"
          position="right"
          size="lg"
        />
      </div>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Top Position</h3>
        <div className="flex justify-center">
          <AvatarPro
            src="https://i.pravatar.cc/100?img=14"
            fallback="T"
            label="Top Position"
            description="Text on top"
            position="top"
            size="lg"
          />
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Bottom Position</h3>
        <div className="flex justify-center">
          <AvatarPro
            src="https://i.pravatar.cc/100?img=15"
            fallback="B"
            label="Bottom Position"
            description="Text below"
            position="bottom"
            size="lg"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `<AvatarPro src="..." fallback="L" label="Left" position="left" />
<AvatarPro src="..." fallback="R" label="Right" position="right" />
<AvatarPro src="..." fallback="T" label="Top" position="top" />
<AvatarPro src="..." fallback="B" label="Bottom" position="bottom" />`,
      },
      description: {
        story: 'Demonstrates all four positioning options: left, right, top, and bottom.'
      }
    }
  }
};

// Alignment options within each position
export const AlignmentOptions: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="font-semibold text-lg mb-4">Right Position - Different Alignments</h3>
        <div className="space-y-4">
          <AvatarPro
            src="https://i.pravatar.cc/100?img=16"
            fallback="ST"
            label="Start Alignment"
            description="Aligned to start"
            position="right"
            align="start"
            size="lg"
          />
          <AvatarPro
            src="https://i.pravatar.cc/100?img=17"
            fallback="CT"
            label="Center Alignment"
            description="Centered alignment"
            position="right"
            align="center"
            size="lg"
          />
          <AvatarPro
            src="https://i.pravatar.cc/100?img=18"
            fallback="EN"
            label="End Alignment"
            description="Aligned to end"
            position="right"
            align="end"
            size="lg"
          />
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-lg mb-4">Top Position - Different Alignments</h3>
        <div className="flex gap-8 justify-around">
          <AvatarPro
            src="https://i.pravatar.cc/100?img=19"
            fallback="TS"
            label="Start"
            description="Start aligned"
            position="top"
            align="start"
            size="lg"
          />
          <AvatarPro
            src="https://i.pravatar.cc/100?img=20"
            fallback="TC"
            label="Center"
            description="Center aligned"
            position="top"
            align="center"
            size="lg"
          />
          <AvatarPro
            src="https://i.pravatar.cc/100?img=21"
            fallback="TE"
            label="End"
            description="End aligned"
            position="top"
            align="end"
            size="lg"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `<AvatarPro ... position="right" align="start" />
<AvatarPro ... position="right" align="center" />
<AvatarPro ... position="right" align="end" />`,
      },
      description: {
        story: 'Shows how alignment affects label and description positioning within each layout direction.'
      }
    }
  }
};

// Gap size variations
export const GapSizes: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 p-4">
      <div className="space-y-6">
        <h3 className="font-semibold text-lg">Horizontal Gaps (Right Position)</h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-2">None</p>
            <AvatarPro
              src="https://i.pravatar.cc/100?img=22"
              fallback="N"
              label="No Gap"
              description="No spacing"
              position="right"
              gap="none"
              size="lg"
            />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Small</p>
            <AvatarPro
              src="https://i.pravatar.cc/100?img=23"
              fallback="S"
              label="Small Gap"
              description="Small spacing"
              position="right"
              gap="sm"
              size="lg"
            />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Medium</p>
            <AvatarPro
              src="https://i.pravatar.cc/100?img=24"
              fallback="M"
              label="Medium Gap"
              description="Medium spacing"
              position="right"
              gap="md"
              size="lg"
            />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Large</p>
            <AvatarPro
              src="https://i.pravatar.cc/100?img=25"
              fallback="L"
              label="Large Gap"
              description="Large spacing"
              position="right"
              gap="lg"
              size="lg"
            />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="font-semibold text-lg">Vertical Gaps (Bottom Position)</h3>
        <div className="flex gap-4 justify-around">
          <AvatarPro
            src="https://i.pravatar.cc/100?img=26"
            fallback="N"
            label="None"
            description="No gap"
            position="bottom"
            gap="none"
            size="lg"
          />
          <AvatarPro
            src="https://i.pravatar.cc/100?img=27"
            fallback="S"
            label="Small"
            description="Small gap"
            position="bottom"
            gap="sm"
            size="lg"
          />
          <AvatarPro
            src="https://i.pravatar.cc/100?img=28"
            fallback="M"
            label="Medium"
            description="Medium gap"
            position="bottom"
            gap="md"
            size="lg"
          />
          <AvatarPro
            src="https://i.pravatar.cc/100?img=29"
            fallback="L"
            label="Large"
            description="Large gap"
            position="bottom"
            gap="lg"
            size="lg"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `<AvatarPro ... gap="none" />
<AvatarPro ... gap="sm" />
<AvatarPro ... gap="md" />
<AvatarPro ... gap="lg" />`,
      },
      description: {
        story: 'Demonstrates different gap sizes for spacing control between avatar and text content.'
      }
    }
  }
};

// Composite pattern examples
export const CompositePattern: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="font-semibold text-lg mb-4">Composite Pattern - Manual Control</h3>
        <div className="space-y-6">
          <AvatarProGroup position="right" align="start" gap="md">
            <AvatarPro src="https://i.pravatar.cc/100?img=30" fallback="CP" size="lg" />
            <div className="space-y-1">
              <AvatarProLabel size="lg">Custom Composite</AvatarProLabel>
              <AvatarProDescription size="lg">Built with atomic components</AvatarProDescription>
              <AvatarProDescription size="lg" className="text-blue-600">
                Additional custom description
              </AvatarProDescription>
            </div>
          </AvatarProGroup>

          <AvatarProGroup position="left" align="center" gap="lg">
            <div className="text-right space-y-1">
              <AvatarProLabel size="xl" className="text-purple-700 font-bold">
                Enhanced Label
              </AvatarProLabel>
              <AvatarProDescription size="xl" className="text-gray-600">
                Full compositional control
              </AvatarProDescription>
            </div>
            <AvatarPro src="https://i.pravatar.cc/100?img=31" fallback="EC" size="xl" />
          </AvatarProGroup>

          <AvatarProGroup position="top" align="center" gap="sm">
            <div className="text-center space-y-1">
              <AvatarProLabel size="lg" className="text-green-600">
                Top Aligned
              </AvatarProLabel>
              <AvatarProDescription size="lg">
                Centered above avatar
              </AvatarProDescription>
            </div>
            <AvatarPro src="https://i.pravatar.cc/100?img=32" fallback="TA" size="lg" />
          </AvatarProGroup>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { AvatarPro, AvatarProGroup, AvatarProLabel, AvatarProDescription } from '@c4/reactui';

<AvatarProGroup position="right" align="start" gap="md">
  <AvatarPro src="..." fallback="CP" size="lg" />
  <div className="space-y-1">
    <AvatarProLabel size="lg">Custom Composite</AvatarProLabel>
    <AvatarProDescription size="lg">Built with atomic components</AvatarProDescription>
  </div>
</AvatarProGroup>`,
      },
      description: {
        story: 'Shows the compositional pattern using AvatarProGroup, AvatarProLabel, and AvatarProDescription for maximum flexibility.'
      }
    }
  }
};

// Real-world example
export const RealWorldExample: Story = {
  render: () => (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="font-semibold text-lg mb-4">Team Members - Convenience Pattern</h3>
        <div className="space-y-4 border rounded-lg p-4">
          <AvatarPro
            src="https://i.pravatar.cc/100?img=33"
            fallback="AS"
            label="Alice Smith"
            description="Senior Frontend Developer"
            position="right"
            align="start"
            gap="md"
            size="lg"
          />
          <AvatarPro
            src="https://i.pravatar.cc/100?img=34"
            fallback="BJ"
            label="Bob Johnson"
            description="Product Manager"
            position="right"
            align="start"
            gap="md"
            size="lg"
          />
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-lg mb-4">Enhanced Team View - Composite Pattern</h3>
        <div className="space-y-4 border rounded-lg p-4">
          <AvatarProGroup position="right" align="start" gap="md">
            <AvatarPro src="https://i.pravatar.cc/100?img=35" fallback="CS" size="lg" />
            <div className="space-y-1">
              <AvatarProLabel size="lg" className="text-blue-700 font-semibold">
                Charlie Wilson
              </AvatarProLabel>
              <AvatarProDescription size="lg" className="text-gray-600">
                Lead Designer
              </AvatarProDescription>
              <AvatarProDescription size="lg" className="text-green-600 text-sm">
                ● Available
              </AvatarProDescription>
            </div>
          </AvatarProGroup>

          <AvatarProGroup position="right" align="start" gap="md">
            <AvatarPro src="https://i.pravatar.cc/100?img=36" fallback="DL" size="lg" />
            <div className="space-y-1">
              <AvatarProLabel size="lg" className="text-purple-700 font-semibold">
                Diana Lee
              </AvatarProLabel>
              <AvatarProDescription size="lg" className="text-gray-600">
                Backend Engineer
              </AvatarProDescription>
              <AvatarProDescription size="lg" className="text-orange-600 text-sm">
                ● In Meeting
              </AvatarProDescription>
            </div>
          </AvatarProGroup>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      source: {
        code: `// Convenience Pattern
<AvatarPro
  src="..."
  fallback="AS"
  label="Alice Smith"
  description="Senior Frontend Developer"
  position="right"
  size="lg"
/>

// Composite Pattern
<AvatarProGroup position="right" align="start" gap="md">
  <AvatarPro src="..." fallback="CS" size="lg" />
  <div className="space-y-1">
    <AvatarProLabel size="lg">Charlie Wilson</AvatarProLabel>
    <AvatarProDescription size="lg">Lead Designer</AvatarProDescription>
    <AvatarProDescription size="lg">● Available</AvatarProDescription>
  </div>
</AvatarProGroup>`,
      },
      description: {
        story: 'Real-world example showing both convenience and composite patterns for different use cases.'
      }
    }
  }
};
