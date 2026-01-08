import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SkipBackIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M20.2397 7.22005V16.7901C20.2397 18.7501 18.1097 19.98 16.4097 19L12.2597 16.61L8.10972 14.21C6.40972 13.23 6.40972 10.78 8.10972 9.80004L12.2597 7.40004L16.4097 5.01006C18.1097 4.03006 20.2397 5.25005 20.2397 7.22005Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.75977 18.1801V5.82007"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SkipBackIcon.displayName = "SkipBackIcon";
