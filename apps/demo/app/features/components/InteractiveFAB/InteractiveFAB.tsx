'use client';

import React from 'react';
import { FABRoot, FABTrigger, FABMenu, FABItem, FABLabel, FABBadge } from '@c4/reactui';

interface InteractiveFABProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'destructive' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square' | 'pill';
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'bottom-center' | 'top-center';
  menuDirection?: 'up' | 'down' | 'left' | 'right';
  icon?: string;
  showBadge?: boolean;
  badgeCount?: number;
  showMenu?: boolean;
  animation?: 'scale' | 'slide' | 'fade';
  disabled?: boolean;
  showBackdrop?: boolean;
  menuItemCount?: number;
}

export function InteractiveFAB({
  variant = 'primary',
  size = 'md',
  shape = 'circle',
  position = 'bottom-right',
  menuDirection = 'up',
  icon = 'Plus',
  showBadge = false,
  badgeCount = 5,
  showMenu = true,
  animation = 'scale',
  disabled = false,
  showBackdrop = true,
  menuItemCount = 3,
}: InteractiveFABProps) {
  const menuItems = [
    { id: 'edit', label: 'Edit', icon: 'Edit' },
    { id: 'share', label: 'Share', icon: 'Share2' },
    { id: 'heart', label: 'Like', icon: 'Heart' },
    { id: 'download', label: 'Download', icon: 'Download' },
    { id: 'archive', label: 'Archive', icon: 'Archive' },
    { id: 'delete', label: 'Delete', icon: 'Trash2' },
  ].slice(0, menuItemCount);

  return (
    // Wrap in relative positioned container for demo preview
    <div className="relative w-full h-[300px] bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg overflow-hidden flex items-center justify-center p-4">
        <span className="text-center">Floating button is on {position.replace('-', ' ')}</span>
      <FABRoot
        variant={variant}
        size={size}
        shape={shape}
        position={position}
        menuDirection={menuDirection}
        disabled={disabled}
        showBackdrop={showBackdrop}
        closeOnItemClick={true}
        closeOnOutsideClick={true}
        closeOnEscape={true}
      >
        <FABTrigger icon={icon} ariaLabel="Floating action button">
          {showBadge && <FABBadge count={badgeCount} />}
        </FABTrigger>

        {showMenu && (
          <FABMenu animation={animation}>
            {menuItems.map((item, index) => (
              <FABItem
                key={item.id}
                id={item.id}
                label={item.label}
                icon={item.icon}
                variant={item.id === 'delete' ? 'destructive' : undefined}
              >
                <FABLabel>{item.label}</FABLabel>
              </FABItem>
            ))}
          </FABMenu>
        )}
      </FABRoot>
    </div>
  );
}
