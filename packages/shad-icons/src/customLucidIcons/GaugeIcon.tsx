import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const GaugeIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M19.14 18.9998C20.91 17.1998 22 14.7198 22 11.9998C22 6.47976 17.52 1.99976 12 1.99976C6.48 1.99976 2 6.47976 2 11.9998C2 14.7198 3.08 17.1798 4.84 18.9898"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 20.9998C13.8667 20.9998 15.38 19.4865 15.38 17.6198C15.38 15.753 13.8667 14.2398 12 14.2398C10.1333 14.2398 8.62 15.753 8.62 17.6198C8.62 19.4865 10.1333 20.9998 12 20.9998Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.25 11.4998H16C16.82 11.4998 17.5 10.8298 17.5 9.99976C17.5 9.17976 16.82 8.49976 16 8.49976C15.18 8.49976 14.5 9.16976 14.5 9.99976V10.7498C14.5 11.1598 14.84 11.4998 15.25 11.4998Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

GaugeIcon.displayName = "GaugeIcon";
