import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CloudIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M7.27102 13.01C6.74102 12.74 6.15102 12.6 5.55102 12.6C0.871016 12.93 0.871016 19.74 5.55102 20.07H16.641C17.991 20.08 19.291 19.58 20.281 18.67C23.571 15.8 21.811 10.03 17.481 9.48C15.921 0.110001 2.39102 3.67 5.60102 12.6"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.851 9.92001C16.371 9.66001 16.941 9.52001 17.521 9.51001"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CloudIcon.displayName = "CloudIcon";
