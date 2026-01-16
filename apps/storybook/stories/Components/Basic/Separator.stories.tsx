import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Separator } from "@c4/reactui/components/ui/separator";

interface SeparatorPlaygroundProps {
  orientation: 'horizontal' | 'vertical';
  decorative: boolean;
  className?: string;
}

const meta: Meta<SeparatorPlaygroundProps> = {
  title: 'Components/Basic/Separator',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Separator — simple visual divider. Supports horizontal and vertical orientation, accepts className for sizing and a decorative flag for accessibility. Based on the shadcn/ui Separator.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
      description: 'Orientation of the separator (horizontal | vertical).',
      name: 'Orientation',
      table: { defaultValue: { summary: 'horizontal' } },
    },
    decorative: {
      control: { type: 'boolean' },
      description: 'If true the separator is decorative and will use role="separator". If false it will be exposed to assistive tech for semantic separation.',
      name: 'Decorative',
      table: { defaultValue: { summary: 'true' } },
    },
    className: {
      control: { type: 'text' },
      description: 'Additional classes applied to the separator container (for custom sizing, margins, etc).',
      name: 'className',
      table: { defaultValue: { summary: "''" } },
    },
  },
  args: {
    orientation: 'horizontal',
    decorative: true,
    className: '',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    if (args.orientation === 'horizontal') {
      return (
        <div className="w-full max-w-xl space-y-6">
          <div className="p-4 rounded border">
            <p className="text-sm">Section A content</p>
          </div>
          <Separator {...args} />
          <div className="p-4 rounded border">
            <p className="text-sm">Section B content</p>
          </div>
        </div>
      );
    }
    // vertical
    return (
      <div className="flex h-10 items-center space-x-4">
        <div className="p-2 rounded border">Left</div>
        <Separator {...args} />
        <div className="p-2 rounded border">Right</div>
      </div>
    );
  },
};

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-lg space-y-4">
      <div className="p-4 rounded border">Top</div>
      <Separator orientation="horizontal" decorative />
      <div className="p-4 rounded border">Bottom</div>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex h-10 items-center space-x-4">
      <div className="p-2 rounded border">Left</div>
      <Separator orientation="vertical" decorative />
      <div className="p-2 rounded border">Right</div>
    </div>
  ),
};

export const Accessibility: Story = {
  render: () => (
    <div className="space-y-4 max-w-lg">
      <div className="p-3 rounded border">Content before (separator exposed to screen readers)</div>
      <Separator orientation="horizontal" decorative={false} />
      <div className="p-3 rounded border">Content after</div>
    </div>
  ),
};

export const WithCustomClass: Story = {
  args: {
    className: 'my-6',
  },
  render: (args) => (
    <div className="max-w-lg">
      <div className="p-3 rounded border">Top</div>
      <Separator {...args} orientation="horizontal" decorative />
      <div className="p-3 rounded border">Bottom</div>
    </div>
  ),
};

export const Showcase: Story = {
  render: () => (
    <div className="max-w-md mx-auto pt-6 w-full" style={{ fontSize: '14px', lineHeight: '1.5', letterSpacing: 'normal' }}>
      <div className="space-y-1">
        <h4 className="text-sm leading-none font-medium">Radix Primitives</h4>
        <p className="text-muted-foreground text-sm">An open-source UI component library.</p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>Blog</div>
        <Separator orientation="vertical" />
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
  ),
};
