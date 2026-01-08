import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const LightbulbIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M8.29999 18.04V16.88C5.99999 15.49 4.10999 12.78 4.10999 9.9C4.10999 4.95 8.65999 1.07 13.8 2.19C16.06 2.69 18.04 4.19 19.07 6.26C21.16 10.46 18.96 14.92 15.73 16.87V18.03C15.73 18.32 15.84 18.99 14.77 18.99H9.25999C8.15999 19 8.29999 18.57 8.29999 18.04Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8.5 22C10.79 21.35 13.21 21.35 15.5 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

LightbulbIcon.displayName = "LightbulbIcon";
