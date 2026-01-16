import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const RefreshCcwIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2 12C2 17.52 6.48 22 12 22C17.52 22 20.89 16.44 20.89 16.44M20.89 16.44H16.37M20.89 16.44V21.44M22 12C22 6.48 17.56 2 12 2C5.33 2 2 7.56 2 7.56M2 7.56V2.56M2 7.56H6.44"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

RefreshCcwIcon.displayName = "RefreshCcwIcon";
