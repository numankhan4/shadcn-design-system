import type { Meta, StoryObj } from '@storybook/react';
import { AvatarPro, AvatarProGroup, AvatarProLabel, AvatarProDescription } from '../../../../components/variants/avatar/avatar-pro';

const meta: Meta<typeof AvatarPro> = {
  title: 'Variants/Avatar Pro',
  component: AvatarPro,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Enhanced Avatar component with composite pattern supporting configurable positioning of labels and descriptions. Provides both convenience and compositional usage patterns.',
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
    position: {
      control: 'select',
      options: ['left', 'right', 'top', 'bottom'],
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'],
    },
    gap: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic example showing the composite pattern with convenience interface
export const WithLabel: Story = {
  args: {
    src: 'https://i.pravatar.cc/100?img=1',
    fallback: 'JD',
    label: 'Jane Doe',
    description: 'Product Manager',
    size: 'lg',
    position: 'right',
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', minWidth: '300px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Shows the convenience pattern with configurable positioning. The component now supports left, right, top, and bottom positions.',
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
    description: 'user@example.com',
    error: 'Failed to load profile',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates error display capability with proper validation states.',
      },
    },
  },
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <AvatarPro src="https://i.pravatar.cc/100?img=2" fallback="XS" label="Extra Small" description="Compact" size="xs" />
        <AvatarPro src="https://i.pravatar.cc/100?img=3" fallback="SM" label="Small" description="Minimal" size="sm" />
        <AvatarPro src="https://i.pravatar.cc/100?img=4" fallback="MD" label="Medium" description="Default" size="md" />
      </div>
      <div className="flex items-center gap-4">
        <AvatarPro src="https://i.pravatar.cc/100?img=5" fallback="LG" label="Large" description="Prominent" size="lg" />
        <AvatarPro src="https://i.pravatar.cc/100?img=6" fallback="XL" label="Extra Large" description="Featured" size="xl" />
        <AvatarPro src="https://i.pravatar.cc/100?img=7" fallback="2X" label="2X Large" description="Hero" size="2xl" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All available sizes with consistent label and description sizing.',
      },
    },
  },
};

// Positioning examples - all four directions
export const PositioningOptions: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 p-4">
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Left Position</h3>
        <AvatarPro 
          src="https://i.pravatar.cc/100?img=8" 
          fallback="L" 
          label="Left Position" 
          description="Description on left side"
          position="left" 
          size="lg" 
        />
      </div>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Right Position</h3>
        <AvatarPro 
          src="https://i.pravatar.cc/100?img=9" 
          fallback="R" 
          label="Right Position" 
          description="Description on right side"
          position="right" 
          size="lg" 
        />
      </div>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Top Position</h3>
        <AvatarPro 
          src="https://i.pravatar.cc/100?img=10" 
          fallback="T" 
          label="Top Position" 
          description="Description on top"
          position="top" 
          size="lg" 
        />
      </div>
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Bottom Position</h3>
        <AvatarPro 
          src="https://i.pravatar.cc/100?img=11" 
          fallback="B" 
          label="Bottom Position" 
          description="Description on bottom"
          position="bottom" 
          size="lg" 
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates all four positioning options: left, right, top, and bottom.',
      },
    },
  },
};

// Alignment options within each position
export const AlignmentOptions: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="font-semibold text-lg mb-4">Right Position - Different Alignments</h3>
        <div className="space-y-4">
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=12" 
            fallback="ST" 
            label="Start Alignment" 
            description="Aligned to start"
            position="right" 
            align="start"
            size="lg" 
          />
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=13" 
            fallback="CT" 
            label="Center Alignment" 
            description="Centered alignment"
            position="right" 
            align="center"
            size="lg" 
          />
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=14" 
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
        <div className="flex gap-8">
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=15" 
            fallback="TS" 
            label="Start" 
            description="Start aligned"
            position="top" 
            align="start"
            size="lg" 
          />
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=16" 
            fallback="TC" 
            label="Center" 
            description="Center aligned"
            position="top" 
            align="center"
            size="lg" 
          />
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=17" 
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
      description: {
        story: 'Shows how alignment affects label and description positioning within each layout direction.',
      },
    },
  },
};

// Gap size variations
export const GapSizes: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 p-4">
      <div className="space-y-6">
        <h3 className="font-semibold text-lg">Horizontal Gaps (Right Position)</h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-2">No Gap</p>
            <AvatarPro 
              src="https://i.pravatar.cc/100?img=18" 
              fallback="N" 
              label="No Gap" 
              description="No spacing"
              position="right" 
              gap="none"
              size="lg" 
            />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Small Gap</p>
            <AvatarPro 
              src="https://i.pravatar.cc/100?img=19" 
              fallback="S" 
              label="Small Gap" 
              description="Small spacing"
              position="right" 
              gap="sm"
              size="lg" 
            />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Medium Gap</p>
            <AvatarPro 
              src="https://i.pravatar.cc/100?img=20" 
              fallback="M" 
              label="Medium Gap" 
              description="Medium spacing"
              position="right" 
              gap="md"
              size="lg" 
            />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Large Gap</p>
            <AvatarPro 
              src="https://i.pravatar.cc/100?img=21" 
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
        <div className="flex gap-4">
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=22" 
            fallback="N" 
            label="None" 
            description="No gap"
            position="bottom" 
            gap="none"
            size="lg" 
          />
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=23" 
            fallback="S" 
            label="Small" 
            description="Small gap"
            position="bottom" 
            gap="sm"
            size="lg" 
          />
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=24" 
            fallback="M" 
            label="Medium" 
            description="Medium gap"
            position="bottom" 
            gap="md"
            size="lg" 
          />
          <AvatarPro 
            src="https://i.pravatar.cc/100?img=25" 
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
      description: {
        story: 'Demonstrates different gap sizes for spacing control between avatar and text content.',
      },
    },
  },
};

// Composite pattern examples
export const CompositePattern: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="font-semibold text-lg mb-4">Composite Pattern - Manual Control</h3>
        <div className="space-y-6">
          <AvatarProGroup position="right" align="start" gap="md">
            <AvatarPro src="https://i.pravatar.cc/100?img=26" fallback="CP" size="lg" />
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
            <AvatarPro src="https://i.pravatar.cc/100?img=27" fallback="EC" size="xl" />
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
            <AvatarPro src="https://i.pravatar.cc/100?img=28" fallback="TA" size="lg" />
          </AvatarProGroup>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Shows the compositional pattern using AvatarProGroup, AvatarProLabel, and AvatarProDescription for maximum flexibility.',
      },
    },
  },
};

// Complex example showing both patterns
export const ComplexExample: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="font-semibold text-lg mb-4">Team Members - Mixed Usage</h3>
        <div className="space-y-6">
          {/* Convenience pattern */}
          <div className="border rounded-lg p-4">
            <h4 className="text-md font-medium mb-3">Convenience Pattern</h4>
            <div className="space-y-3">
              <AvatarPro 
                src="https://i.pravatar.cc/100?img=29" 
                fallback="AS" 
                label="Alice Smith" 
                description="Senior Frontend Developer"
                position="right" 
                align="start"
                gap="md"
                size="lg" 
              />
              <AvatarPro 
                src="https://i.pravatar.cc/100?img=30" 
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
          
          {/* Composite pattern */}
          <div className="border rounded-lg p-4">
            <h4 className="text-md font-medium mb-3">Composite Pattern</h4>
            <div className="space-y-4">
              <AvatarProGroup position="right" align="start" gap="md">
                <AvatarPro src="https://i.pravatar.cc/100?img=31" fallback="CS" size="lg" />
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
                <AvatarPro src="https://i.pravatar.cc/100?img=32" fallback="DL" size="lg" />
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
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Real-world example showing both convenience and composite patterns for different use cases.',
      },
    },
  },
};
