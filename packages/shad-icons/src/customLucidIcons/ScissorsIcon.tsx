import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ScissorsIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M5 10C6.933 10 8.5 8.433 8.5 6.5C8.5 4.567 6.933 3 5 3C3.067 3 1.5 4.567 1.5 6.5C1.5 8.433 3.067 10 5 10Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5 21C6.933 21 8.5 19.433 8.5 17.5C8.5 15.567 6.933 14 5 14C3.067 14 1.5 15.567 1.5 17.5C1.5 19.433 3.067 21 5 21Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.5 6L8.15002 15.98"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.5 17.97L8.15002 7.97998"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ScissorsIcon.displayName = "ScissorsIcon";
