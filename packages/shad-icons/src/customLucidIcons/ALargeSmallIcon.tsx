import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ALargeSmallIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M21 14H16M16 16V12.5C16 11.837 16.2634 11.2011 16.7322 10.7322C17.2011 10.2634 17.837 10 18.5 10C19.163 10 19.7989 10.2634 20.2678 10.7322C20.7366 11.2011 21 11.837 21 12.5V16M4.5 13H10.5M3 16L7.5 7L12 16"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ALargeSmallIcon.displayName = "ALargeSmallIcon";
