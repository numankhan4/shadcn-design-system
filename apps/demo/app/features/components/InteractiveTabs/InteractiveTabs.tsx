'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@c4/reactui';
import { User, Lock, Bell, ListCollapse, ReceiptText, ShieldCheck } from "lucide-react";
import { JSX } from 'react';

interface TabOption {
  value: string;
  label: string;
  icon?: string;
  disabled?: boolean;
  content: string;
}

interface InteractiveTabsProps {
  defaultValue: string;
  className?: string;
  variant?: 'default' | 'multiple' | 'icons' | 'disabled' | 'underline';
}

const iconMap: Record<string, JSX.Element> = {
  user: <User className="w-4 h-4" />,
  lock: <Lock className="w-4 h-4" />,
  bell: <Bell className="w-4 h-4" />,
  list: <ListCollapse className="w-4 h-4" />,
  receipt: <ReceiptText className="w-4 h-4" />,
  shield: <ShieldCheck className="w-4 h-4" />,
};

const tabVariants: Record<string, TabOption[]> = {
  default: [
    { value: 'account', label: 'Account', content: 'Make changes to your account here.' },
    { value: 'password', label: 'Password', content: 'Change your password here.' },
  ],
  multiple: [
    { value: 'profile', label: 'Profile', content: 'Your profile information goes here.' },
    { value: 'settings', label: 'Settings', content: 'Adjust your settings here.' },
    { value: 'notifications', label: 'Notifications', content: 'Manage your notifications here.' },
  ],
  icons: [
    { value: 'account', label: 'Account', icon: 'user', content: 'Account content' },
    { value: 'password', label: 'Password', icon: 'lock', content: 'Password content' },
    { value: 'notifications', label: 'Notifications', icon: 'bell', content: 'Notifications content' },
  ],
  disabled: [
    { value: 'account', label: 'Account', content: 'Account info.' },
    { value: 'password', label: 'Password', content: 'Password settings.' },
    { value: 'billing', label: 'Billing (Disabled)', disabled: true, content: 'Billing is unavailable.' },
  ],
  underline: [
    { value: 'general', label: 'General', icon: 'list', content: 'General content.' },
    { value: 'billing', label: 'Billing', icon: 'receipt', content: 'Billing content.' },
    { value: 'security', label: 'Security', icon: 'shield', content: 'Security content.' },
  ],
};

export const InteractiveTabs = ({
  defaultValue,
  className = 'w-96',
  variant = 'default',
}: InteractiveTabsProps) => {
  const tabs = tabVariants[variant] || tabVariants.default;

  // Special underline style for 'underline' variant
  const listClass =
    variant === 'underline'
      ? 'bg-background rounded-none p-0 h-auto w-full justify-start overflow-x-auto'
      : variant === 'multiple' || variant === 'icons' || variant === 'disabled'
      ? 'grid grid-cols-3'
      : 'grid grid-cols-2';

  return (
    <Tabs defaultValue={defaultValue} className={className}>
      <TabsList className={listClass}>
        {tabs.map(tab => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            disabled={tab.disabled}
            className={
              variant === 'underline'
                ? 'flex items-center gap-2 bg-background data-[state=active]:border-[#1336EF] data-[state=active]:text-[#1336EF] dark:data-[state=active]:border-primary h-full rounded-none border-0 border-b-2 border-transparent data-[state=active]:shadow-none px-4 py-2.5 font-medium text-sm text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap'
                : tab.icon
                ? 'flex items-center gap-2'
                : undefined
            }
          >
            {tab.icon && iconMap[tab.icon]}
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map(tab => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};