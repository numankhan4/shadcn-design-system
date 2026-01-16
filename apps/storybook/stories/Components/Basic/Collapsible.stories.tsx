import * as React from "react";
import { ChevronsUpDown, ChevronDown, Folder } from "@c4/shad-icons";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@c4/reactui/components/ui/collapsible";
import { Checkbox } from "@c4/reactui/components/ui/checkbox";

import { expect, userEvent } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/react-vite";

/**
 * An interactive component which expands/collapses a panel.
 */
const meta = {
  title: "Components/Basic/Collapsible",
  component: Collapsible,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: 'An interactive component which expands/collapses a panel.'
      }
    },
  },
  argTypes: {
    disabled: {
      control: 'boolean',
      description: 'Disable the collapsible component',
    },
  },
  args: {
    className: "w-96",
    disabled: false,
  },
} satisfies Meta<typeof Collapsible>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the collapsible.
 */
export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="flex w-[340px] sm:w-[350px] flex-col gap-2"
      >
        <div className="flex items-center justify-between gap-4 px-4">
          <h4 className="text-sm font-semibold">
            @peduarte starred 3 repositories
          </h4>
          <CollapsibleTrigger asChild>
            <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors">
              <ChevronsUpDown className="h-4 w-4" />
              <span className="sr-only">Toggle</span>
            </button>
          </CollapsibleTrigger>
        </div>
        <div className="rounded-md border px-4 py-2 font-mono text-sm">
          @radix-ui/primitives
        </div>
        <CollapsibleContent className="flex flex-col gap-2">
          <div className="rounded-md border px-4 py-2 font-mono text-sm">
            @radix-ui/colors
          </div>
          <div className="rounded-md border px-4 py-2 font-mono text-sm">
            @stitches/react
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic collapsible showing starred repositories with a toggle button.'
      }
    }
  }
};

/**
 * Use the `disabled` prop to disable the interaction.
 */
export const Disabled: Story = {
  render: () => (
    <div className="w-full w-[340px] sm:w-[350px]">
      <Collapsible className="w-[340px] sm:w-[350px]" disabled>
        <CollapsibleTrigger 
          className="flex h-9 w-full items-center justify-between rounded-lg border border-[var(--input)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)] opacity-50 cursor-not-allowed"
        >
          <span>Disabled collapsible</span>
          <ChevronsUpDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-2">
          <div className="flex h-9 items-center rounded-lg border border-[var(--input)] px-4 py-2 text-sm text-[var(--foreground)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]">
            This content cannot be accessed.
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Disabled state with reduced opacity and cursor-not-allowed.'
      }
    }
  }
};

/**
 * Bordered variant with folder structure and nested collapsibles.
 */
export const Bordered: Story = {
  render: () => {
    const [openFolders, setOpenFolders] = React.useState<Record<string, boolean>>({
      root: true,
      components: false,
      utils: false,
    });

    const toggleFolder = (key: string) => {
      setOpenFolders(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
      <div className="w-[340px] sm:w-[350px] rounded-lg border border-[var(--border)]">
        <Collapsible open={openFolders.root} onOpenChange={() => toggleFolder('root')}>
          <CollapsibleTrigger 
            className="flex h-8 w-full items-center justify-between px-4 py-2 text-sm font-medium hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
          >
            <div className="flex items-center gap-2">
              <Folder className="h-4 w-4" />
              <span>Project Root</span>
            </div>
            <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.root ? 'rotate-180' : ''}`} />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <Collapsible open={openFolders.components} onOpenChange={() => toggleFolder('components')}>
              <CollapsibleTrigger 
                className="flex h-8 w-full items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Folder className="h-4 w-4" />
                  <span>components</span>
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.components ? 'rotate-180' : ''}`} />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="flex h-8 items-center px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                  <span>Button.tsx</span>
                </div>
                <div className="flex h-8 items-center px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                  <span>Input.tsx</span>
                </div>
              </CollapsibleContent>
            </Collapsible>
            
            <Collapsible open={openFolders.utils} onOpenChange={() => toggleFolder('utils')}>
              <CollapsibleTrigger 
                className="flex h-8 w-full items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Folder className="h-4 w-4" />
                  <span>utils</span>
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.utils ? 'rotate-180' : ''}`} />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="flex h-8 items-center px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                  <span>helpers.ts</span>
                </div>
              </CollapsibleContent>
            </Collapsible>

            <div className="flex h-8 items-center px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
              <span>package.json</span>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Bordered variant with folder structure showing nested collapsibles. Features folder icons for parent folders, chevron indicators, and no shadows. Main trigger is 32px height.'
      }
    }
  }
};

/**
 * Bordered variant with checkboxes for selection.
 */
export const BorderedWithCheckbox: Story = {
  render: () => {
    const [openFolders, setOpenFolders] = React.useState<Record<string, boolean>>({
      root: true,
      components: false,
    });

    const [selectedItems, setSelectedItems] = React.useState<string[]>([]);

    const toggleFolder = (key: string) => {
      setOpenFolders(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const toggleSelection = (item: string) => {
      setSelectedItems(prev => 
        prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
      );
    };

    return (
      <div className="w-[340px] sm:w-[350px] rounded-lg border border-[var(--border)]">
        <Collapsible open={openFolders.root} onOpenChange={() => toggleFolder('root')}>
          <CollapsibleTrigger 
            className="flex h-8 w-full items-center justify-between px-4 py-2 text-sm font-medium hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
          >
            <div className="flex items-center gap-2">
              <Folder className="h-4 w-4" />
              <span>Select Files</span>
            </div>
            <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.root ? 'rotate-180' : ''}`} />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <Collapsible open={openFolders.components} onOpenChange={() => toggleFolder('components')}>
              <CollapsibleTrigger 
                className="flex h-8 w-full items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Folder className="h-4 w-4" />
                  <span>components</span>
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.components ? 'rotate-180' : ''}`} />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="flex h-8 items-center justify-between px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                  <span id="file-button-tsx">Button.tsx</span>
                  <Checkbox 
                    checked={selectedItems.includes('Button.tsx')}
                    onCheckedChange={() => toggleSelection('Button.tsx')}
                    className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
                    aria-labelledby="file-button-tsx"
                  />
                </div>
                <div className="flex h-8 items-center justify-between px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                  <span id="file-input-tsx">Input.tsx</span>
                  <Checkbox 
                    checked={selectedItems.includes('Input.tsx')}
                    onCheckedChange={() => toggleSelection('Input.tsx')}
                    className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
                    aria-labelledby="file-input-tsx"
                  />
                </div>
              </CollapsibleContent>
            </Collapsible>
            
            <div className="flex h-8 items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
              <span id="file-app-tsx">App.tsx</span>
              <Checkbox 
                checked={selectedItems.includes('App.tsx')}
                onCheckedChange={() => toggleSelection('App.tsx')}
                className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
                aria-labelledby="file-app-tsx"
              />
            </div>

            <div className="flex h-8 items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
              <span id="file-package-json">package.json</span>
              <Checkbox 
                checked={selectedItems.includes('package.json')}
                onCheckedChange={() => toggleSelection('package.json')}
                className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
                aria-labelledby="file-package-json"
              />
            </div>

            <div className="flex h-8 items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
              <span id="file-readme-md">README.md</span>
              <Checkbox 
                checked={selectedItems.includes('README.md')}
                onCheckedChange={() => toggleSelection('README.md')}
                className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
                aria-labelledby="file-readme-md"
              />
            </div>
          </CollapsibleContent>
        </Collapsible>

        {selectedItems.length > 0 && (
          <div className="px-4 py-2 text-xs text-muted-foreground">
            Selected: {selectedItems.join(', ')}
          </div>
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Bordered variant with checkboxes for file selection. Leaf elements have checkboxes instead of folder icons. No shadows on elements, only on checkboxes.'
      }
    }
  }
};

export const ShouldOpenClose: Story = {
  name: "when collapsable trigger is clicked, should show content",
  tags: ["!dev", "!autodocs"],
  render: () => {
    const [isOpen, setIsOpen] = React.useState(false);
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-[350px] space-y-2">
        <div className="flex items-center justify-between space-x-4 px-4">
          <h4 className="text-sm font-semibold">Can I use this in my project?</h4>
          <CollapsibleTrigger asChild>
            <button className="w-9 h-9 p-0 rounded-md hover:bg-accent">
              <ChevronsUpDown className="h-4 w-4" />
              <span className="sr-only">Toggle</span>
            </button>
          </CollapsibleTrigger>
        </div>
        <div className="rounded-md border px-4 py-3 font-mono text-sm">
          Yes. Free to use for personal and commercial projects.
        </div>
        <CollapsibleContent className="space-y-2">
          <div className="rounded-md border px-4 py-3 font-mono text-sm">
            No need to credit, but it would be appreciated.
          </div>
          <div className="rounded-md border px-4 py-3 font-mono text-sm">
            Check out the documentation for more details.
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  },
  play: async ({ canvas, step }) => {
    const trigger = await canvas.findByRole("button");

    await step("Open the collapsible", async () => {
      await userEvent.click(trigger, { delay: 100 });
      expect(await canvas.queryByText(/yes/i, { exact: true })).toBeVisible();
    });

    await step("Close the collapsible", async () => {
      await userEvent.click(trigger, { delay: 100 });
      expect(await canvas.queryByText(/yes/i, { exact: true })).toBeNull();
    });
  },
};
