'use client';

import React from 'react';
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@c4/reactui';

interface InteractiveContextMenuProps {
  propValues?: Record<string, any>;
  childrenText?: string;
}

export function InteractiveContextMenu({
  propValues = {},
  childrenText = ''
}: InteractiveContextMenuProps) {
  const variant = propValues.variant || 'default';
  const disabled = propValues.disabled || false;
  const triggerWidth = propValues.triggerWidth || 'w-[300px]';
  const triggerHeight = propValues.triggerHeight || 'h-[150px]';
  const contentWidth = propValues.contentWidth || 'w-32';

  const renderMenuContent = () => {
    switch (variant) {
      case 'withShortcuts':
        return (
          <>
            <ContextMenuItem>
              Back
              <ContextMenuShortcut>⌘[</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled>
              Forward
              <ContextMenuShortcut>⌘]</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              Reload
              <ContextMenuShortcut>⌘R</ContextMenuShortcut>
            </ContextMenuItem>
          </>
        );

      case 'withSubmenu':
        return (
          <>
            <ContextMenuItem>
              New Tab
              <ContextMenuShortcut>⌘N</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>More Tools</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>
                  Save Page As...
                  <ContextMenuShortcut>⇧⌘S</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>Create Shortcut...</ContextMenuItem>
                <ContextMenuItem>Name Window...</ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem>Developer Tools</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
          </>
        );

      case 'withCheckboxes':
        return (
          <>
            <ContextMenuCheckboxItem checked>
              Show Comments
              <ContextMenuShortcut>⌘⇧C</ContextMenuShortcut>
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem>Show Preview</ContextMenuCheckboxItem>
          </>
        );

      case 'withRadioGroup':
        return (
          <ContextMenuRadioGroup value="light">
            <ContextMenuLabel inset>Theme</ContextMenuLabel>
            <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
            <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        );

      default:
        return (
          <>
            <ContextMenuItem>Profile</ContextMenuItem>
            <ContextMenuItem>Billing</ContextMenuItem>
            <ContextMenuItem>Team</ContextMenuItem>
            <ContextMenuItem>Subscription</ContextMenuItem>
          </>
        );
    }
  };

  return (
    <div className="flex justify-center p-8">
      <ContextMenu>
        <ContextMenuTrigger 
          className={`flex ${triggerHeight} ${triggerWidth} items-center justify-center rounded-md border border-dashed text-sm ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-context-menu'}`}
        >
          Right click here
        </ContextMenuTrigger>
        <ContextMenuContent className={contentWidth}>
          {renderMenuContent()}
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
}