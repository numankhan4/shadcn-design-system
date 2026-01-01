import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const RotateCcwIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9.10996 5.08002C9.97996 4.82002 10.94 4.65002 12 4.65002C16.79 4.65002 20.67 8.53002 20.67 13.32C20.67 18.11 16.79 21.99 12 21.99C7.20996 21.99 3.32996 18.11 3.32996 13.32C3.32996 11.54 3.86996 9.88002 4.78996 8.50002"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M7.87 5.32L10.76 2"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M7.87 5.32001L11.24 7.78001"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

RotateCcwIcon.displayName = "RotateCcwIcon";
