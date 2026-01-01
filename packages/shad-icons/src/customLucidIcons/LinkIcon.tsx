import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const LinkIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M13.06 10.94C15.31 13.19 15.31 16.83 13.06 19.07C10.81 21.31 7.16997 21.32 4.92997 19.07C2.68997 16.82 2.67997 13.18 4.92997 10.94"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.59 13.41C8.24996 11.07 8.24996 7.27 10.59 4.92C12.93 2.57 16.73 2.58 19.08 4.92C21.43 7.26 21.42 11.06 19.08 13.41"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

LinkIcon.displayName = "LinkIcon";
