import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ReplaceAllIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14 4C14 2.9 14.9 2 16 2M20 2C21.1 2 22 2.9 22 4M22 8C22 9.1 21.1 10 20 10M16 10C14.9 10 14 9.1 14 8M3 7L6 10M6 10L9 7M6 10V5C6 3.3 7.3 2 9 2H10M14 14C15.1 14 16 14.9 16 16V20C16 21.1 15.1 22 14 22M20 14C21.1 14 22 14.9 22 16V20C22 21.1 21.1 22 20 22M4 14H8C9.10457 14 10 14.8954 10 16V20C10 21.1046 9.10457 22 8 22H4C2.89543 22 2 21.1046 2 20V16C2 14.8954 2.89543 14 4 14Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ReplaceAllIcon.displayName = "ReplaceAllIcon";
