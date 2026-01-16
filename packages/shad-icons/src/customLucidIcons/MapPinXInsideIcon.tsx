import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MapPinXInsideIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M3.61995 8.48976C5.58995 -0.170242 18.42 -0.160242 20.38 8.49976C21.53 13.5798 18.37 17.8798 15.6 20.5398C13.59 22.4798 10.41 22.4798 8.38995 20.5398C5.62995 17.8798 2.46995 13.5698 3.61995 8.48976Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M14 12.9598L10.04 8.99976"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M13.96 9.03975L10 12.9997"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MapPinXInsideIcon.displayName = "MapPinXInsideIcon";
