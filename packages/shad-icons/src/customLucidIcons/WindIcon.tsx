import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const WindIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M1.9668 15H18.4668C20.3968 15 21.9668 16.57 21.9668 18.5C21.9668 20.43 20.3968 22 18.4668 22C16.5368 22 14.9668 20.43 14.9668 18.5V18"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M1.9668 12H18.4668C20.3868 12 21.9668 10.43 21.9668 8.5C21.9668 6.58 20.3868 5 18.4668 5C16.5468 5 14.9668 6.57 14.9668 8.5V9"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M1.9668 9H9.27679C10.7668 9 11.9668 7.79 11.9668 6.31C11.9668 4.82 10.7568 3.62 9.27679 3.62C7.78679 3.62 6.58679 4.83 6.58679 6.31V6.69"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

WindIcon.displayName = "WindIcon";
