import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const LayersIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M13.0183 2.91512L18.9183 5.53512C20.6183 6.28512 20.6183 7.52512 18.9183 8.27512L13.0183 10.8951C12.3483 11.1951 11.2483 11.1951 10.5783 10.8951L4.67832 8.27512C2.97832 7.52512 2.97832 6.28512 4.67832 5.53512L10.5783 2.91512C11.2483 2.61512 12.3483 2.61512 13.0183 2.91512Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.0083 10.9951C3.0083 11.8351 3.6383 12.8051 4.4083 13.1451L11.1983 16.1651C11.7183 16.3951 12.3083 16.3951 12.8183 16.1651L19.6083 13.1451C20.3783 12.8051 21.0083 11.8351 21.0083 10.9951"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.0083 15.9951C3.0083 16.9251 3.5583 17.7651 4.4083 18.1451L11.1983 21.1651C11.7183 21.3951 12.3083 21.3951 12.8183 21.1651L19.6083 18.1451C20.4583 17.7651 21.0083 16.9251 21.0083 15.9951"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

LayersIcon.displayName = "LayersIcon";
