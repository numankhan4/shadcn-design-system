import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BriefcaseBusinessIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M7.99995 21H15.9999C20.0199 21 20.7399 19.39 20.9499 17.43L21.6999 9.43C21.9699 6.99 21.2699 5 16.9999 5H6.99995C2.72995 5 2.02995 6.99 2.29995 9.43L3.04995 17.43C3.25995 19.39 3.97995 21 7.99995 21Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8 5V4.2C8 2.43 8 1 11.2 1H12.8C16 1 16 2.43 16 4.2V5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M14 12V13C14 13.01 14 13.01 14 13.02C14 14.11 13.99 15 12 15C10.02 15 10 14.12 10 13.03V12C10 11 10 11 11 11H13C14 11 14 11 14 12Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.65 10C19.34 11.68 16.7 12.68 14 13.02"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M2.62 10.27C4.87 11.81 7.41 12.74 10 13.03"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BriefcaseBusinessIcon.displayName = "BriefcaseBusinessIcon";
