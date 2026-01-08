import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ArrowsUpFromLineIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4 6L7 3M7 3L10 6M7 3V17M14 6L17 3M17 3L20 6M17 3V17M4 21H20"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ArrowsUpFromLineIcon.displayName = "ArrowsUpFromLineIcon";
