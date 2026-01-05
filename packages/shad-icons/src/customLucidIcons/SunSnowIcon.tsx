import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SunSnowIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10 9C9.20435 9 8.44129 9.31607 7.87868 9.87868C7.31607 10.4413 7 11.2044 7 12C7 12.7956 7.31607 13.5587 7.87868 14.1213C8.44129 14.6839 9.20435 15 10 15M2 12H3M14 21V3M10 4V3M10 21V20M3.64 18.36L4.34 17.66M4.34 6.34L3.64 5.64M14 12H22M17 4L14 7M14 17L17 20M21 15L18 12L21 9"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SunSnowIcon.displayName = "SunSnowIcon";
