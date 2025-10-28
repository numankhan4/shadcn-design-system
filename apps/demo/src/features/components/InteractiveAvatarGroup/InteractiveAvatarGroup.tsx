'use client';

import React from 'react';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@c4/reactui';

interface InteractiveAvatarGroupProps {
  propValues: Record<string, any>;
  childrenText: string;
}

export function InteractiveAvatarGroup({ propValues, childrenText }: InteractiveAvatarGroupProps) {
  const maxVisible = propValues.maxVisible || 3;
  const size = propValues.size || 'md';
  const spacing = propValues.spacing || 'sm';
  
  // Map size to className
  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'xs':
        return 'h-5 w-5';
      case 'sm':
        return 'h-8 w-8';
      case 'md':
        return 'h-10 w-10';
      case 'lg':
        return 'h-12 w-12';
      case 'xl':
        return 'h-16 w-16';
      default:
        return 'h-10 w-10';
    }
  };

  // Map spacing to className
  const getSpacingClass = (spacing: string) => {
    switch (spacing) {
      case 'none':
        return 'space-x-0';
      case 'xs':
        return '-space-x-1';
      case 'sm':
        return '-space-x-2';
      case 'md':
        return '-space-x-3';
      case 'lg':
        return '-space-x-4';
      default:
        return '-space-x-2';
    }
  };

  const sizeClass = getSizeClasses(size);
  const spacingClass = getSpacingClass(spacing);

  // Sample avatar data
  const avatars = [
    { src: 'https://github.com/shadcn.png', fallback: 'CN', alt: '@shadcn' },
    { src: 'https://github.com/vercel.png', fallback: 'VC', alt: '@vercel' },
    { src: 'https://github.com/nextjs.png', fallback: 'NJ', alt: '@nextjs' },
    { src: 'https://github.com/typescript.png', fallback: 'TS', alt: '@typescript' },
    { src: 'https://github.com/react.png', fallback: 'RC', alt: '@react' },
  ];

  const visibleAvatars = avatars.slice(0, maxVisible);
  const remainingCount = Math.max(0, avatars.length - maxVisible);

  return (
    <div className={`flex ${spacingClass}`}>
      {visibleAvatars.map((avatar, index) => (
        <Avatar key={index} className={`border-2 border-background ${sizeClass}`}>
          <AvatarImage src={avatar.src} alt={avatar.alt} />
          <AvatarFallback>{avatar.fallback}</AvatarFallback>
        </Avatar>
      ))}
      {remainingCount > 0 && (
        <Avatar className={`border-2 border-background ${sizeClass}`}>
          <AvatarFallback>+{remainingCount}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}