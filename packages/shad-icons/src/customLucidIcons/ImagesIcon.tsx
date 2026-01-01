import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ImagesIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M21.68 16.96L18.55 9.65C17.49 7.17 15.54 7.07 14.23 9.43L12.34 12.84C11.38 14.57 9.59005 14.72 8.35005 13.17L8.13005 12.89C6.84005 11.27 5.02005 11.47 4.09005 13.32L2.37005 16.77C1.16005 19.17 2.91005 22 5.59005 22H18.35C20.95 22 22.7 19.35 21.68 16.96Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6.96997 8C8.62682 8 9.96997 6.65685 9.96997 5C9.96997 3.34315 8.62682 2 6.96997 2C5.31312 2 3.96997 3.34315 3.96997 5C3.96997 6.65685 5.31312 8 6.96997 8Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ImagesIcon.displayName = "ImagesIcon";
