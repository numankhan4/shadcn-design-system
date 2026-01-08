import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const TriangleAlertIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M11.99 8.99316V13.9932"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.99 21.4032H5.93005C2.46005 21.4032 1.01005 18.9232 2.69005 15.8932L5.81005 10.2732L8.75005 4.99319C10.53 1.78319 13.45 1.78319 15.23 4.99319L18.17 10.2832L21.29 15.9032C22.97 18.9332 21.51 21.4132 18.05 21.4132H11.99V21.4032Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.9845 16.9932H11.9935"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

TriangleAlertIcon.displayName = "TriangleAlertIcon";
