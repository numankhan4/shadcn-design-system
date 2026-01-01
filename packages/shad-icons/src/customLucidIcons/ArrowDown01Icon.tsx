import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ArrowDown01Icon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M3 16L7 20M7 20L11 16M7 20V4M17 20V14H15M15 20H19M17 4C18.1046 4 19 4.89543 19 6V8C19 9.10457 18.1046 10 17 10C15.8954 10 15 9.10457 15 8V6C15 4.89543 15.8954 4 17 4Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ArrowDown01Icon.displayName = "ArrowDown01Icon";
