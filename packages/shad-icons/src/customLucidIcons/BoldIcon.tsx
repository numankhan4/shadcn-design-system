import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BoldIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M5.38 4.5C5.38 3.4 6.28 2.5 7.38 2.5H12.5C15.12 2.5 17.25 4.63 17.25 7.25C17.25 9.87 15.12 12 12.5 12H5.38V4.5Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.38 12H14.88C17.5 12 19.63 14.13 19.63 16.75C19.63 19.37 17.5 21.5 14.88 21.5H7.38C6.28 21.5 5.38 20.6 5.38 19.5V12Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BoldIcon.displayName = "BoldIcon";
