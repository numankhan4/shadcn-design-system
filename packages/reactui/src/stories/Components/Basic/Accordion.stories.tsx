import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../../../components/ui/collapsible';
import { SettingsIcon, UsersIcon, ChevronRightIcon } from "@c4/shad-icons";
import { useState } from 'react';

interface AccordionStoryProps {
    type: string,
    collapsible: boolean,
    defaultValue: string,
    disabled?: boolean,
    onValueChange?(value: string): void,
}

interface AccordionStoryProps {
    type: string,
    collapsible: boolean,
    defaultValue: string,
    disabled?: boolean,
    onValueChange?(value: string): void,
}

const meta: Meta<typeof Accordion> = {
  title: 'Components/Basic/Accordion',
  component: Accordion,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible accordion component for displaying collapsible content sections.',
      },
    },
    // Visual testing configuration - standardized across all stories
    visualTest: {
      disable: false,
      viewport: {
        width: 1280,
        height: 720,
      },
      threshold: 0.01, // Allow 1% visual difference
    },
  },
  tags: ['autodocs'],
  argTypes: {
    // Accordion-specific props
    type: {
      control: { type: 'select' },
      options: ['single', 'multiple'],
      description: 'Whether multiple items can be opened at once',
      defaultValue: 'single',
    },
    collapsible: {
      control: 'boolean',
      description: 'Whether all items can be collapsed',
      defaultValue: true,
    },
    defaultValue: {
      control: 'text',
      description: 'The value of the item to expand by default',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the accordion is disabled',
      defaultValue: false,
    },
    dir: {
      control: { type: 'select' },
      options: ['ltr', 'rtl'],
      description: 'The reading direction of the accordion',
    },
    orientation: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal'],
      description: 'The orientation of the accordion',
      defaultValue: 'vertical',
    },
    // Common props
    className: {
      control: 'text',
      description: 'Additional CSS classes for styling',
    },
    id: {
      control: 'text',
      description: 'Unique identifier for the element',
    },
  },
};

export default meta;
type Story = StoryObj;

// ============================================================================
// STORIES
// ============================================================================

// Default accordion component
const AccordionDefaultComponent = () => (
  <Accordion type="single" collapsible className="w-full">
    <AccordionItem value="item-1">
      <AccordionTrigger className="text-left">
        <div className="flex items-center gap-3">
          <SettingsIcon className="h-4 w-4 text-gray-600" />
          <span>Account Settings</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pl-7">
        <p>
          Our flagship product combines cutting-edge technology with sleek
          design. Built with premium materials, it offers unparalleled
          performance and reliability.
        </p>
        <p>
          Key features include advanced processing capabilities, and an
          intuitive user interface designed for both beginners and experts.
        </p>
      </AccordionContent>
    </AccordionItem>

    <AccordionItem value="item-2">
      <AccordionTrigger className="text-left">
        <div className="flex items-center gap-3">
          <UsersIcon className="h-4 w-4 text-gray-600" />
          <span>Team Management</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="pl-7">
        <p>
          We offer worldwide shipping through trusted courier partners.
          Standard delivery takes 3-5 business days, while express shipping
          ensures delivery within 1-2 business days.
        </p>
        <p>
          All orders are carefully packaged and fully insured. Track your
          shipment in real-time through our dedicated tracking portal.
        </p>
      </AccordionContent>
    </AccordionItem>
  </Accordion>
);

export const Default: Story = {
  render: () => <AccordionDefaultComponent />,
  parameters: {
    docs: {
      description: {
        component: 'Component-level description with **markdown** support',
        story: 'Default accordion with single expandable item and icons.',
      },
      source: {
        code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';
import { SettingsIcon, UsersIcon } from "@c4/shad-icons";

function AccordionDemo() {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-left">
          <div className="flex items-center gap-3">
            <SettingsIcon className="h-4 w-4 text-gray-600" />
            <span>Account Settings</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pl-7">
          <p>
            Our flagship product combines cutting-edge technology with sleek
            design. Built with premium materials, it offers unparalleled
            performance and reliability.
          </p>
          <p>
            Key features include advanced processing capabilities, and an
            intuitive user interface designed for both beginners and experts.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger className="text-left">
          <div className="flex items-center gap-3">
            <UsersIcon className="h-4 w-4 text-gray-600" />
            <span>Team Management</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pl-7">
          <p>
            We offer worldwide shipping through trusted courier partners.
            Standard delivery takes 3-5 business days, while express shipping
            ensures delivery within 1-2 business days.
          </p>
          <p>
            All orders are carefully packaged and fully insured. Track your
            shipment in real-time through our dedicated tracking portal.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
      },
    },
  },
  tags: ['core'],
};

// ============================================================================
// ADVANCED EXAMPLES
// ============================================================================

const AccordionNestedComponent = () => {
  const [openSections, setOpenSections] = useState({
    profile: false,
    password: false,
    members: false,
    roles: false,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-left">
          <div className="flex items-center gap-3">
            <SettingsIcon className="h-4 w-4 text-gray-600" />
            <span>Account Settings</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pl-7">
          <div className="space-y-2">
            <Collapsible
              open={openSections.profile}
              onOpenChange={() => toggleSection('profile')}
            >
              <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                <ChevronRightIcon className={`h-3 w-3 transition-transform ${openSections.profile ? 'rotate-90' : ''}`} />
                Profile Information
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                Update your name, email, and profile picture. Changes are saved automatically.
              </CollapsibleContent>
            </Collapsible>
            <Collapsible
              open={openSections.password}
              onOpenChange={() => toggleSection('password')}
            >
              <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                <ChevronRightIcon className={`h-3 w-3 transition-transform ${openSections.password ? 'rotate-90' : ''}`} />
                Password & Security
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                Change your password, enable two-factor authentication, and manage login sessions.
              </CollapsibleContent>
            </Collapsible>
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger className="text-left">
          <div className="flex items-center gap-3">
            <UsersIcon className="h-4 w-4 text-gray-600" />
            <span>Team Management</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pl-7">
          <div className="space-y-2">
            <Collapsible
              open={openSections.members}
              onOpenChange={() => toggleSection('members')}
            >
              <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                <ChevronRightIcon className={`h-3 w-3 transition-transform ${openSections.members ? 'rotate-90' : ''}`} />
                Team Members
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                Invite new members, manage roles and permissions, and remove inactive users.
              </CollapsibleContent>
            </Collapsible>
            <Collapsible
              open={openSections.roles}
              onOpenChange={() => toggleSection('roles')}
            >
              <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                <ChevronRightIcon className={`h-3 w-3 transition-transform ${openSections.roles ? 'rotate-90' : ''}`} />
                Roles & Permissions
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                Create custom roles, assign permissions, and control access to different features.
              </CollapsibleContent>
            </Collapsible>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export const NestedAccordion: Story = {
  render: () => <AccordionNestedComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Nested accordion with collapsible sections containing structured content.',
      },
      source: {
        code: `import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../../components/ui/collapsible";
import { ChevronRightIcon, SettingsIcon, UsersIcon } from "@c4/shad-icons";

function NestedAccordionDemo() {
  const [openSections, setOpenSections] = useState({
    profile: false,
    password: false,
    members: false,
    roles: false,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger className="text-left">
          <div className="flex items-center gap-3">
            <SettingsIcon className="h-4 w-4 text-gray-600" />
            <span>Account Settings</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pl-7">
          <div className="space-y-2">
            <Collapsible
              open={openSections.profile}
              onOpenChange={() => toggleSection('profile')}
            >
              <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                <ChevronRightIcon className={\`h-3 w-3 transition-transform \${openSections.profile ? 'rotate-90' : ''}\`} />
                Profile Information
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                Update your name, email, and profile picture. Changes are saved automatically.
              </CollapsibleContent>
            </Collapsible>
            <Collapsible
              open={openSections.password}
              onOpenChange={() => toggleSection('password')}
            >
              <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                <ChevronRightIcon className={\`h-3 w-3 transition-transform \${openSections.password ? 'rotate-90' : ''}\`} />
                Password & Security
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                Change your password, enable two-factor authentication, and manage login sessions.
              </CollapsibleContent>
            </Collapsible>
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger className="text-left">
          <div className="flex items-center gap-3">
            <UsersIcon className="h-4 w-4 text-gray-600" />
            <span>Team Management</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pl-7">
          <div className="space-y-2">
            <Collapsible
              open={openSections.members}
              onOpenChange={() => toggleSection('members')}
            >
              <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                <ChevronRightIcon className={\`h-3 w-3 transition-transform \${openSections.members ? 'rotate-90' : ''}\`} />
                Team Members
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                Invite new members, manage roles and permissions, and remove inactive users.
              </CollapsibleContent>
            </Collapsible>
            <Collapsible
              open={openSections.roles}
              onOpenChange={() => toggleSection('roles')}
            >
              <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                <ChevronRightIcon className={\`h-3 w-3 transition-transform \${openSections.roles ? 'rotate-90' : ''}\`} />
                Roles & Permissions
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                Create custom roles, assign permissions, and control access to different features.
              </CollapsibleContent>
            </Collapsible>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
      },
    },
  },
  tags: ['edge-cases'],
};

// Collapsible accordion component
const AccordionCollapsibleComponent = () => (
  <Accordion type="single" collapsible className="w-full max-w-md">
    <AccordionItem value="item-1">
      <AccordionTrigger>
        <div className="flex items-center gap-3">
          <SettingsIcon className="h-4 w-4 text-gray-600" />
          <span>Product Features</span>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers unparalleled performance and reliability.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionTrigger>
        <div className="flex items-center gap-3">
          <UsersIcon className="h-4 w-4 text-gray-600" />
          <span>Shipping Information</span>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        We offer worldwide shipping through trusted courier partners. Standard delivery takes 3-5 business days, while express shipping ensures delivery within 1-2 business days.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
);

export const CollapsibleAccordion: Story = {
  render: () => <AccordionCollapsibleComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Collapsible accordion allows all items to be closed (default behavior).',
      },
      source: {
        code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';
import { SettingsIcon, UsersIcon, ShieldIcon } from "@c4/shad-icons";

function CollapsibleAccordionDemo() {
  return (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>
          <div className="flex items-center gap-3">
            <SettingsIcon className="h-4 w-4 text-gray-600" />
            <span>Product Features</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers unparalleled performance and reliability.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>
          <div className="flex items-center gap-3">
            <UsersIcon className="h-4 w-4 text-gray-600" />
            <span>Shipping Information</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          We offer worldwide shipping through trusted courier partners. Standard delivery takes 3-5 business days, while express shipping ensures delivery within 1-2 business days.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
      },
    },
  },
  tags: ['edge-cases'],
};

// Non-collapsible accordion component
const AccordionNonCollapsibleComponent = () => (
  <Accordion type="single" collapsible={false} className="w-full max-w-md">
    <AccordionItem value="item-1">
      <AccordionTrigger>
        <div className="flex items-center gap-3">
          <SettingsIcon className="h-4 w-4 text-gray-600" />
          <span>Getting Started</span>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        Welcome to our platform! This guide will help you get up and running in just a few minutes.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionTrigger>
        <div className="flex items-center gap-3">
          <UsersIcon className="h-4 w-4 text-gray-600" />
          <span>Configuration</span>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        Learn how to configure your account settings, preferences, and integration options.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
);

export const NonCollapsibleAccordion: Story = {
  render: () => <AccordionNonCollapsibleComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Non-collapsible ensures at least one item remains open at all times.',
      },
      source: {
        code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';
import { SettingsIcon, UsersIcon } from "@c4/shad-icons";

function NonCollapsibleAccordionDemo() {
  return (
    <Accordion type="single" collapsible={false} className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>
          <div className="flex items-center gap-3">
            <SettingsIcon className="h-4 w-4 text-gray-600" />
            <span>Getting Started</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          Welcome to our platform! This guide will help you get up and running in just a few minutes.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>
          <div className="flex items-center gap-3">
            <UsersIcon className="h-4 w-4 text-gray-600" />
            <span>Configuration</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          Learn how to configure your account settings, preferences, and integration options.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
      },
    },
  },
  tags: ['edge-cases'],
};

// Disabled accordion component
const AccordionDisabledComponent = () => (
  <Accordion type="single" collapsible disabled className="w-full max-w-md">
    <AccordionItem value="item-1">
      <AccordionTrigger>
        <div className="flex items-center gap-3">
          <SettingsIcon className="h-4 w-4 text-gray-600" />
          <span>Account Settings</span>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        Manage your account preferences, notification settings, and privacy options.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionTrigger>
        <div className="flex items-center gap-3">
          <UsersIcon className="h-4 w-4 text-gray-600" />
          <span>Security</span>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        Update your password, enable two-factor authentication, and review login history.
      </AccordionContent>
    </AccordionItem>
  </Accordion>
);

export const DisabledAccordion: Story = {
  render: () => <AccordionDisabledComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Disabled state prevents all user interactions with the accordion.',
      },
      source: {
        code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';
import { SettingsIcon, UsersIcon } from "@c4/shad-icons";

function DisabledAccordionDemo() {
  return (
    <Accordion type="single" collapsible disabled className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>
          <div className="flex items-center gap-3">
            <SettingsIcon className="h-4 w-4 text-gray-600" />
            <span>Account Settings</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          Manage your account preferences, notification settings, and privacy options.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>
          <div className="flex items-center gap-3">
            <UsersIcon className="h-4 w-4 text-gray-600" />
            <span>Security</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          Update your password, enable two-factor authentication, and review login history.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,
      },
    },
  },
  tags: ['edge-cases'],
};

// FAQ accordion without icons component
const AccordionWithoutIconsComponent = () => {
  const items = [
    {
      title: 'How do I track my order?',
      content: `You can track your order by logging into your account and visiting the "Orders" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email.`
    },
    {
      title: 'What is your return policy?',
      content:
        'We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard.'
    },
    {
      title: 'How can I contact customer support?',
      content:
        'Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us.'
    }
  ];

  return (
    <Accordion type='single' collapsible className='w-full' defaultValue='item-1'>
      {items.map((item, index) => (
        <AccordionItem key={item.title} value={`item-${index + 1}`}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent className='text-muted-foreground'>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export const WithoutIcons: Story = {
  render: () => <AccordionWithoutIconsComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Simple FAQ accordion without icons, perfect for question and answer sections.',
      },
      source: {
        code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';

function FAQAccordionDemo() {
  const items = [
    {
      title: 'How do I track my order?',
      content: \`You can track your order by logging into your account and visiting the "Orders" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email.\`
    },
    {
      title: 'What is your return policy?',
      content: 'We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard.'
    },
    {
      title: 'How can I contact customer support?',
      content: 'Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us.'
    }
  ];

  return (
    <Accordion type='single' collapsible className='w-full' defaultValue='item-1'>
      {items.map((item, index) => (
        <AccordionItem key={index} value={\`item-\${index + 1}\`}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent className='text-muted-foreground'>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}`,
      },
    },
  },
  tags: ['edge-cases'],
};
