import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const RefreshCwOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M21 8L18.74 5.74C16.931 3.99122 14.516 3.00947 12 3C11 3 10.03 3.16 9.13 3.47M21 8V3M21 8H16M8 16H3M3 16V21M3 16L5.26 18.26C7.06897 20.0088 9.48395 20.9905 12 21C14.49 21 16.74 20 18.36 18.36M3 12C3 9.51 4 7.26 5.64 5.64M21 12C21 13 20.84 13.97 20.53 14.87M22 22L2 2"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

RefreshCwOffIcon.displayName = "RefreshCwOffIcon";
