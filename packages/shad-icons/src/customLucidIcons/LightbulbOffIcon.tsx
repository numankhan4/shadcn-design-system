import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const LightbulbOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M20.0301 2.48L4.18005 18.33"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.24996 13C4.82996 12.03 4.57996 10.98 4.57996 9.9C4.57996 4.99 8.79996 1.12 13.6 2.17C15.06 2.49 16.36 3.27 17.36 4.35"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M19.06 7.3C20.28 11.18 18.31 15.08 15.52 16.87V18.03C15.52 18.32 15.62 18.99 14.62 18.99H9.42003C8.39003 18.99 8.52003 18.56 8.52003 18.03V16.87C8.04003 16.57 7.59003 16.2 7.16003 15.77"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8.5 22C10.79 21.35 13.21 21.35 15.5 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

LightbulbOffIcon.displayName = "LightbulbOffIcon";
