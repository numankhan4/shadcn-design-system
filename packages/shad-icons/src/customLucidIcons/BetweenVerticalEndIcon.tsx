import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BetweenVerticalEndIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9 22L12 19L15 22M4 3H9C9.55228 3 10 3.44772 10 4V15C10 15.5523 9.55228 16 9 16H4C3.44772 16 3 15.5523 3 15V4C3 3.44772 3.44772 3 4 3ZM15 3H20C20.5523 3 21 3.44772 21 4V15C21 15.5523 20.5523 16 20 16H15C14.4477 16 14 15.5523 14 15V4C14 3.44772 14.4477 3 15 3Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BetweenVerticalEndIcon.displayName = "BetweenVerticalEndIcon";
