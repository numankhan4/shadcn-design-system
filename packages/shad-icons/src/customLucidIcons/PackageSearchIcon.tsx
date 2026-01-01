import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PackageSearchIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M3.67004 7.4411L12.5 12.5511L21.27 7.47107"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.5 21.6111V12.5411"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M22.11 12.8311V9.1711C22.11 7.7911 21.12 6.11112 19.91 5.44112L14.57 2.4811C13.43 1.8411 11.57 1.8411 10.43 2.4811L5.09 5.44112C3.88 6.11112 2.89001 7.7911 2.89001 9.1711V14.8311C2.89001 16.2111 3.88 17.8911 5.09 18.5611L10.43 21.5211C11 21.8411 11.75 22.0011 12.5 22.0011C13.25 22.0011 14 21.8411 14.57 21.5211"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M19.7 21.4011C21.4673 21.4011 22.9 19.9684 22.9 18.2011C22.9 16.4338 21.4673 15.0011 19.7 15.0011C17.9327 15.0011 16.5 16.4338 16.5 18.2011C16.5 19.9684 17.9327 21.4011 19.7 21.4011Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M23.5 22.0011L22.5 21.0011"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PackageSearchIcon.displayName = "PackageSearchIcon";
