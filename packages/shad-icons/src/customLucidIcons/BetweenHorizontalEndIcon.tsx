import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BetweenHorizontalEndIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M22 15L19 12L22 9M4 3H15C15.5523 3 16 3.44772 16 4V9C16 9.55228 15.5523 10 15 10H4C3.44772 10 3 9.55228 3 9V4C3 3.44772 3.44772 3 4 3ZM4 14H15C15.5523 14 16 14.4477 16 15V20C16 20.5523 15.5523 21 15 21H4C3.44772 21 3 20.5523 3 20V15C3 14.4477 3.44772 14 4 14Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BetweenHorizontalEndIcon.displayName = "BetweenHorizontalEndIcon";
