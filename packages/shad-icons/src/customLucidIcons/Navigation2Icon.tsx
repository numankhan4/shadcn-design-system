import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const Navigation2Icon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9.17005 4.21L3.07005 15.8C1.62005 18.55 4.55005 21.54 7.33005 20.15L10.57 18.53C11.47 18.08 12.53 18.08 13.43 18.53L16.67 20.15C19.45 21.54 22.37 18.55 20.93 15.8L14.83 4.21C13.63 1.93 10.37 1.93 9.17005 4.21Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

Navigation2Icon.displayName = "Navigation2Icon";
