import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MountainSnowIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4.14 15.08C6.76 13.51 9.38 13.65 12 15.5C14.74 17.44 17.49 17.5 20.23 15.69M8 3L12 11L17 6L22 21H2L8 3Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MountainSnowIcon.displayName = "MountainSnowIcon";
