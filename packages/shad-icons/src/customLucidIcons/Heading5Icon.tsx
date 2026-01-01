import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const Heading5Icon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4 12H12M4 18V6M12 18V6M21 10H17V13H18.3C19.8 13 21 14.1 21 15.5C21 16.9 19.8 18 18.3 18C17.8 18 17.4 17.9 17 17.7"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

Heading5Icon.displayName = "Heading5Icon";
