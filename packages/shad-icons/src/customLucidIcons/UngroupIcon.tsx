import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const UngroupIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 4H6C5.44772 4 5 4.44772 5 5V9C5 9.55228 5.44772 10 6 10H12C12.5523 10 13 9.55228 13 9V5C13 4.44772 12.5523 4 12 4Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M18 14H12C11.4477 14 11 14.4477 11 15V19C11 19.5523 11.4477 20 12 20H18C18.5523 20 19 19.5523 19 19V15C19 14.4477 18.5523 14 18 14Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

UngroupIcon.displayName = "UngroupIcon";
