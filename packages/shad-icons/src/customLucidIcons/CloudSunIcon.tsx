import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CloudSunIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M20.2704 18.68C19.2804 19.59 17.9804 20.09 16.6304 20.08H5.54043C0.87043 19.74 0.860431 12.94 5.54043 12.6H5.59043C2.89043 5.06002 12.1204 1.34002 16.0004 6.03002V6.04002C16.7004 6.90002 17.2304 8.04002 17.4704 9.49002C18.8004 9.66002 19.8804 10.31 20.6504 11.23C22.4004 13.3 22.5504 16.68 20.2704 18.68Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M7.26045 13.01C6.74045 12.75 6.17045 12.61 5.59045 12.6"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.8505 9.92001C16.3705 9.66001 16.9405 9.52001 17.5205 9.51001"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.9705 8.5C21.9705 9.6 21.4605 10.59 20.6505 11.23C19.8805 10.31 18.8005 9.66 17.4705 9.49C17.2305 8.04 16.7005 6.9 16.0005 6.04V6.03C16.6305 5.39 17.5105 5 18.4705 5C20.4005 5 21.9705 6.57 21.9705 8.5Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CloudSunIcon.displayName = "CloudSunIcon";
