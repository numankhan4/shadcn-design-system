import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CornerUpLeftIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9 14L4 9M4 9L9 4M4 9H16C17.0609 9 18.0783 9.42143 18.8284 10.1716C19.5786 10.9217 20 11.9391 20 13V20"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CornerUpLeftIcon.displayName = "CornerUpLeftIcon";
