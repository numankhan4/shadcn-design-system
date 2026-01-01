import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CrownIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M16.7006 18.9835H7.30057C6.88057 18.9835 6.41057 18.6535 6.27057 18.2535L2.13057 6.67353C1.54057 5.01353 2.23057 4.50353 3.65057 5.52353L7.55057 8.31353C8.20057 8.76353 8.94057 8.53353 9.22057 7.80353L10.9806 3.11353C11.5406 1.61353 12.4706 1.61353 13.0306 3.11353L14.7906 7.80353C15.0706 8.53353 15.8106 8.76353 16.4506 8.31353L20.1106 5.70353C21.6706 4.58353 22.4206 5.15353 21.7806 6.96353L17.7406 18.2735C17.5906 18.6535 17.1206 18.9835 16.7006 18.9835Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6.50061 22.0035H17.5006"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M9.50061 14.0035H14.5006"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CrownIcon.displayName = "CrownIcon";
