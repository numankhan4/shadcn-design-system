import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BetweenVerticalStartIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M15 2L12 5L9 2M4 8H9C9.55228 8 10 8.44772 10 9V20C10 20.5523 9.55228 21 9 21H4C3.44772 21 3 20.5523 3 20V9C3 8.44772 3.44772 8 4 8ZM15 8H20C20.5523 8 21 8.44772 21 9V20C21 20.5523 20.5523 21 20 21H15C14.4477 21 14 20.5523 14 20V9C14 8.44772 14.4477 8 15 8Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BetweenVerticalStartIcon.displayName = "BetweenVerticalStartIcon";
