import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MousePointerClickIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M7.19995 2.20001L7.99995 5.10001M5.09995 8.00001L2.19995 7.20001M14 4.10001L12 6.00001M5.99995 12L4.09995 14M8.99995 9.00001L14 21L15.8 15.8L21 14L8.99995 9.00001Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MousePointerClickIcon.displayName = "MousePointerClickIcon";
