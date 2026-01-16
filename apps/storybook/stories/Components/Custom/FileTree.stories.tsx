/**
 * @file FileTree.stories.tsx
 * @description File Tree component stories
 */

import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { File, Folder, Tree } from '@c4/reactui/components/custom/index';

const meta: Meta = {
  title: "Components/Custom/File Tree",
  component: Tree,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
The FileTree component provides a modular, composable file tree interface built with shadcn/ui principles. It offers a flexible API for displaying hierarchical file structures with expandable folders and selectable files.

## Features

- **Modular Design**: Composable Tree, Folder, and File components
- **Accessibility**: Full keyboard navigation and screen reader support
- **Selection Management**: Controlled and uncontrolled selection states
- **Expansion Control**: Expandable/collapsible folder states
- **Custom Icons**: Support for custom file and folder icons
- **Theme Support**: Automatic theming for light and dark modes
- **TypeScript**: Full type safety with comprehensive interfaces


## Usage

Import the components and use them together to create file tree structures:

\`\`\`tsx
import { File, Folder, Tree } from "@c4/reactui";

export default function FileTreeDemo() {
  return (
    <div className="bg-background relative flex h-[300px] w-1/2 flex-col items-center justify-center overflow-hidden rounded-lg border">
      <Tree
        className="bg-background overflow-hidden rounded-md p-2"
        initialSelectedId="7"
        initialExpandedItems={[
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "10",
          "11",
        ]}
      >
        <Folder element="src" value="1">
          <Folder value="2" element="app">
            <File value="3">
              <p>layout.tsx</p>
            </File>
            <File value="4">
              <p>page.tsx</p>
            </File>
          </Folder>
          <Folder value="5" element="components">
            <Folder value="6" element="ui">
              <File value="7">
                <p>button.tsx</p>
              </File>
            </Folder>
            <File value="8">
              <p>header.tsx</p>
            </File>
            <File value="9">
              <p>footer.tsx</p>
            </File>
          </Folder>
          <Folder value="10" element="lib">
            <File value="11">
              <p>utils.ts</p>
            </File>
          </Folder>
        </Folder>
      </Tree>
    </div>
  );
}
\`\`\`

## API Reference

### Tree

The root container component that manages the overall state of the file tree.

**Props:**

- \`initialSelectedId?: string\` - The ID of the initially selected item
- \`initialExpandedItems?: string[]\` - Array of IDs for initially expanded folders
- \`onSelectionChange?: (selectedId: string | null) => void\` - Callback when selection changes
- \`onExpansionChange?: (expandedIds: string[]) => void\` - Callback when expansion changes
- \`showSelection?: boolean\` - Whether to show selection indicators (default: true)
- \`fileIcon?: React.ComponentType\` - Custom icon for files
- \`folderIcon?: React.ComponentType\` - Custom icon for collapsed folders
- \`folderOpenIcon?: React.ComponentType\` - Custom icon for expanded folders

### Folder

Represents a folder that can contain files and other folders. Supports expansion/collapse.

**Props:**

- \`value: string\` - Unique identifier for the folder
- \`element: string\` - Display name of the folder
- \`defaultExpanded?: boolean\` - Whether the folder starts expanded
- \`isSelectable?: boolean\` - Whether the folder can be selected (default: true)
- \`icon?: React.ComponentType\` - Custom icon for this folder

### File

Represents an individual file item in the tree.

**Props:**

- \`value: string\` - Unique identifier for the file
- \`isSelectable?: boolean\` - Whether the file can be selected (default: true)
- \`icon?: React.ComponentType\` - Custom icon for this file

## Keyboard Navigation

- **Arrow Right**: Expand folder or move to child
- **Arrow Left**: Collapse folder or move to parent
- **Enter/Space**: Select item
- **Tab**: Move to next focusable element

## Accessibility

The FileTree component follows WAI-ARIA guidelines for tree widgets:

- Uses \`role="tree"\` for the container
- Uses \`role="treeitem"\` for folders and files
- Implements \`aria-expanded\` for folder states
- Supports \`aria-selected\` for selection states
- Full keyboard navigation support
- Screen reader announcements for state changes

## Customization

### Custom Icons

\`\`\`tsx
import { FileIcon, FolderIcon, FolderOpenIcon } from "@c4/shad-icons";

<Tree
  fileIcon={FileIcon}
  folderIcon={FolderIcon}
  folderOpenIcon={FolderOpenIcon}
>
  {/* Your tree content */}
</Tree>
\`\`\`

### Controlled State

\`\`\`tsx
const [selectedId, setSelectedId] = useState<string | null>("file-1");
const [expandedItems, setExpandedItems] = useState<string[]>(["folder-1']);

<Tree
  initialSelectedId={selectedId}
  initialExpandedItems={expandedItems}
  onSelectionChange={setSelectedId}
  onExpansionChange={setExpandedItems}
>
  {/* Your tree content */}
</Tree>
\`\`\`

## Styling

The component uses Tailwind CSS classes and can be customized via the \`className\` prop. It automatically adapts to your theme's color scheme.

## Examples

See the story examples below for various usage patterns including basic trees, deep nesting, and controlled state management.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// ============================================================================
// Sample Data
// ============================================================================

const SAMPLE_ELEMENTS = [
  {
    id: "1",
    isSelectable: true,
    name: "src",
    children: [
      {
        id: "2",
        isSelectable: true,
        name: "app",
        children: [
          {
            id: "3",
            isSelectable: true,
            name: "layout.tsx",
          },
          {
            id: "4",
            isSelectable: true,
            name: "page.tsx",
          },
          {
            id: "5",
            isSelectable: true,
            name: "globals.css",
          },
        ],
      },
      {
        id: "6",
        isSelectable: true,
        name: "components",
        children: [
          {
            id: "7",
            isSelectable: true,
            name: "ui",
            children: [
              {
                id: "8",
                isSelectable: true,
                name: "button.tsx",
              },
              {
                id: "9",
                isSelectable: true,
                name: "input.tsx",
              },
            ],
          },
          {
            id: "10",
            isSelectable: true,
            name: "header.tsx",
          },
          {
            id: "11",
            isSelectable: true,
            name: "footer.tsx",
          },
        ],
      },
      {
        id: "12",
        isSelectable: true,
        name: "lib",
        children: [
          {
            id: "13",
            isSelectable: true,
            name: "utils.ts",
          },
          {
            id: "14",
            isSelectable: true,
            name: "cn.ts",
          },
        ],
      },
      {
        id: "15",
        isSelectable: true,
        name: "types",
        children: [
          {
            id: "16",
            isSelectable: true,
            name: "index.ts",
          },
        ],
      },
    ],
  },
];

// ============================================================================
// Story Components
// ============================================================================

const BasicTreeStory: React.FC = () => {
  return (
    <div className="w-80 h-96 border rounded-lg bg-background">
      <Tree
        className="h-full"
        initialSelectedId="8"
        initialExpandedItems={["1", "6", "7"]}
      >
        <Folder element="src" value="1">
          <Folder value="6" element="components">
            <Folder value="7" element="ui">
              <File value="8">
                <p>button.tsx</p>
              </File>
              <File value="9">
                <p>input.tsx</p>
              </File>
            </Folder>
            <File value="10">
              <p>header.tsx</p>
            </File>
            <File value="11">
              <p>footer.tsx</p>
            </File>
          </Folder>
          <Folder value="12" element="lib">
            <File value="13">
              <p>utils.ts</p>
            </File>
            <File value="14">
              <p>cn.ts</p>
            </File>
          </Folder>
        </Folder>
      </Tree>
    </div>
  );
};

const MinimalTreeStory: React.FC = () => {
  return (
    <div className="w-64 h-48 border rounded-lg bg-background">
      <Tree className="h-full">
        <Folder element="project" value="1">
          <File value="2">
            <p>README.md</p>
          </File>
          <File value="3">
            <p>package.json</p>
          </File>
        </Folder>
      </Tree>
    </div>
  );
};

const DeepNestingStory: React.FC = () => {
  return (
    <div className="w-80 h-[500px] border rounded-lg bg-background overflow-hidden">
      <Tree
        className="h-full overflow-auto"
        initialExpandedItems={["1", "2", "6", "7", "12"]}
      >
        <Folder element="very-deep-project-structure" value="1">
          <Folder value="2" element="src">
            <Folder value="3" element="components">
              <Folder value="4" element="layout">
                <Folder value="5" element="header">
                  <Folder value="6" element="navigation">
                    <Folder value="7" element="menu">
                      <File value="8">
                        <p>mobile-menu.tsx</p>
                      </File>
                      <File value="9">
                        <p>desktop-menu.tsx</p>
                      </File>
                    </Folder>
                    <File value="10">
                      <p>breadcrumb.tsx</p>
                    </File>
                  </Folder>
                  <File value="11">
                    <p>logo.tsx</p>
                  </File>
                </Folder>
                <Folder value="12" element="sidebar">
                  <File value="13">
                    <p>sidebar.tsx</p>
                  </File>
                  <File value="14">
                    <p>sidebar-item.tsx</p>
                  </File>
                </Folder>
              </Folder>
              <Folder value="15" element="forms">
                <File value="16">
                  <p>login-form.tsx</p>
                </File>
                <File value="17">
                  <p>register-form.tsx</p>
                </File>
              </Folder>
            </Folder>
            <Folder value="18" element="pages">
              <File value="19">
                <p>home.tsx</p>
              </File>
              <File value="20">
                <p>about.tsx</p>
              </File>
              <File value="21">
                <p>contact.tsx</p>
              </File>
            </Folder>
          </Folder>
          <Folder value="22" element="public">
            <File value="23">
              <p>favicon.ico</p>
            </File>
            <File value="24">
              <p>robots.txt</p>
            </File>
          </Folder>
        </Folder>
      </Tree>
    </div>
  );
};

const ControlledTreeStory: React.FC = () => {
  const [selectedId, setSelectedId] = React.useState<string | null>("8");
  const [expandedItems, setExpandedItems] = React.useState<string[]>(["1", "6", "7"]);

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Selected: {selectedId || "None"} | Expanded: {expandedItems.join(", ")}
      </div>
      <div className="w-80 h-96 border rounded-lg bg-background">
        <Tree
          className="h-full"
          initialSelectedId={selectedId || undefined}
          initialExpandedItems={expandedItems}
          onSelectionChange={setSelectedId}
          onExpansionChange={setExpandedItems}
        >
          <Folder element="src" value="1">
            <Folder value="2" element="app">
              <File value="3">
                <p>layout.tsx</p>
              </File>
              <File value="4">
                <p>page.tsx</p>
              </File>
            </Folder>
            <Folder value="6" element="components">
              <Folder value="7" element="ui">
                <File value="8">
                  <p>button.tsx</p>
                </File>
                <File value="9">
                  <p>input.tsx</p>
                </File>
              </Folder>
            </Folder>
          </Folder>
        </Tree>
      </div>
    </div>
  );
};

// ============================================================================
// Story Exports
// ============================================================================

export const Basic: Story = {
  render: () => <BasicTreeStory />,
  parameters: {
    docs: {
      description: {
        story: "A basic file tree implementation showing the fundamental usage of Tree, Folder, and File components. This example demonstrates how to create a simple project structure with initial selection and expansion states.",
      },
      source: {
        code: `import * as React from "react";
import { File, Folder, Tree } from "@c4/reactui";

export default function BasicFileTree() {
  return (
    <div className="w-80 h-96 border rounded-lg bg-background">
      <Tree
        className="h-full"
        initialSelectedId="8"
        initialExpandedItems={["1", "6", "7"]}
      >
        <Folder element="src" value="1">
          <Folder value="2" element="app">
            <File value="3">
              <p>layout.tsx</p>
            </File>
            <File value="4">
              <p>page.tsx</p>
            </File>
            <File value="5">
              <p>globals.css</p>
            </File>
          </Folder>
          <Folder value="6" element="components">
            <Folder value="7" element="ui">
              <File value="8">
                <p>button.tsx</p>
              </File>
              <File value="9">
                <p>input.tsx</p>
              </File>
            </Folder>
            <File value="10">
              <p>header.tsx</p>
            </File>
            <File value="11">
              <p>footer.tsx</p>
            </File>
          </Folder>
          <Folder value="12" element="lib">
            <File value="13">
              <p>utils.ts</p>
            </File>
            <File value="14">
              <p>cn.ts</p>
            </File>
          </Folder>
        </Folder>
      </Tree>
    </div>
  );
}`,
      },
    },
  },
};

export const Minimal: Story = {
  render: () => <MinimalTreeStory />,
  parameters: {
    docs: {
      description: {
        story: "The simplest possible file tree with just one folder containing two files. Perfect for understanding the minimum required structure and props.",
      },
      source: {
        code: `import * as React from "react";
import { File, Folder, Tree } from "@c4/reactui";

export default function MinimalFileTree() {
  return (
    <div className="w-64 h-48 border rounded-lg bg-background">
      <Tree className="h-full">
        <Folder element="project" value="1">
          <File value="2">
            <p>README.md</p>
          </File>
          <File value="3">
            <p>package.json</p>
          </File>
        </Folder>
      </Tree>
    </div>
  );
}`,
      },
    },
  },
};

export const DeepNesting: Story = {
  render: () => <DeepNestingStory />,
  parameters: {
    docs: {
      description: {
        story: "Demonstrates the component's ability to handle deeply nested folder structures. This example shows a complex project layout with multiple levels of nesting, perfect for large applications or monorepos.",
      },
      source: {
        code: `import * as React from "react";
import { File, Folder, Tree } from "@c4/reactui";

export default function DeepNestingFileTree() {
  return (
    <div className="w-80 h-[500px] border rounded-lg bg-background overflow-hidden">
      <Tree
        className="h-full overflow-auto"
        initialExpandedItems={["1", "2", "6", "7", "12"]}
      >
        <Folder element="very-deep-project-structure" value="1">
          <Folder value="2" element="src">
            <Folder value="3" element="components">
              <Folder value="4" element="layout">
                <Folder value="5" element="header">
                  <Folder value="6" element="navigation">
                    <Folder value="7" element="menu">
                      <File value="8">
                        <p>mobile-menu.tsx</p>
                      </File>
                      <File value="9">
                        <p>desktop-menu.tsx</p>
                      </File>
                    </Folder>
                    <File value="10">
                      <p>breadcrumb.tsx</p>
                    </File>
                  </Folder>
                  <File value="11">
                    <p>logo.tsx</p>
                  </File>
                </Folder>
                <Folder value="12" element="sidebar">
                  <File value="13">
                    <p>sidebar.tsx</p>
                  </File>
                  <File value="14">
                    <p>sidebar-item.tsx</p>
                  </File>
                </Folder>
              </Folder>
              <Folder value="15" element="forms">
                <File value="16">
                  <p>login-form.tsx</p>
                </File>
                <File value="17">
                  <p>register-form.tsx</p>
                </File>
              </Folder>
            </Folder>
            <Folder value="18" element="pages">
              <File value="19">
                <p>home.tsx</p>
              </File>
              <File value="20">
                <p>about.tsx</p>
              </File>
              <File value="21">
                <p>contact.tsx</p>
              </File>
            </Folder>
          </Folder>
          <Folder value="22" element="public">
            <File value="23">
              <p>favicon.ico</p>
            </File>
            <File value="24">
              <p>robots.txt</p>
            </File>
          </Folder>
        </Folder>
      </Tree>
    </div>
  );
}`,
      },
    },
  },
};

export const Controlled: Story = {
  render: () => <ControlledTreeStory />,
  parameters: {
    docs: {
      description: {
        story: "Shows how to use the FileTree with external state management. This controlled approach allows you to programmatically manage selection and expansion states, useful for complex interactions or data synchronization.",
      },
      source: {
        code: `import * as React from "react";
import { File, Folder, Tree } from "@c4/reactui";

export default function ControlledFileTree() {
  const [selectedId, setSelectedId] = React.useState<string | null>("8");
  const [expandedItems, setExpandedItems] = React.useState<string[]>(["1", "6", "7"]);

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Selected: {selectedId || "None"} | Expanded: {expandedItems.join(", ")}
      </div>
      <div className="w-80 h-96 border rounded-lg bg-background">
        <Tree
          className="h-full"
          initialSelectedId={selectedId || undefined}
          initialExpandedItems={expandedItems}
          onSelectionChange={setSelectedId}
          onExpansionChange={setExpandedItems}
        >
          <Folder element="src" value="1">
            <Folder value="2" element="app">
              <File value="3">
                <p>layout.tsx</p>
              </File>
              <File value="4">
                <p>page.tsx</p>
              </File>
            </Folder>
            <Folder value="6" element="components">
              <Folder value="7" element="ui">
                <File value="8">
                  <p>button.tsx</p>
                </File>
                <File value="9">
                  <p>input.tsx</p>
                </File>
              </Folder>
            </Folder>
          </Folder>
        </Tree>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

