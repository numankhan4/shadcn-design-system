/**
 * @file Kbd.stories.tsx
 * @description Keyboard input display component stories
 */

import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Kbd, KbdGroup } from '@c4/reactui/components/ui/kbd';
import { Button } from '@c4/reactui/components/ui/Button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@c4/reactui/components/ui/tooltip';

const meta: Meta = {
  title: "Components/Basic/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
The Kbd component is used to display keyboard keys and keyboard shortcuts. 
It renders keyboard input in a visually distinct way, making it perfect for displaying hotkeys and command documentation.

## Features

- **Single Key Display**: Show individual keyboard keys
- **Key Combinations**: Group multiple keys together for shortcuts
- **Symbol Support**: Use keyboard symbols (⌘, ⇧, ⌥, ⏎, etc.)
- **Composable**: Works with Buttons, Tooltips, and other components
- **Accessible**: Semantic HTML with proper styling
- **Customizable**: Support for custom className and styling

## Usage

\`\`\`tsx
import { Kbd, KbdGroup } from "@c4/reactui";

// Single key
<Kbd>Ctrl</Kbd>

// Key combination
<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <Kbd>B</Kbd>
</KbdGroup>

// With separator
<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <span>+</span>
  <Kbd>B</Kbd>
</KbdGroup>
\`\`\`
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// ============================================================================
// Story Components
// ============================================================================

const BasicStory: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground">Single Keys</h3>
        <div className="flex flex-wrap gap-3">
          <Kbd>Ctrl</Kbd>
          <Kbd>⏎</Kbd>
          <Kbd>Esc</Kbd>
          <Kbd>Space</Kbd>
          <Kbd>Tab</Kbd>
        </div>
      </div>
    </div>
  );
};

const SymbolsStory: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground">Keyboard Symbols</h3>
        <div className="flex flex-wrap gap-3">
          <div className="flex flex-col gap-2 items-center">
            <Kbd>⌘</Kbd>
            <span className="text-xs text-muted-foreground">Command</span>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <Kbd>⌃</Kbd>
            <span className="text-xs text-muted-foreground">Control</span>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <Kbd>⌥</Kbd>
            <span className="text-xs text-muted-foreground">Option</span>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <Kbd>⇧</Kbd>
            <span className="text-xs text-muted-foreground">Shift</span>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <Kbd>⏎</Kbd>
            <span className="text-xs text-muted-foreground">Return</span>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <Kbd>⌫</Kbd>
            <span className="text-xs text-muted-foreground">Backspace</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const GroupStory: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Windows/Linux Shortcuts</h3>
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Save</p>
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <span className="text-muted-foreground">+</span>
                <Kbd>S</Kbd>
              </KbdGroup>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Copy</p>
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <span className="text-muted-foreground">+</span>
                <Kbd>C</Kbd>
              </KbdGroup>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Paste</p>
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <span className="text-muted-foreground">+</span>
                <Kbd>V</Kbd>
              </KbdGroup>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Mac Shortcuts</h3>
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Command Palette</p>
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <span className="text-muted-foreground">+</span>
                <Kbd>K</Kbd>
              </KbdGroup>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Toggle Sidebar</p>
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <span className="text-muted-foreground">+</span>
                <Kbd>B</Kbd>
              </KbdGroup>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ComplexStory: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Three-Key Combinations</h3>
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Redo (Windows/Linux)</p>
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <span className="text-muted-foreground">+</span>
                <Kbd>⇧</Kbd>
                <span className="text-muted-foreground">+</span>
                <Kbd>Z</Kbd>
              </KbdGroup>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Save As (Mac)</p>
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <span className="text-muted-foreground">+</span>
                <Kbd>⇧</Kbd>
                <span className="text-muted-foreground">+</span>
                <Kbd>S</Kbd>
              </KbdGroup>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Mac Modifier Keys</h3>
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>⌃</Kbd>
            <Kbd>⌥</Kbd>
            <Kbd>⇧</Kbd>
          </KbdGroup>
        </div>
      </div>
    </div>
  );
};

const InlineStory: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-8 p-8 max-w-2xl">
      <div className="space-y-4">
        <p className="text-sm">
          Press <Kbd>?</Kbd> to open the help menu
        </p>
        <p className="text-sm">
          Use <KbdGroup><Kbd>Ctrl</Kbd><span>+</span><Kbd>K</Kbd></KbdGroup> to open the command palette
        </p>
        <p className="text-sm">
          Navigate with <KbdGroup><Kbd>↑</Kbd><Kbd>↓</Kbd></KbdGroup> and press <Kbd>Enter</Kbd> to select
        </p>
      </div>
    </div>
  );
};

const ButtonStory: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <div className="flex flex-wrap gap-4">
        <Button variant="outline" size="sm" className="pr-2">
          Accept <Kbd>⏎</Kbd>
        </Button>
        <Button variant="outline" size="sm" className="pr-2">
          Cancel <Kbd>Esc</Kbd>
        </Button>
        <Button variant="outline" size="sm" className="pr-2">
          Save <Kbd>Ctrl+S</Kbd>
        </Button>
        <Button variant="outline" size="sm" className="pr-2">
          Search <Kbd>Ctrl+/</Kbd>
        </Button>
      </div>
    </div>
  );
};

const TooltipStory: React.FC = () => {
  return (
    <div className="flex flex-col items-center gap-8 p-8">
      <div className="flex flex-wrap gap-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="sm" variant="outline">
              Save
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <div className="flex items-center gap-2">
              Save Changes <Kbd>Ctrl+S</Kbd>
            </div>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="sm" variant="outline">
              Print
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <div className="flex items-center gap-2">
              Print Document{" "}
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <span>+</span>
                <Kbd>P</Kbd>
              </KbdGroup>
            </div>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="sm" variant="outline">
              Format
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <div className="flex items-center gap-2">
              Format Selection{" "}
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <span>+</span>
                <Kbd>⇧</Kbd>
                <span>+</span>
                <Kbd>F</Kbd>
              </KbdGroup>
            </div>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};

const SettingsStory: React.FC = () => {
  const shortcuts = [
    { action: "Search", keys: ["Ctrl", "K"] },
    { action: "Save", keys: ["Ctrl", "S"] },
    { action: "Open", keys: ["Ctrl", "O"] },
    { action: "Close Tab", keys: ["Ctrl", "W"] },
    { action: "Undo", keys: ["Ctrl", "Z"] },
    { action: "Redo", keys: ["Ctrl", "Shift", "Z"] },
  ];

  return (
    <div className="flex flex-col items-center p-8 max-w-2xl">
      <div className="w-full space-y-4">
        <h2 className="text-lg font-semibold">Keyboard Shortcuts</h2>
        <div className="space-y-2">
          {shortcuts.map((shortcut) => (
            <div
              key={shortcut.action}
              className="flex justify-between items-center p-3 border rounded-lg bg-muted/30"
            >
              <span className="text-sm">{shortcut.action}</span>
              <KbdGroup>
                {shortcut.keys.map((key) => (
                  <React.Fragment key={key}>
                    {shortcut.keys.indexOf(key) > 0 && <span className="text-muted-foreground text-xs">+</span>}
                    <Kbd>{key}</Kbd>
                  </React.Fragment>
                ))}
              </KbdGroup>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// Story Exports
// ============================================================================

export const Basic: Story = {
  render: () => <BasicStory />,
  parameters: {
    docs: {
      description: {
        story: "Display individual keyboard keys.",
      },
      source: {
        code: `import { Kbd } from "@c4/reactui";

export function BasicKbd() {
  return (
    <div className="flex flex-wrap gap-3">
      <Kbd>Ctrl</Kbd>
      <Kbd>⏎</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Space</Kbd>
      <Kbd>Tab</Kbd>
    </div>
  );
}`,
      },
    },
  },
};

export const Symbols: Story = {
  render: () => <SymbolsStory />,
  parameters: {
    docs: {
      description: {
        story: "Display keyboard symbols for modifier keys and special characters.",
      },
      source: {
        code: `import { Kbd } from "@c4/reactui";

export function KeyboardSymbols() {
  return (
    <div className="flex flex-wrap gap-3">
      <Kbd>⌘</Kbd>  {/* Command */}
      <Kbd>⌃</Kbd>  {/* Control */}
      <Kbd>⌥</Kbd>  {/* Option */}
      <Kbd>⇧</Kbd>  {/* Shift */}
      <Kbd>⏎</Kbd>  {/* Return */}
      <Kbd>⌫</Kbd>  {/* Backspace */}
    </div>
  );
}`,
      },
    },
  },
};

export const Groups: Story = {
  render: () => <GroupStory />,
  parameters: {
    docs: {
      description: {
        story: "Group multiple keys together to display keyboard shortcuts and combinations.",
      },
      source: {
        code: `import { Kbd, KbdGroup } from "@c4/reactui";

export function KeyboardShortcuts() {
  return (
    <div className="space-y-4">
      <div>
        <p>Save</p>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>S</Kbd>
        </KbdGroup>
      </div>

      <div>
        <p>Command Palette (Mac)</p>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <span>+</span>
          <Kbd>K</Kbd>
        </KbdGroup>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

export const Complex: Story = {
  render: () => <ComplexStory />,
  parameters: {
    docs: {
      description: {
        story: "Display complex key combinations with three or more keys.",
      },
      source: {
        code: `import { Kbd, KbdGroup } from "@c4/reactui";

export function ComplexShortcuts() {
  return (
    <div className="space-y-4">
      <div>
        <p>Redo (Windows/Linux)</p>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>⇧</Kbd>
          <span>+</span>
          <Kbd>Z</Kbd>
        </KbdGroup>
      </div>

      <div>
        <p>Save As (Mac)</p>
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <span>+</span>
          <Kbd>⇧</Kbd>
          <span>+</span>
          <Kbd>S</Kbd>
        </KbdGroup>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

export const Inline: Story = {
  render: () => <InlineStory />,
  parameters: {
    docs: {
      description: {
        story: "Use Kbd components inline with text for help messages and instructions.",
      },
      source: {
        code: `import { Kbd, KbdGroup } from "@c4/reactui";

export function InlineKbd() {
  return (
    <div className="space-y-4">
      <p>
        Press <Kbd>?</Kbd> to open the help menu
      </p>
      <p>
        Use <KbdGroup><Kbd>Ctrl</Kbd><span>+</span><Kbd>K</Kbd></KbdGroup> to open the command palette
      </p>
      <p>
        Navigate with <KbdGroup><Kbd>↑</Kbd><Kbd>↓</Kbd></KbdGroup> and press <Kbd>Enter</Kbd> to select
      </p>
    </div>
  );
}`,
      },
    },
  },
};

export const WithButton: Story = {
  render: () => <ButtonStory />,
  parameters: {
    docs: {
      description: {
        story: "Display keyboard shortcuts inside Button components.",
      },
      source: {
        code: `import { Button } from "@c4/reactui";
import { Kbd } from "@c4/reactui";

export function ButtonWithKbd() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button variant="outline" size="sm" className="pr-2">
        Accept <Kbd>⏎</Kbd>
      </Button>
      <Button variant="outline" size="sm" className="pr-2">
        Cancel <Kbd>Esc</Kbd>
      </Button>
      <Button variant="outline" size="sm" className="pr-2">
        Save <Kbd>Ctrl+S</Kbd>
      </Button>
    </div>
  );
}`,
      },
    },
  },
};

export const WithTooltip: Story = {
  render: () => <TooltipStory />,
  parameters: {
    docs: {
      description: {
        story: "Display keyboard shortcuts in tooltips for improved discoverability.",
      },
      source: {
        code: `import { Button } from "@c4/reactui";
import { Kbd, KbdGroup } from "@c4/reactui";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@c4/reactui";

export function TooltipWithKbd() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button size="sm" variant="outline">
          Save
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <div className="flex items-center gap-2">
          Save Changes <Kbd>Ctrl+S</Kbd>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}`,
      },
    },
  },
};

export const Settings: Story = {
  render: () => <SettingsStory />,
  parameters: {
    docs: {
      description: {
        story: "Display a list of keyboard shortcuts, commonly used in settings or help pages.",
      },
      source: {
        code: `import { Kbd, KbdGroup } from "@c4/reactui";

export function KeyboardShortcutsList() {
  const shortcuts = [
    { action: "Search", keys: ["Ctrl", "K"] },
    { action: "Save", keys: ["Ctrl", "S"] },
    { action: "Open", keys: ["Ctrl", "O"] },
    { action: "Close Tab", keys: ["Ctrl", "W"] },
    { action: "Undo", keys: ["Ctrl", "Z"] },
    { action: "Redo", keys: ["Ctrl", "Shift", "Z"] },
  ];

  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold">Keyboard Shortcuts</h2>
      {shortcuts.map((shortcut) => (
        <div
          key={shortcut.action}
          className="flex justify-between items-center p-3 border rounded-lg'
        >
          <span>{shortcut.action}</span>
          <KbdGroup>
            {shortcut.keys.map((key) => (
              <React.Fragment key={key}>
                {shortcut.keys.indexOf(key) > 0 && <span>+</span>}
                <Kbd>{key}</Kbd>
              </React.Fragment>
            ))}
          </KbdGroup>
        </div>
      ))}
    </div>
  );
}`,
      },
    },
  },
};
