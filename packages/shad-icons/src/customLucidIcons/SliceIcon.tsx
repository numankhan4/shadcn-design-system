import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SliceIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M8 14L2 20H11V17M8 14L18.37 3.62999C18.7678 3.23216 19.3074 3.00867 19.87 3.00867C20.4326 3.00867 20.9722 3.23216 21.37 3.62999C21.7678 4.02781 21.9913 4.56738 21.9913 5.12999C21.9913 5.6926 21.7678 6.23216 21.37 6.62999L11 17M8 14L11 17"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SliceIcon.displayName = "SliceIcon";
