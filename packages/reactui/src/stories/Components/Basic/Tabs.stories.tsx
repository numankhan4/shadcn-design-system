import { expect, userEvent, waitFor } from "@storybook/test";
// Replace nextjs-vite with the name of your framework
import type { Meta, StoryObj } from '@storybook/react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { User, Lock, Bell, ListCollapse, ReceiptText, ShieldCheck } from "lucide-react";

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

export const ShouldChangeTabs: Story = {
  name: "when clicking a tab, should change the content",
  tags: ["!dev", "!autodocs"],
  play: async ({ canvas, step }) => {
    const tabs = await canvas.findAllByRole("tab");

    for (let i = 0; i < tabs.length; i++) {
      await step(`click the '${tabs[i].innerText}' tab`, async () => {
        await userEvent.click(tabs[i]);
        await waitFor(() =>
          expect(tabs[i]).toHaveAttribute("aria-selected", "true"),
        );
        await expect(
          await canvas.queryByRole("tabpanel", { name: tabs[i].innerText }),
        ).toBeVisible();
      });

      await step("check other tabs are not selected", async () => {
        for (let j = 0; j < tabs.length; j++) {
          if (j !== i) {
            expect(tabs[j]).toHaveAttribute("aria-selected", "false");
            expect(
              await canvas.queryByRole("tabpanel", { name: tabs[j].innerText }),
            ).toBeNull();
          }
        }
      });
    }
  },
};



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
          <User className="w-4 h-4" /> Account
        </TabsTrigger>
        <TabsTrigger value="password" className="flex items-center gap-2">
          <Lock className="w-4 h-4" /> Password
        </TabsTrigger>
        <TabsTrigger value="notifications" className="flex items-center gap-2">
          <Bell className="w-4 h-4" /> Notifications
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
          className="flex items-center gap-2 bg-background data-[state=active]:border-[#1336EF] data-[state=active]:text-[#1336EF] dark:data-[state=active]:border-primary h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ListCollapse className="w-4 h-4"/>
          General
        </TabsTrigger>
        <TabsTrigger
          value="billing"
          className="flex items-center gap-2 bg-background data-[state=active]:border-[#1336EF] data-[state=active]:text-[#1336EF] dark:data-[state=active]:border-primary h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ReceiptText className="w-4 h-4"/>
          Billing
        </TabsTrigger>
        <TabsTrigger
          value="security"
          className="flex items-center gap-2 bg-background data-[state=active]:border-[#1336EF] data-[state=active]:text-[#1336EF] dark:data-[state=active]:border-primary h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
        >
          <ShieldCheck className="w-4 h-4"/>
          Security
        </TabsTrigger>
      </TabsList>
      <TabsContent value="general">General content.</TabsContent>
      <TabsContent value="billing">Billing content.</TabsContent>
      <TabsContent value="security">Security content.</TabsContent>
    </Tabs>
  ),
};



