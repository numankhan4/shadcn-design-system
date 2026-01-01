import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const DiamondIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M20.9449 14.5549L14.5549 20.9449C13.1549 22.3449 10.8549 22.3449 9.4449 20.9449L3.05488 14.5549C1.65488 13.1549 1.65488 10.8549 3.05488 9.4449L9.4449 3.05488C10.8449 1.65488 13.1449 1.65488 14.5549 3.05488L20.9449 9.4449C22.3449 10.8549 22.3449 13.1549 20.9449 14.5549Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

DiamondIcon.displayName = "DiamondIcon";
