import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const GemIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M16.29 2.64999H7.69995C5.99995 2.64999 5.24995 3.49999 4.78995 4.53999L2.22995 10.3C1.76995 11.34 2.01995 12.89 2.78995 13.73L9.64995 21.27C10.95 22.69 13.07 22.69 14.36 21.27L21.21 13.72C21.98 12.87 22.23 11.33 21.76 10.29L19.2 4.52999C18.74 3.49999 17.99 2.64999 16.29 2.64999Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.5 8.5H20.5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

GemIcon.displayName = "GemIcon";
