import type { Meta, StoryObj } from '@storybook/react';
import { CopyButtonPro, useCopyToClipboard } from '../../../../components/variants/copy-button/copy-button-pro';
import { useState } from 'react';
import { Button } from '@c4/reactui';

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
    variant: 'secondary',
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
 * Multiple copy buttons with different content.
 */
export const MultipleCopyButtons: Story = {
  render: () => (
    <div className="space-y-3">
      <div className="space-y-4 max-w-lg">
        <p className="text-sm text-muted-foreground">
          Install the package using:{' '}
          <code className="bg-muted px-2 py-1 rounded text-sm flex-1">npm install @c4/reactui</code>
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
/**
 * Code block example with inline copy functionality.
 * Shows how to integrate copy feature into complex UI patterns.
 */
export const CodeBlockWithCopy: Story = {
  render: () => {
    const CodeBlock = () => {
      const { copied, copyToClipboard } = useCopyToClipboard({
        copiedDuration: 1500,
      });

      const codeSnippet = `function greet(name: string) {
  return \`Hello, \${name}!\`;
}`;

      return (
        <div className="relative w-96">
          <p className='mb-3'>
            Code block example with inline copy functionality.
            Shows how to integrate copy feature hook into complex UI patterns
          </p>

          <pre className="bg-gray-400 text-slate-900 p-4 rounded-lg overflow-x-auto">
            <code className="text-sm">{codeSnippet}</code>
          </pre>
          <Button
            onClick={() => copyToClipboard(codeSnippet)}
            className="mt-4"
          >
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>
      );
    };

    return <CodeBlock />;
  },
  parameters: {
    docs: {
      description: {
        story: 'A practical example showing a code block with an inline copy button. This pattern is common in documentation and technical content.',
      },
    },
  },
};

/**
 * Table row with click-to-copy functionality.
 * Demonstrates triggering copy from non-button elements.
 */
export const TableWithCopyOnClick: Story = {
  render: () => {
    const CopyableTable = () => {
      const { copied, copyToClipboard } = useCopyToClipboard();
      const [copiedRow, setCopiedRow] = useState<number | null>(null);

      const data = [
        { id: 1, name: 'API Key', value: 'sk_test_1234567890abcdef' },
        { id: 2, name: 'Secret Token', value: 'token_9876543210fedcba' },
        { id: 3, name: 'Webhook URL', value: 'https://api.example.com/webhook' },
      ];

      const handleRowClick = async (rowId: number, value: string) => {
        await copyToClipboard(value);
        setCopiedRow(rowId);
        setTimeout(() => setCopiedRow(null), 2000);
      };

      return (
        <div className="w-full max-w-2xl">
          <p>Table row with click-to-copy functionality.
            Demonstrates triggering copy from non-button elements.</p>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3 font-semibold">Name</th>
                <th className="text-left p-3 font-semibold">Value</th>
                <th className="text-center p-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr
                  key={row.id}
                  className="border-b hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => handleRowClick(row.id, row.value)}
                >
                  <td className="p-3">{row.name}</td>
                  <td className="p-3 font-mono text-sm">{row.value}</td>
                  <td className="p-3 text-center text-sm text-muted-foreground">
                    {copiedRow === row.id ? '✓ Copied' : 'Click to copy'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    };

    return <CopyableTable />;
  },
  parameters: {
    docs: {
      description: {
        story: 'Example of a table where clicking any row copies its value. This shows how the hook enables copy functionality on any clickable element, not just buttons.',
      },
    },
  },
};


