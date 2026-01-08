import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const RotateCwIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14.89 5.08002C14.02 4.82002 13.06 4.65002 12 4.65002C7.21004 4.65002 3.33004 8.53002 3.33004 13.32C3.33004 18.11 7.21004 21.99 12 21.99C16.79 21.99 20.67 18.11 20.67 13.32C20.67 11.54 20.13 9.88002 19.21 8.50002"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M16.13 5.32L13.24 2"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M16.13 5.32001L12.76 7.78001"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

RotateCwIcon.displayName = "RotateCwIcon";
