import type { Meta, StoryObj } from '@storybook/react-vite';
import { SidebarPro } from '../../../../components/variants/sidebar/sidebar-pro';
import { SidebarProvider } from '@c4/reactui';
import { PinnedExpandedSidebarExample } from './examples/PinnedExpandedSidebar';
import { PinnedExpandedWithHeadingsExample } from './examples/PinnedExpandedWithHeadings';
import { TwoGroupsExample } from './examples/TwoGroups';
import { CompactWithLablesAndHoverExample } from './examples/CompactWithLablesAndHover';
import { CompactWithClickExample } from './examples/CompactWithClickMode';
import { CompactWithLabelsAndClickExample } from './examples/ComapctWithLablesAndClick';
import { CompactWithHoverModeExample } from './examples/CompactWithHoverMode';


const meta: Meta<typeof SidebarPro> = {
  title: 'Components/Variants/SidebarPro',
  component: SidebarPro,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A fully composable and feature-rich sidebar navigation component with support for nested menus, multiple interaction modes, and flexible layouts. Supports expanded (280px) and compact (64px) modes, hover and click interactions, columns and collapsible nested display, and fixed, absolute, or static positioning.'
      }
    }
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <SidebarProvider defaultOpen={true}>
        <Story />
      </SidebarProvider>
    ),
  ],
  argTypes: {
    layout: {
      control: 'radio',
      options: ['compact', 'expanded'],
      description: 'Controls the sidebar width',
      table: {
        type: { summary: '"compact" | "expanded"' },
        defaultValue: { summary: 'expanded' }
      }
    },
    interactionMode: {
      control: 'radio',
      options: ['hover', 'click'],
      description: 'How nested items are triggered',
      table: {
        type: { summary: '"hover" | "click"' },
        defaultValue: { summary: 'click' }
      }
    },
    nestedMode: {
      control: 'radio',
      options: ['columns', 'collapsible'],
      description: 'Display mode for nested items',
      table: {
        type: { summary: '"columns" | "collapsible"' },
        defaultValue: { summary: 'columns' }
      }
    },
    position: {
      control: 'radio',
      options: ['fixed', 'absolute', 'static'],
      description: 'CSS positioning strategy',
      table: {
        type: { summary: '"fixed" | "absolute" | "static"' },
        defaultValue: { summary: 'static' }
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof SidebarPro>;

export const PinnedExpandedSidebar: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Full-width sidebar that can be toggled between expanded (280px) and compact (64px) modes. Uses click interaction and columns mode for nested items. Includes pin functionality to maintain state. Best for main application navigation with space-saving capability.'
      }
    }
  },
  render: () => <PinnedExpandedSidebarExample />
};

export const PinnedExpandedWithHeadings: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Similar to expanded sidebar but with heading styles for nested parent items using the `isHeading` prop. Provides enhanced visual hierarchy for documentation or content-heavy applications. Parent items are styled differently to stand out as section headers.'
      }
    }
  },
  render: () => <PinnedExpandedWithHeadingsExample />
};

export const TwoGroups: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Sidebar with two distinct menu groups separated by a divider. Demonstrates the ability to organize navigation items into logical sections. Each group can have its own set of nested items, interaction modes, and layouts.'
      }
    }
  },
  render: () => <TwoGroupsExample />
};

export const CompactWithLablesAndHover: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Compact sidebar (64px) that shows labels alongside icons. Uses hover interaction for nested items, allowing users to explore menu options without clicking. Ideal for applications where screen space is limited but clarity is still needed.'
      }
    }
  },
  render: () => <CompactWithLablesAndHoverExample />
};

export const CompactWithClick: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Compact sidebar (64px) using click interaction for nested items. Users must click to expand sub-menus, providing a more deliberate navigation experience. Suitable for applications where users prefer explicit control over menu expansion.'
      }
    }
  },
  render: () => <CompactWithClickExample />
};

export const CompactWithLabelsAndClick: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Compact sidebar (64px) that displays labels with icons and uses click interaction for nested items. Balances space efficiency with clarity by showing labels while requiring clicks to access sub-menus. Great for applications needing clear navigation in a compact form.'
      }
    }
  },
  render: () => <CompactWithLabelsAndClickExample />
};

export const CompactWithHoverMode: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Compact sidebar (64px) that shows labels alongside icons. Uses hover interaction for nested items, allowing users to explore menu options without clicking. Ideal for applications where screen space is limited but clarity is still needed.'
      }
    }
  },  
  render: () => <CompactWithHoverModeExample />
};