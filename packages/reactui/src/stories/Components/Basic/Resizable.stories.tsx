import type { Meta, StoryObj } from '@storybook/react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '../../../components/ui/resizable';

/**
 * A resizable panel group component for creating flexible, user-resizable layouts.
 * Built on top of react-resizable-panels with keyboard support.
 */
const meta: Meta<typeof ResizablePanelGroup> = {
  title: 'Components/Basic/Resizable',
  component: ResizablePanelGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Accessible resizable panel groups and layouts with keyboard support. Built on top of react-resizable-panels. Users can resize panels by dragging the handle between them.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default Horizontal Component
const ResizableDefaultComponent = () => (
  <ResizablePanelGroup direction="horizontal" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
    <ResizablePanel defaultSize={50}>
      <div className="flex h-full items-center justify-center p-6">
        <span className="font-semibold">One</span>
      </div>
    </ResizablePanel>
    <ResizableHandle />
    <ResizablePanel defaultSize={50}>
      <div className="flex h-full items-center justify-center p-6">
        <span className="font-semibold">Two</span>
      </div>
    </ResizablePanel>
  </ResizablePanelGroup>
);

/**
 * Basic horizontal resizable panel group with two equal-sized panels.
 */
export const Default: Story = {
  render: () => <ResizableDefaultComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Basic horizontal resizable panel group with two panels of equal size. Drag the handle between panels to resize.',
      },
      source: {
        code: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@c4/reactui';

function ResizableDemo() {
  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">One</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Two</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,
      },
    },
  },
};

// Vertical Component
const ResizableVerticalComponent = () => (
  <ResizablePanelGroup direction="vertical" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
    <ResizablePanel defaultSize={25}>
      <div className="flex h-full items-center justify-center p-6">
        <span className="font-semibold">Header</span>
      </div>
    </ResizablePanel>
    <ResizableHandle />
    <ResizablePanel defaultSize={75}>
      <div className="flex h-full items-center justify-center p-6">
        <span className="font-semibold">Content</span>
      </div>
    </ResizablePanel>
  </ResizablePanelGroup>
);

/**
 * Vertical resizable panel group with header and content layout.
 */
export const Vertical: Story = {
  render: () => <ResizableVerticalComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Vertical resizable panel group with a header panel (25%) and content panel (75%). Perfect for header-based layouts.',
      },
      source: {
        code: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@c4/reactui';

function ResizableVertical() {
  return (
    <ResizablePanelGroup direction="vertical" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
      <ResizablePanel defaultSize={25}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Header</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={75}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Content</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,
      },
    },
  },
};

// With Handle Component
const ResizableWithHandleComponent = () => (
  <ResizablePanelGroup direction="horizontal" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
    <ResizablePanel defaultSize={35}>
      <div className="flex h-full items-center justify-center p-6">
        <span className="font-semibold">Sidebar</span>
      </div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize={65}>
      <div className="flex h-full items-center justify-center p-6">
        <span className="font-semibold">Content</span>
      </div>
    </ResizablePanel>
  </ResizablePanelGroup>
);

/**
 * Resizable panel group with visible handle indicator.
 */
export const WithHandle: Story = {
  render: () => <ResizableWithHandleComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Resizable panel group with a visible handle indicator. The `withHandle` prop displays a drag indicator on the resize handle.',
      },
      source: {
        code: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@c4/reactui';

function ResizableWithHandle() {
  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
      <ResizablePanel defaultSize={25}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Sidebar</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={75}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Content</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,
      },
    },
  },
};

// Three Panels Component
const ResizableThreePanelsComponent = () => (
  <ResizablePanelGroup direction="horizontal" className="max-w-md rounded-lg border md:min-w-[450px]">
    <ResizablePanel defaultSize={50}>
      <div className="flex h-[200px] items-center justify-center p-6">
        <span className="font-semibold">One</span>
      </div>
    </ResizablePanel>
    <ResizableHandle />
    <ResizablePanel defaultSize={50}>
      <ResizablePanelGroup direction="vertical">
        <ResizablePanel defaultSize={25}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Two</span>
          </div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={75}>
          <div className="flex h-full items-center justify-center p-6">
            <span className="font-semibold">Three</span>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </ResizablePanel>
  </ResizablePanelGroup>
);

/**
 * Nested resizable panel groups with three panels.
 */
export const NestedPanels: Story = {
  render: () => <ResizableThreePanelsComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Nested resizable panel groups showing a complex layout with one horizontal panel split into two, with the second one split vertically into two panels.',
      },
      source: {
        code: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@c4/reactui';

function ResizableNested() {
  return (
    <ResizablePanelGroup direction="horizontal" className="max-w-md rounded-lg border md:min-w-[450px]">
      <ResizablePanel defaultSize={50}>
        <div className="flex h-[200px] items-center justify-center p-6">
          <span className="font-semibold">One</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={25}>
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold">Two</span>
            </div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={75}>
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold">Three</span>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,
      },
    },
  },
};

// Sidebar Layout Component
const ResizableSidebarLayoutComponent = () => (
  <ResizablePanelGroup direction="horizontal" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
    <ResizablePanel defaultSize={20} minSize={30}>
      <div className="flex h-full items-center justify-center p-6 bg-muted">
        <span className="font-semibold">Sidebar</span>
      </div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize={80}>
      <div className="flex h-full items-center justify-center p-6">
        <span className="font-semibold">Main Content</span>
      </div>
    </ResizablePanel>
  </ResizablePanelGroup>
);

/**
 * Sidebar layout with minimum size constraints.
 */
export const SidebarLayout: Story = {
  render: () => <ResizableSidebarLayoutComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Sidebar layout with a resizable sidebar (minimum 15%) and main content area. Useful for dashboard-like interfaces.',
      },
      source: {
        code: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@c4/reactui';

function ResizableSidebar() {
  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
      <ResizablePanel defaultSize={20} minSize={15}>
        <div className="flex h-full items-center justify-center p-6 bg-muted">
          <span className="font-semibold">Sidebar</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={80}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Main Content</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,
      },
    },
  },
};

// Equal Split Component
const ResizableEqualSplitComponent = () => (
  <ResizablePanelGroup direction="horizontal" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
    <ResizablePanel defaultSize={33.33}>
      <div className="flex h-full items-center justify-center p-6">
        <span className="font-semibold">Left</span>
      </div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize={33.33}>
      <div className="flex h-full items-center justify-center p-6 bg-muted">
        <span className="font-semibold">Center</span>
      </div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize={33.34}>
      <div className="flex h-full items-center justify-center p-6">
        <span className="font-semibold">Right</span>
      </div>
    </ResizablePanel>
  </ResizablePanelGroup>
);

/**
 * Three equal-width panels with visible handles.
 */
export const EqualSplit: Story = {
  render: () => <ResizableEqualSplitComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Three resizable panels with equal initial sizes. Each panel can be resized independently with visible handle indicators.',
      },
      source: {
        code: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@c4/reactui';

function ResizableEqualSplit() {
  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-[200px] max-w-md rounded-lg border md:min-w-[450px]">
      <ResizablePanel defaultSize={33.33}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Left</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={33.33}>
        <div className="flex h-full items-center justify-center p-6 bg-muted">
          <span className="font-semibold">Center</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={33.34}>
        <div className="flex h-full items-center justify-center p-6">
          <span className="font-semibold">Right</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}`,
      },
    },
  },
};
