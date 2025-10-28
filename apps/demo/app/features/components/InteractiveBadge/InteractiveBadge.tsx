'use client';

import React from 'react';
import { Badge } from '@c4/reactui';
import { BadgeCheck, X } from 'lucide-react';

interface InteractiveBadgeProps {
  propValues?: Record<string, any>;
  childrenText?: string;
}

export function InteractiveBadge({
  propValues = {},
  childrenText = ''
}: Readonly<InteractiveBadgeProps>) {
  const variant = propValues.variant || 'default';
  const showIcon = propValues.showIcon || false;
  const iconPosition = propValues.iconPosition || 'left';
  const isClickable = propValues.isClickable || false;
  const isDismissible = propValues.isDismissible || false;
  const size = propValues.size || 'default';
  const shape = propValues.shape || 'default';
  const text = propValues.text || 'Badge';

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-xs px-2 py-0.5';
      case 'lg':
        return 'text-sm px-3 py-1';
      default:
        return 'text-xs px-2.5 py-0.5';
    }
  };

  const getShapeClasses = () => {
    switch (shape) {
      case 'pill':
        return 'rounded-full';
      case 'square':
        return 'rounded-sm';
      case 'rounded':
        return 'rounded-md';
      default:
        return 'rounded-md';
    }
  };

  const handleClick = () => {
    if (isClickable) {
      alert('Badge clicked!');
    }
  };

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert('Badge dismissed!');
  };

  const renderIcon = () => {
    if (!showIcon) return null;
    return <BadgeCheck className="h-3 w-3" />;
  };

  const renderContent = () => {
    const icon = renderIcon();
    
    if (iconPosition === 'right') {
      return (
        <>
          {text}
          {icon && <span className="ml-1">{icon}</span>}
        </>
      );
    }
    
    return (
      <>
        {icon && <span className="mr-1">{icon}</span>}
        {text}
      </>
    );
  };

  const badgeClassName = `
    ${getSizeClasses()} 
    ${getShapeClasses()} 
    ${isClickable ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''}
    ${isDismissible ? 'pr-1' : ''}
  `.trim();

  return (
    <div className="flex justify-center items-center gap-4 p-8">
      <Badge
        variant={variant}
        className={badgeClassName}
        onClick={isClickable ? handleClick : undefined}
        role={isClickable ? 'button' : undefined}
      >
        <span className="flex items-center">
          {renderContent()}
          {isDismissible && (
            <button
              onClick={handleDismiss}
              className="ml-1 hover:bg-black/10 rounded-full p-0.5"
              aria-label="Dismiss"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          )}
        </span>
      </Badge>
    </div>
  );
}