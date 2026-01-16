import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const TestTubesIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9 2V19.5C9 20.163 8.73661 20.7989 8.26777 21.2678C7.79893 21.7366 7.16304 22 6.5 22C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V2M20 2V19.5C20 20.163 19.7366 20.7989 19.2678 21.2678C18.7989 21.7366 18.163 22 17.5 22C16.837 22 16.2011 21.7366 15.7322 21.2678C15.2634 20.7989 15 20.163 15 19.5V2M3 2H10M14 2H21M9 16H4M20 16H15"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

TestTubesIcon.displayName = "TestTubesIcon";
