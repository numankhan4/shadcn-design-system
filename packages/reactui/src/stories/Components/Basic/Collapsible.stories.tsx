import * as React from "react";
import { ChevronsUpDown, ChevronDown, Folder } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../components/ui/collapsible";
import { Checkbox } from "../../../components/ui/checkbox";

import { expect, userEvent } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/react";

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
        className="flex w-[350px] flex-col gap-2"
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
    <div className="w-full max-w-md">
      <Collapsible disabled>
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
      src: false,
      components: false,
      utils: false,
      assets: false,
    });

    const toggleFolder = (key: string) => {
      setOpenFolders(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
      <div className="w-full max-w-md rounded-lg border border-[var(--border)]">
        <Collapsible open={openFolders.root} onOpenChange={() => toggleFolder('root')}>
          <CollapsibleTrigger 
            className="flex h-8 w-full items-center justify-between rounded-t-lg border-b border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
          >
            <div className="flex items-center gap-2">
              <Folder className="h-4 w-4" />
              <span>Project Root</span>
            </div>
            <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.root ? 'rotate-180' : ''}`} />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="border-b border-[var(--border)]">
              <Collapsible open={openFolders.src} onOpenChange={() => toggleFolder('src')}>
                <CollapsibleTrigger 
                  className="flex h-8 w-full items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Folder className="h-4 w-4" />
                    <span>src</span>
                  </div>
                  <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.src ? 'rotate-180' : ''}`} />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <Collapsible open={openFolders.components} onOpenChange={() => toggleFolder('components')}>
                    <CollapsibleTrigger 
                      className="flex h-8 w-full items-center justify-between px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Folder className="h-4 w-4" />
                        <span>components</span>
                      </div>
                      <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.components ? 'rotate-180' : ''}`} />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="flex h-8 items-center px-4 py-2 pl-16 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                        <div className="flex items-center gap-2">
                          <Folder className="h-4 w-4" />
                          <span>Button.tsx</span>
                        </div>
                      </div>
                      <div className="flex h-8 items-center px-4 py-2 pl-16 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                        <div className="flex items-center gap-2">
                          <Folder className="h-4 w-4" />
                          <span>Input.tsx</span>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                  
                  <Collapsible open={openFolders.utils} onOpenChange={() => toggleFolder('utils')}>
                    <CollapsibleTrigger 
                      className="flex h-8 w-full items-center justify-between px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Folder className="h-4 w-4" />
                        <span>utils</span>
                      </div>
                      <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.utils ? 'rotate-180' : ''}`} />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="flex h-8 items-center px-4 py-2 pl-16 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                        <div className="flex items-center gap-2">
                          <Folder className="h-4 w-4" />
                          <span>helpers.ts</span>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </CollapsibleContent>
              </Collapsible>
            </div>

            <div className="border-b border-[var(--border)]">
              <Collapsible open={openFolders.assets} onOpenChange={() => toggleFolder('assets')}>
                <CollapsibleTrigger 
                  className="flex h-8 w-full items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Folder className="h-4 w-4" />
                    <span>assets</span>
                  </div>
                  <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.assets ? 'rotate-180' : ''}`} />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="flex h-8 items-center px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                    <div className="flex items-center gap-2">
                      <Folder className="h-4 w-4" />
                      <span>logo.svg</span>
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>

            <div className="flex h-8 items-center px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
              <div className="flex items-center gap-2">
                <Folder className="h-4 w-4" />
                <span>package.json</span>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Bordered variant with folder structure showing nested collapsibles. Features folder icons, chevron indicators, and no shadows. Main trigger is 32px height with border and radius.'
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
      src: false,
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
      <div className="w-full max-w-md rounded-lg border border-[var(--border)]">
        <Collapsible open={openFolders.root} onOpenChange={() => toggleFolder('root')}>
          <CollapsibleTrigger 
            className="flex h-8 w-full items-center justify-between rounded-t-lg border-b border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
          >
            <div className="flex items-center gap-2">
              <Folder className="h-4 w-4" />
              <span>Select Files</span>
            </div>
            <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.root ? 'rotate-180' : ''}`} />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="border-b border-[var(--border)]">
              <Collapsible open={openFolders.src} onOpenChange={() => toggleFolder('src')}>
                <CollapsibleTrigger 
                  className="flex h-8 w-full items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Folder className="h-4 w-4" />
                    <span>src</span>
                  </div>
                  <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.src ? 'rotate-180' : ''}`} />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <Collapsible open={openFolders.components} onOpenChange={() => toggleFolder('components')}>
                    <CollapsibleTrigger 
                      className="flex h-8 w-full items-center justify-between px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)] transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Folder className="h-4 w-4" />
                        <span>components</span>
                      </div>
                      <ChevronDown className={`h-4 w-4 transition-transform ${openFolders.components ? 'rotate-180' : ''}`} />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="flex h-8 items-center justify-between px-4 py-2 pl-16 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                        <div className="flex items-center gap-2">
                          <Folder className="h-4 w-4" />
                          <span>Button.tsx</span>
                        </div>
                        <Checkbox 
                          checked={selectedItems.includes('Button.tsx')}
                          onCheckedChange={() => toggleSelection('Button.tsx')}
                          className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
                        />
                      </div>
                      <div className="flex h-8 items-center justify-between px-4 py-2 pl-16 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                        <div className="flex items-center gap-2">
                          <Folder className="h-4 w-4" />
                          <span>Input.tsx</span>
                        </div>
                        <Checkbox 
                          checked={selectedItems.includes('Input.tsx')}
                          onCheckedChange={() => toggleSelection('Input.tsx')}
                          className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
                        />
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                  
                  <div className="flex h-8 items-center justify-between px-4 py-2 pl-12 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
                    <div className="flex items-center gap-2">
                      <Folder className="h-4 w-4" />
                      <span>App.tsx</span>
                    </div>
                    <Checkbox 
                      checked={selectedItems.includes('App.tsx')}
                      onCheckedChange={() => toggleSelection('App.tsx')}
                      className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
                    />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>

            <div className="flex h-8 items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
              <div className="flex items-center gap-2">
                <Folder className="h-4 w-4" />
                <span>package.json</span>
              </div>
              <Checkbox 
                checked={selectedItems.includes('package.json')}
                onCheckedChange={() => toggleSelection('package.json')}
                className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
              />
            </div>

            <div className="flex h-8 items-center justify-between px-4 py-2 pl-8 text-sm hover:bg-[color-mix(in_srgb,var(--accent)_50%,transparent)]">
              <div className="flex items-center gap-2">
                <Folder className="h-4 w-4" />
                <span>README.md</span>
              </div>
              <Checkbox 
                checked={selectedItems.includes('README.md')}
                onCheckedChange={() => toggleSelection('README.md')}
                className="border-[var(--input)] shadow-[0_1px_2px_0_rgba(20,52,203,0.05)]"
              />
            </div>
          </CollapsibleContent>
        </Collapsible>

        {selectedItems.length > 0 && (
          <div className="border-t border-[var(--border)] px-4 py-2 text-xs text-muted-foreground">
            Selected: {selectedItems.join(', ')}
          </div>
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Bordered variant with checkboxes for file selection. Inside elements have checkboxes instead of chevron icons. No shadows on elements, only on checkboxes.'
      }
    }
  }
};

export const ShouldOpenClose: Story = {
  name: "when collapsable trigger is clicked, should show content",
  tags: ["!dev", "!autodocs"],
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
