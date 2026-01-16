import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CornerRightUpIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10 9L15 4M15 4L20 9M15 4V16C15 17.0609 14.5786 18.0783 13.8284 18.8284C13.0783 19.5786 12.0609 20 11 20H4"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CornerRightUpIcon.displayName = "CornerRightUpIcon";
