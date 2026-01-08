import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ShowerHeadIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4 4L6.5 6.5M13.5 6.5C12.5686 5.58718 11.3145 5.07883 10.0104 5.08542C8.70621 5.09201 7.45736 5.613 6.53518 6.53518C5.613 7.45736 5.09201 8.70621 5.08542 10.0104C5.07883 11.3145 5.58718 12.5686 6.5 13.5M15 5L5 15M14 17V17.01M10 16V16.01M13 13V13.01M16 10V10.01M11 20V20.01M17 14V14.01M20 11V11.01"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ShowerHeadIcon.displayName = "ShowerHeadIcon";
