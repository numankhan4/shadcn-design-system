import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MicrowaveIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M18 8V15M6 19V21M18 19V21M4 4H20C21.1046 4 22 4.89543 22 6V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V6C2 4.89543 2.89543 4 4 4ZM7 8H13C13.5523 8 14 8.44772 14 9V14C14 14.5523 13.5523 15 13 15H7C6.44772 15 6 14.5523 6 14V9C6 8.44772 6.44772 8 7 8Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MicrowaveIcon.displayName = "MicrowaveIcon";
