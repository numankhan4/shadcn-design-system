'use client';

import React from 'react';
import { CopyButtonPro } from '@c4/reactui';

interface InteractiveCopyButtonProps {
  propValues?: Record<string, any>;
}

export function InteractiveCopyButton({
  propValues = {}
}: Readonly<InteractiveCopyButtonProps>) {
  const textToCopy = propValues.textToCopy || 'npm install @c4/reactui';
  const label = propValues.label || 'Copy';
  const copiedLabel = propValues.copiedLabel || 'Copied';
  const size = propValues.size || 'md';
  const iconPosition = propValues.iconPosition || 'end';
  const gap = propValues.gap;
  const variant = propValues.variant || 'default';
  const disabled = propValues.disabled || false;
  const copiedDuration = propValues.copiedDuration || 2000;
  const iconColor = propValues.iconColor || '';
  const textColor = propValues.textColor || '';

  return (
    <div className="flex justify-center items-center p-8">
      <CopyButtonPro
        textToCopy={textToCopy}
        label={label}
        copiedLabel={copiedLabel}
        size={size}
        iconPosition={iconPosition}
        gap={gap}
        variant={variant}
        disabled={disabled}
        copiedDuration={copiedDuration}
        iconColor={iconColor || undefined}
        textColor={textColor || undefined}
        onCopySuccess={() => console.log('✅ Copied to clipboard!')}
        onCopyError={(error) => console.error('❌ Copy failed:', error)}
      />
    </div>
  );
}
