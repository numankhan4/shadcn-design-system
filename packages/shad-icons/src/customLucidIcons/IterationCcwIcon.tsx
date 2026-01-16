import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const IterationCcwIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14.89 5.08C14.02 4.82 13.06 4.65 12 4.65C7.20996 4.65 3.32996 8.53 3.32996 13.32C3.32996 18.12 7.20996 22 12 22C16.79 22 20.67 18.12 20.67 13.33C20.67 11.55 20.13 9.89 19.21 8.51"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M16.13 5.32L13.24 2"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M16.13 5.32L12.76 7.78"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

IterationCcwIcon.displayName = "IterationCcwIcon";
