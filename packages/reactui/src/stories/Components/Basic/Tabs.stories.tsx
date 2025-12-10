import type { Meta, StoryObj } from '@storybook/react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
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
    className: "w-96",
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="grid grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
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
export const Default: Story = {};


/** * You can customize the number of tabs.
 */
export const MultipleTabs: Story = {
  args: {
    defaultValue: "profile",
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="grid grid-cols-3">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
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
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="grid grid-cols-3">
        <TabsTrigger value="account" className="flex items-center gap-2">
          <UserIcon className="w-4 h-4" /> Account
        </TabsTrigger>
        <TabsTrigger value="password" className="flex items-center gap-2">
          <LockIcon className="w-4 h-4" /> Password
        </TabsTrigger>
        <TabsTrigger value="notifications" className="flex items-center gap-2">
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
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="grid grid-cols-3">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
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
  render: (args) => (
    <Tabs {...args}>
      <TabsList className="bg-background rounded-none p-0 h-auto w-full justify-start overflow-x-auto">
        <TabsTrigger
          value="general"
          className="flex items-center gap-2 bg-background data-[state=active]:border-[#1434CBFC] data-[state=active]:text-[#1434CBFC] dark:data-[state=active]:text-[#99C6FFFC] dark:data-[state=active]:border-[#99C6FFFC] h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ListCollapseIcon className="w-4 h-4"/>
          General
        </TabsTrigger>
        <TabsTrigger
          value="billing"
          className="flex items-center gap-2 bg-background data-[state=active]:border-[#1434CBFC] data-[state=active]:text-[#1434CBFC] dark:data-[state=active]:text-[#99C6FFFC] dark:data-[state=active]:border-[#99C6FFFC] h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ReceiptTextIcon className="w-4 h-4"/>
          Billing
        </TabsTrigger>
        <TabsTrigger
          value="security"
          className="flex items-center gap-2 bg-background data-[state=active]:border-[#1434CBFC] data-[state=active]:text-[#1434CBFC] dark:data-[state=active]:text-[#99C6FFFC] dark:data-[state=active]:border-[#99C6FFFC] h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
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
          <TabsList className='bg-background rounded-none border-b p-0'>
            {tabs.map(tab => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className='bg-background data-[state=active]:border-primary dark:data-[state=active]:border-primary h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none'
              >
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map(tab => (
            <TabsContent key={tab.value} value={tab.value}>
              <p className='text-muted-foreground text-sm'>{tab.content}</p>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    )
  },

}
 

