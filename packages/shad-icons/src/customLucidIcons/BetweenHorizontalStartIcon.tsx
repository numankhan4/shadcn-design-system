import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BetweenHorizontalStartIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2 9L5 12L2 15M9 3H20C20.5523 3 21 3.44772 21 4V9C21 9.55228 20.5523 10 20 10H9C8.44772 10 8 9.55228 8 9V4C8 3.44772 8.44772 3 9 3ZM9 14H20C20.5523 14 21 14.4477 21 15V20C21 20.5523 20.5523 21 20 21H9C8.44772 21 8 20.5523 8 20V15C8 14.4477 8.44772 14 9 14Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BetweenHorizontalStartIcon.displayName = "BetweenHorizontalStartIcon";
