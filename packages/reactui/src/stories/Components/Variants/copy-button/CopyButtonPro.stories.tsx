import type { Meta, StoryObj } from '@storybook/react';
import { CopyButtonPro } from '../../../../components/variants/copy-button/copy-button-pro';

const meta: Meta<typeof CopyButtonPro> = {
  title: 'Variants/CopyButtonPro',
  component: CopyButtonPro,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Enhanced copy button with customizable icons, text, and automatic state management. Shows "Copy" by default and transitions to "Copied" with a checkmark when clicked.',
      },
    },
  },
  argTypes: {
    textToCopy: {
      control: 'text',
      description: 'Text to copy to clipboard',
    },
    label: {
      control: 'text',
      description: 'Button label text',
    },
    copiedLabel: {
      control: 'text',
      description: 'Label text when copied',
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg'],
      description: 'Size variant of the button',
    },
    iconPosition: {
      control: 'radio',
      options: ['start', 'end'],
      description: 'Icon position relative to label',
    },
    gap: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Gap between icon and label',
    },
    iconColor: {
      control: 'text',
      description: 'Custom icon color (Tailwind class or CSS color)',
    },
    textColor: {
      control: 'text',
      description: 'Custom text color (Tailwind class or CSS color)',
    },
    copiedDuration: {
      control: 'number',
      description: 'Duration to show "Copied" state in milliseconds',
    },
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'Button variant style',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the button',
    },
  },
  args: {
    textToCopy: 'npm install @c4/reactui',
    label: 'Copy',
    copiedLabel: 'Copied',
    size: 'md',
    iconPosition: 'end',
    copiedDuration: 2000,
  },
};

export default meta;
type Story = StoryObj<typeof CopyButtonPro>;

/**
 * Default copy button with standard styling and icon at the end.
 */
export const Default: Story = {
  args: {
    textToCopy: 'npm install @c4/reactui',
  },
};

/**
 * All size variants from xs to lg.
 */
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <CopyButtonPro textToCopy="Extra small" size="xs" />
      <CopyButtonPro textToCopy="Small" size="sm" />
      <CopyButtonPro textToCopy="Medium" size="md" />
      <CopyButtonPro textToCopy="Large" size="lg" />
    </div>
  ),
};

/**
 * Icon positioned at the start of the label.
 */
export const IconAtStart: Story = {
  args: {
    textToCopy: 'Copy me!',
    iconPosition: 'start',
  },
};


/**
 * Different button variants.
 */
export const AllVariants: Story = {
  render: () => (
    <div className='space-y-4'>
      <div className="flex flex-wrap gap-6">
        <div className='space-y-2'>
          <div>Default</div>
          <CopyButtonPro textToCopy="Default variant" variant="default" />
        </div>
        <div className='space-y-2'>
          <div>Destructive</div>
          <CopyButtonPro textToCopy="Destructive variant" variant="destructive" />
        </div>
        <div className='space-y-2'>
          <div>Outline</div>
          <CopyButtonPro textToCopy="Outline variant" variant="outline" />
        </div>
        <div className='space-y-2'>
          <div>Secondary</div>
          <CopyButtonPro textToCopy="Secondary variant" variant="secondary" />
        </div>
        <div className='space-y-2'>
          <div>Ghost</div>
          <CopyButtonPro textToCopy="Ghost variant" variant="ghost" />
        </div>
        <div className='space-y-2'>
          <div>Link</div>
          <CopyButtonPro textToCopy="Link variant" variant="link" />
        </div>
      </div>
      <div className='space-y-2'>
        <div>Custom icon and text colors.</div>
        <div className="flex flex-wrap gap-4">
          <CopyButtonPro
          textToCopy="Blue theme"
          iconColor="text-blue-500"
          textColor="text-blue-700"
          variant="outline"
        />
        <CopyButtonPro
          textToCopy="Green theme"
          iconColor="text-green-500"
          textColor="text-green-700"
          variant="outline"
        />
        <CopyButtonPro
          textToCopy="Purple theme"
          iconColor="text-purple-500"
          textColor="text-purple-700"
          variant="outline"
        />
        </div>
      </div>
    </div>
  ),
};

/**
 * Custom labels for default and copied states.
 */
export const CustomLabels: Story = {
  args: {
    textToCopy: 'Custom text to copy',
    label: 'Copy Code',
    copiedLabel: 'Copied!',
  },
};

/**
 * Disabled state.
 */
export const Disabled: Story = {
  args: {
    textToCopy: 'Cannot copy this',
    disabled: true,
  },
};

/**
 * Inline text copy example.
 */
export const InlineTextCopy: Story = {
  render: () => (
    <div className="space-y-4 max-w-lg">
      <p className="text-sm text-muted-foreground">
        Install the package using:{' '}
        <code className="bg-muted px-2 py-1 rounded text-xs">npm install @c4/reactui</code>
        {' '}
        <CopyButtonPro
          textToCopy="npm install @c4/reactui"
          size="xs"
          variant="ghost"
          label=""
          copiedLabel=""
          className="inline-flex"
        />
      </p>
    </div>
  ),
};

/**
 * Multiple copy buttons with different content.
 */
export const MultipleCopyButtons: Story = {
  render: () => (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground min-w-[100px]">Email:</span>
        <code className="bg-muted px-3 py-1 rounded text-sm flex-1">contact@example.com</code>
        <CopyButtonPro textToCopy="contact@example.com" size="sm" variant="outline" />
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground min-w-[100px]">API Key:</span>
        <code className="bg-muted px-3 py-1 rounded text-sm flex-1">sk_test_abc123xyz789</code>
        <CopyButtonPro textToCopy="sk_test_abc123xyz789" size="sm" variant="outline" />
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground min-w-[100px]">Webhook:</span>
        <code className="bg-muted px-3 py-1 rounded text-sm flex-1">https://api.example.com/webhook</code>
        <CopyButtonPro textToCopy="https://api.example.com/webhook" size="sm" variant="outline" />
      </div>
    </div>
  ),
};

