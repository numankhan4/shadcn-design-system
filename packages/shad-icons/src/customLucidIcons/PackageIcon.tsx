import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PackageIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12.92 2.26109L19.43 5.7711C20.19 6.1811 20.19 7.3511 19.43 7.7611L12.92 11.2711C12.34 11.5811 11.66 11.5811 11.08 11.2711L4.57 7.7611C3.81 7.3511 3.81 6.1811 4.57 5.7711L11.08 2.26109C11.66 1.95109 12.34 1.95109 12.92 2.26109Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.61 10.1311L9.66 13.1611C10.41 13.5411 10.89 14.3111 10.89 15.1511V20.8711C10.89 21.7011 10.02 22.2311 9.28 21.8611L3.23 18.8311C2.48 18.4511 2 17.6811 2 16.8411V11.1211C2 10.2911 2.87 9.76109 3.61 10.1311Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M20.39 10.1311L14.34 13.1611C13.59 13.5411 13.11 14.3111 13.11 15.1511V20.8711C13.11 21.7011 13.98 22.2311 14.72 21.8611L20.77 18.8311C21.52 18.4511 22 17.6811 22 16.8411V11.1211C22 10.2911 21.13 9.76109 20.39 10.1311Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PackageIcon.displayName = "PackageIcon";
