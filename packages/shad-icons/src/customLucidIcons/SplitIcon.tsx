import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SplitIcon = forwardRef<SVGSVGElement, LucideProps>(({
  size = 24,
  color = 'currentColor',
  strokeWidth = 1.5,
  absoluteStrokeWidth = false,
  ...rest
}, ref) => {
  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d="M16 3H21M21 3V8M21 3L15 9M8 3H3M3 3V8M3 3L10.828 10.828C11.2047 11.2046 11.5025 11.6526 11.7037 12.1458C11.905 12.639 12.0057 13.1674 12 13.7V22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SplitIcon.displayName = "SplitIcon";
