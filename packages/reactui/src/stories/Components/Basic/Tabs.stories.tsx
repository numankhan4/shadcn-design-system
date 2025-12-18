import type { Meta, StoryObj } from '@storybook/react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { Badge } from "../../../components/ui/badge";
import { UserIcon, LockIcon, BellIcon, ListCollapseIcon, ReceiptTextIcon, ShieldCheckIcon } from "@c4/shad-icons";

/**
 * A set of layered sections of content—known as tab panels—that are displayed
 * one at a time.
 */
const meta: Meta<typeof Tabs> = {
  title: "Components/Basic/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  argTypes: {},
  args: {
    defaultValue: "account",
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="grid grid-cols-2 bg-accent">
        <TabsTrigger value="account" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Account</TabsTrigger>
        <TabsTrigger value="password" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        Make changes to your account here.
      </TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
    </Tabs>
  ),
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The default form of the tabs.
 */
export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Basic tabs with two tab triggers and content panels.',
      },
      source: {
        code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@c4/reactui';

export function MyComponent() {
  return (
    <Tabs defaultValue="account" className="w-96">
      <TabsList className="grid grid-cols-2 bg-accent">
        <TabsTrigger value="account" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Account</TabsTrigger>
        <TabsTrigger value="password" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        Make changes to your account here.
      </TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
    </Tabs>
  );
}`,
      },
    },
  },
};


/** * You can customize the number of tabs.
 */
export const MultipleTabs: Story = {
  args: {
    defaultValue: "profile",
  },
  parameters: {
    docs: {
      description: {
        story: 'Tabs with three custom tab options using a grid layout.',
      },
      source: {
        code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@c4/reactui';

export function MyComponent() {
  return (
    <Tabs defaultValue="profile" className="w-96">
      <TabsList className="grid grid-cols-3 bg-accent">
        <TabsTrigger value="profile" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Profile</TabsTrigger>
        <TabsTrigger value="settings" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Settings</TabsTrigger>
        <TabsTrigger value="notifications" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">Your profile information goes here.</TabsContent>
      <TabsContent value="settings">Adjust your settings here.</TabsContent>
      <TabsContent value="notifications">Manage your notifications here.</TabsContent>
    </Tabs>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="grid grid-cols-3 bg-accent">
        <TabsTrigger value="profile" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Profile</TabsTrigger>
        <TabsTrigger value="settings" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Settings</TabsTrigger>
        <TabsTrigger value="notifications" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">Your profile information goes here.</TabsContent>
      <TabsContent value="settings">Adjust your settings here.</TabsContent>
      <TabsContent value="notifications">Manage your notifications here.</TabsContent>
    </Tabs>
  ),
};


/** * Tabs with icons alongside the labels.
 */
export const TabsWithIcons: Story = {
  args: {
    defaultValue: "account",
  },
  parameters: {
    docs: {
      description: {
        story: 'Tabs with icons next to the text labels for better visual identification.',
      },
      source: {
        code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@c4/reactui';
import { UserIcon, LockIcon, BellIcon } from '@c4/shad-icons';

export function MyComponent() {
  return (
    <Tabs defaultValue="account" className="w-96">
      <TabsList className="grid grid-cols-3 bg-accent">
        <TabsTrigger value="account" className="flex-none border-0 px-3 flex items-center gap-1.5 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">
          <UserIcon className="w-4 h-4" /> Account
        </TabsTrigger>
        <TabsTrigger value="password" className="flex-none border-0 px-3 flex items-center gap-1.5 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">
          <LockIcon className="w-4 h-4" /> Password
        </TabsTrigger>
        <TabsTrigger value="notifications" className="flex-none border-0 px-3 flex items-center gap-1.5 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">
          <BellIcon className="w-4 h-4" /> Notifications
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account content</TabsContent>
      <TabsContent value="password">Password content</TabsContent>
      <TabsContent value="notifications">Notifications content</TabsContent>
    </Tabs>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className=" bg-accent">
        <TabsTrigger value="account" className="border-0 px-3 flex items-center gap-1.5 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">
          <UserIcon className="w-4 h-4" /> Account
        </TabsTrigger>
        <TabsTrigger value="password" className="border-0 px-3 flex items-center gap-1.5 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">
          <LockIcon className="w-4 h-4" /> Password
        </TabsTrigger>
        <TabsTrigger value="notifications" className="border-0 px-3 flex items-center gap-1.5 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">
          <BellIcon className="w-4 h-4" /> Notifications
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account content</TabsContent>
      <TabsContent value="password">Password content</TabsContent>
      <TabsContent value="notifications">Notifications content</TabsContent>
    </Tabs>
  ),
};


/** * Tabs with icons alongside the labels.
 */
export const DisabledTab: Story = {
  args: {
    defaultValue: "account",
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates a disabled tab that cannot be selected or interacted with.',
      },
      source: {
        code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@c4/reactui';

export function MyComponent() {
  return (
    <Tabs defaultValue="account" className="w-96">
      <TabsList className="grid grid-cols-3 bg-accent">
        <TabsTrigger value="account" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Account</TabsTrigger>
        <TabsTrigger value="password" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">
          Billing (Disabled)
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account info.</TabsContent>
      <TabsContent value="password">Password settings.</TabsContent>
      <TabsContent value="billing">Billing is unavailable.</TabsContent>
    </Tabs>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="grid grid-cols-3 bg-accent">
        <TabsTrigger value="account" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Account</TabsTrigger>
        <TabsTrigger value="password" className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled className="border-0 px-3 text-foreground dark:text-foreground data-[state=active]:text-foreground dark:data-[state=active]:text-foreground dark:data-[state=active]:bg-background">
          Billing (Disabled)
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account info.</TabsContent>
      <TabsContent value="password">Password settings.</TabsContent>
      <TabsContent value="billing">Billing is unavailable.</TabsContent>
    </Tabs>
  ),
};


/** * Tabs with underline style for the active tab.
 */
export const UnderlineTabs: Story = {
  args: {
    defaultValue: "general",
  },
  parameters: {
    docs: {
      description: {
        story: 'Tabs with underline style indicator for active tab. Supports dark mode with border color changes.',
      },
      source: {
        code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@c4/reactui';
import { ListCollapseIcon, ReceiptTextIcon, ShieldCheckIcon } from '@c4/shad-icons';

export function MyComponent() {
  return (
    <Tabs defaultValue="general">
      <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start border-b">
        <TabsTrigger
          value="general"
          className="flex items-center gap-2 bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ListCollapseIcon className="w-4 h-4"/>
          General
        </TabsTrigger>
        <TabsTrigger
          value="billing"
          className="flex items-center gap-2 bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ReceiptTextIcon className="w-4 h-4"/>
          Billing
        </TabsTrigger>
        <TabsTrigger
          value="security"
          className="flex items-center gap-2 bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ShieldCheckIcon className="w-4 h-4"/>
          Security
        </TabsTrigger>
      </TabsList>
      <TabsContent value="general">General content.</TabsContent>
      <TabsContent value="billing">Billing content.</TabsContent>
      <TabsContent value="security">Security content.</TabsContent>
    </Tabs>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start overflow-x-auto">
        <TabsTrigger
          value="general"
          className="flex items-center gap-2 bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:bg-background data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ListCollapseIcon className="w-4 h-4"/>
          General
        </TabsTrigger>
        <TabsTrigger
          value="billing"
          className="flex items-center gap-2 bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:bg-background data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ReceiptTextIcon className="w-4 h-4"/>
          Billing
        </TabsTrigger>
        <TabsTrigger
          value="security"
          className="flex items-center gap-2 bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:bg-background data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ShieldCheckIcon className="w-4 h-4"/>
          Security
        </TabsTrigger>
      </TabsList>
      <TabsContent value="general">General content.</TabsContent>
      <TabsContent value="billing">Billing content.</TabsContent>
      <TabsContent value="security">Security content.</TabsContent>
    </Tabs>
  ),
};

export const TabsUnderlineDemo: Story = {
  args: {
    defaultValue: "general",
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive demo with dynamic tab content using mapping. Shows how to structure tabs for reusable patterns.',
      },
      source: {
        code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@c4/reactui';

export function MyComponent() {
  const tabs = [
    {
      name: 'Explore',
      value: 'explore',
      content: (
        <>
          Discover <span className='text-foreground font-semibold'>fresh ideas</span>, trending topics, and hidden gems
          curated just for you. Start exploring and let your curiosity lead the way!
        </>
      )
    },
    {
      name: 'Favorites',
      value: 'favorites',
      content: (
        <>
          All your <span className='text-foreground font-semibold'>favorites</span> are saved here. Revisit articles,
          collections, and moments you love, any time you want a little inspiration.
        </>
      )
    },
    {
      name: 'Surprise Me',
      value: 'surprise',
      content: (
        <>
          <span className='text-foreground font-semibold'>Surprise!</span> Here's something unexpected—a fun fact, a
          quirky tip, or a daily challenge. Come back for a new surprise every day!
        </>
      )
    }
  ];

  return (
    <div className='w-full max-w-md'>
      <Tabs defaultValue='explore' className='gap-4'>
        <TabsList className='bg-background rounded-none border-b p-0'>
          {tabs.map(tab => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className='bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none text-foreground dark:text-foreground'
            >
              {tab.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map(tab => (
          <TabsContent key={tab.value} value={tab.value}>
            <p className='text-foreground text-sm'>{tab.content}</p>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}`,
      },
    },
  },
  render: (args) => {
    const tabs = [
      {
        name: 'Explore',
        value: 'explore',
        content: (
          <>
            Discover <span className='text-foreground font-semibold'>fresh ideas</span>, trending topics, and hidden gems
            curated just for you. Start exploring and let your curiosity lead the way!
          </>
        )
      },
      {
        name: 'Favorites',
        value: 'favorites',
        content: (
          <>
            All your <span className='text-foreground font-semibold'>favorites</span> are saved here. Revisit articles,
            collections, and moments you love, any time you want a little inspiration.
          </>
        )
      },
      {
        name: 'Surprise Me',
        value: 'surprise',
        content: (
          <>
            <span className='text-foreground font-semibold'>Surprise!</span> Here&apos;s something unexpected—a fun fact, a
            quirky tip, or a daily challenge. Come back for a new surprise every day!
          </>
        )
      }
    ]

    return (
      <div className='w-full max-w-md'>
        <Tabs defaultValue='explore' className='gap-4'>
          <TabsList className='bg-background rounded-none p-0'>
            {tabs.map(tab => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className='bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:bg-background data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-[--border] data-[state=active]:shadow-none text-foreground dark:text-foreground'
              >
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map(tab => (
            <TabsContent key={tab.value} value={tab.value}>
              <p className='text-foreground text-sm'>{tab.content}</p>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    )
  },

}

/**
 * Tabs with icons on the left and badges on the right.
 * Useful for showing notifications, status, or additional information.
 */
export const TabsWithIconsAndBadges: Story = {
  args: {
    defaultValue: "billing",
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates tabs with icons and dynamic badges that change color based on active state.',
      },
      source: {
        code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@c4/reactui';
import { ReceiptTextIcon, BellIcon } from '@c4/shad-icons';
import { Badge } from '@c4/reactui';

export function MyComponent() {
  return (
    <Tabs defaultValue="billing">
      <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start overflow-x-auto">
        <TabsTrigger
          value="billing"
          className="flex-none flex items-center gap-2 bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ReceiptTextIcon className="w-4 h-4"/>
          Billing
        </TabsTrigger>
        <TabsTrigger
          value="notifications"
          className="group flex-none flex items-center gap-2 bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <BellIcon className="w-4 h-4"/>
          Notifications
          <Badge variant="secondary" className="group-data-[state=active]:hidden">New</Badge>
          <Badge variant="default" className="hidden group-data-[state=active]:inline-flex">New</Badge>
        </TabsTrigger>
        <TabsTrigger
          value="updates"
          className="group flex-none flex items-center gap-2 bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          Updates
          <Badge variant="secondary" className="group-data-[state=active]:hidden">5</Badge>
          <Badge variant="default" className="hidden group-data-[state=active]:inline-flex">5</Badge>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="general">General content.</TabsContent>
      <TabsContent value="billing">Billing content.</TabsContent>
      <TabsContent value="notifications">Notifications content.</TabsContent>
      <TabsContent value="updates">Updates content.</TabsContent>
    </Tabs>
  );
}`,
      },
    },
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start overflow-x-auto">
        
        <TabsTrigger
          value="billing"
          className="flex-none flex items-center gap-2 bg-background dark:data-[state=active]:bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ReceiptTextIcon className="w-4 h-4"/>
          Billing
        </TabsTrigger>
        <TabsTrigger
          value="notifications"
          className="group flex-none flex items-center gap-2 bg-background dark:data-[state=active]:bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <BellIcon className="w-4 h-4"/>
          Notifications
          <Badge variant="secondary" className="group-data-[state=active]:hidden">New</Badge>
          <Badge variant="default" className="hidden group-data-[state=active]:inline-flex">New</Badge>
        </TabsTrigger>
        <TabsTrigger
          value="updates"
          className="group flex-none flex items-center gap-2 bg-background dark:data-[state=active]:bg-background data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-foreground dark:text-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          Updates
          <Badge variant="secondary" className="group-data-[state=active]:hidden">5</Badge>
          <Badge variant="default" className="hidden group-data-[state=active]:inline-flex">5</Badge>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="general">General content.</TabsContent>
      <TabsContent value="billing">Billing content.</TabsContent>
      <TabsContent value="notifications">Notifications content.</TabsContent>
      <TabsContent value="updates">Updates content.</TabsContent>
    </Tabs>
  ),
};

/**
 * Tabs with different sizes: small, medium (default), and large.
 * 
 * **Size Specifications:**
 * - **sm**: Icon 16×16 (w-4 h-4), Text 14px (text-sm), Gap 1.5, Padding py-2
 * - **md**: Icon 20×20 (w-5 h-5), Text 14px (text-sm), Gap 2, Padding py-2.5
 * - **lg**: Icon 20×20 (w-5 h-5), Text 16px (text-base), Gap 2, Padding py-3
 */
export const TabsSizes: Story = {
  parameters: {
    layout: "centered",
    docs: {
      description: {
        story: 'Shows tabs in three different sizes with varying icon and text dimensions. Useful for responsive design patterns.',
      },
      source: {
        code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@c4/reactui';
import { ListCollapseIcon, ReceiptTextIcon, ShieldCheckIcon } from '@c4/shad-icons';

export function MyComponent() {
    const tabClasses = {
      sm: "flex-none flex items-center bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:text-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-2 pt-0.5 pb-1 font-medium text-sm text-foreground dark:text-foreground transition-colors whitespace-nowrap",
      md: "flex-none flex items-center bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:text-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-2.5 py-1 font-medium text-sm text-foreground dark:text-foreground transition-colors whitespace-nowrap",
      lg: "flex-none flex items-center bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:text-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-3 pt-1 pb-0.5 font-medium text-base text-foreground dark:text-foreground transition-colors whitespace-nowrap",
    };

    const iconSizes = {
      sm: "w-4 h-4",
      md: "w-4 h-4",
      lg: "w-5 h-5",
    };

  return (
    <div className="space-y-12">
      {/* Small Size */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">sm</h3>
          <p className="text-sm text-foreground">Icon: 16×16, Text: 14px (text-sm)</p>
        </div>
        <Tabs defaultValue="general">
          <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start border-b">
            <TabsTrigger value="general" className={tabClasses.sm}>
              <ListCollapseIcon className={iconSizes.sm}/>
              General
            </TabsTrigger>
            <TabsTrigger value="billing" className={tabClasses.sm}>
              <ReceiptTextIcon className={iconSizes.sm}/>
              Billing
            </TabsTrigger>
            <TabsTrigger value="security" className={tabClasses.sm}>
              <ShieldCheckIcon className={iconSizes.sm}/>
              Security
            </TabsTrigger>
          </TabsList>
          <TabsContent value="general">General content.</TabsContent>
          <TabsContent value="billing">Billing content.</TabsContent>
          <TabsContent value="security">Security content.</TabsContent>
        </Tabs>
      </div>

      {/* Medium Size (Default) */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">md</h3>
          <p className="text-sm text-foreground">Icon: 16×16, Text: 14px (text-sm)</p>
        </div>
        <Tabs defaultValue="general">
          <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start border-b">
            <TabsTrigger value="general" className={tabClasses.md}>
              <ListCollapseIcon className={iconSizes.md}/>
              General
            </TabsTrigger>
            <TabsTrigger value="billing" className={tabClasses.md}>
              <ReceiptTextIcon className={iconSizes.md}/>
              Billing
            </TabsTrigger>
            <TabsTrigger value="security" className={tabClasses.md}>
              <ShieldCheckIcon className={iconSizes.md}/>
              Security
            </TabsTrigger>
          </TabsList>
          <TabsContent value="general">General content.</TabsContent>
          <TabsContent value="billing">Billing content.</TabsContent>
          <TabsContent value="security">Security content.</TabsContent>
        </Tabs>
      </div>

      {/* Large Size */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold">lg</h3>
          <p className="text-sm text-foreground">Icon: 20×20, Text: 16px (text-base)</p>
        </div>
        <Tabs defaultValue="general">
          <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start border-b">
            <TabsTrigger value="general" className={tabClasses.lg}>
              <ListCollapseIcon className={iconSizes.lg}/>
              General
            </TabsTrigger>
            <TabsTrigger value="billing" className={tabClasses.lg}>
              <ReceiptTextIcon className={iconSizes.lg}/>
              Billing
            </TabsTrigger>
            <TabsTrigger value="security" className={tabClasses.lg}>
              <ShieldCheckIcon className={iconSizes.lg}/>
              Security
            </TabsTrigger>
          </TabsList>
          <TabsContent value="general">General content.</TabsContent>
          <TabsContent value="billing">Billing content.</TabsContent>
          <TabsContent value="security">Security content.</TabsContent>
        </Tabs>
      </div>
    </div>
  );
}`,
      },
    },
  },
  render: () => {
    const tabClasses = {
      sm: "flex-none flex items-center bg-background dark:data-[state=active]:bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:text-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-[--border] data-[state=active]:shadow-none px-2 pt-0.5 pb-1 font-medium text-sm text-foreground dark:text-foreground transition-colors whitespace-nowrap",
      md: "flex-none flex items-center bg-background dark:data-[state=active]:bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:text-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-[--border] data-[state=active]:shadow-none px-2.5 py-1 font-medium text-sm text-foreground dark:text-foreground transition-colors whitespace-nowrap",
      lg: "flex-none flex items-center bg-background dark:data-[state=active]:bg-background data-[state=active]:border-primary-alt dark:data-[state=active]:text-primary-alt data-[state=active]:text-primary-alt dark:data-[state=active]:border-primary-alt h-full rounded-none border-0 border-b-2 border-[--border] data-[state=active]:shadow-none px-3 pt-1 pb-0.5 font-medium text-base text-foreground dark:text-foreground transition-colors whitespace-nowrap",
    };

    const iconSizes = {
      sm: "w-4 h-4",
      md: "w-4 h-4",
      lg: "w-5 h-5",
    };

    return (
      <div className=" flex flex-col items-center">
        {/* Small Size */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold">sm</h3>
            <p className="text-sm text-foreground">Icon: 16×16, Text: 14px (text-sm)</p>
          </div>
          <Tabs defaultValue="general">
            <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start ">
              <TabsTrigger value="general" className={tabClasses.sm}>
                <ListCollapseIcon className={iconSizes.sm}/>
                General
              </TabsTrigger>
              <TabsTrigger value="billing" className={tabClasses.sm}>
                <ReceiptTextIcon className={iconSizes.sm}/>
                Billing
              </TabsTrigger>
              <TabsTrigger value="security" className={tabClasses.sm}>
                <ShieldCheckIcon className={iconSizes.sm}/>
                Security
              </TabsTrigger>
            </TabsList>
            <TabsContent value="general">General content.</TabsContent>
            <TabsContent value="billing">Billing content.</TabsContent>
            <TabsContent value="security">Security content.</TabsContent>
          </Tabs>
        </div>

        {/* Medium Size (Default) */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold">md</h3>
            <p className="text-sm text-foreground">Icon: 16×16, Text: 14px (text-sm)</p>
          </div>
          <Tabs defaultValue="general">
            <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start">
              <TabsTrigger value="general" className={tabClasses.md}>
                <ListCollapseIcon className={iconSizes.md}/>
                General
              </TabsTrigger>
              <TabsTrigger value="billing" className={tabClasses.md}>
                <ReceiptTextIcon className={iconSizes.md}/>
                Billing
              </TabsTrigger>
              <TabsTrigger value="security" className={tabClasses.md}>
                <ShieldCheckIcon className={iconSizes.md}/>
                Security
              </TabsTrigger>
            </TabsList>
            <TabsContent value="general">General content.</TabsContent>
            <TabsContent value="billing">Billing content.</TabsContent>
            <TabsContent value="security">Security content.</TabsContent>
          </Tabs>
        </div>

        {/* Large Size */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold">lg</h3>
            <p className="text-sm text-foreground">Icon: 20×20, Text: 16px (text-base)</p>
          </div>
          <Tabs defaultValue="general">
            <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start">
              <TabsTrigger value="general" className={tabClasses.lg}>
                <ListCollapseIcon className={iconSizes.lg}/>
                General
              </TabsTrigger>
              <TabsTrigger value="billing" className={tabClasses.lg}>
                <ReceiptTextIcon className={iconSizes.lg}/>
                Billing
              </TabsTrigger>
              <TabsTrigger value="security" className={tabClasses.lg}>
                <ShieldCheckIcon className={iconSizes.lg}/>
                Security
              </TabsTrigger>
            </TabsList>
            <TabsContent value="general">General content.</TabsContent>
            <TabsContent value="billing">Billing content.</TabsContent>
            <TabsContent value="security">Security content.</TabsContent>
          </Tabs>
        </div>
      </div>
    );
  },
};
 

