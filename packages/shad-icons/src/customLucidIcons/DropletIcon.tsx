import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const DropletIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12.61 2.71C12.25 2.43 11.75 2.43 11.39 2.71C9.49004 4.16 3.88003 8.89 3.91003 14.4C3.91003 18.86 7.54004 22.5 12.01 22.5C16.48 22.5 20.11 18.87 20.11 14.41C20.12 8.98 14.5 4.17 12.61 2.71Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

DropletIcon.displayName = "DropletIcon";
