import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SendHorizontalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.01 4.23001L18.57 8.51001C22.41 10.43 22.41 13.57 18.57 15.49L10.01 19.77C4.25002 22.65 1.90002 20.29 4.78002 14.54L5.65002 12.81C5.87002 12.37 5.87002 11.64 5.65002 11.2L4.78002 9.46001C1.90002 3.71001 4.26002 1.35001 10.01 4.23001Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.93994 12H11.3399"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SendHorizontalIcon.displayName = "SendHorizontalIcon";
