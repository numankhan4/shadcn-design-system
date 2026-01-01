import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const EclipseIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2M22 12C22 6.47715 17.5228 2 12 2M22 12C20.6739 13.3261 18.8754 14.0711 17 14.0711C15.1246 14.0711 13.3261 13.3261 12 12C10.6739 10.6739 9.92893 8.87536 9.92893 7C9.92893 5.12464 10.6739 3.32608 12 2"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

EclipseIcon.displayName = "EclipseIcon";
