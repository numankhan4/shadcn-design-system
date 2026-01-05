import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ChartPieIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M18.2972 12.0209C20.8972 12.0209 21.9772 11.0209 21.0172 7.74087C20.3672 5.53087 18.4672 3.63087 16.2572 2.98087C12.9772 2.02087 11.9772 3.10087 11.9772 5.70087V8.58087C11.9772 11.0209 12.9772 12.0209 14.9772 12.0209H18.2972Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M19.9772 14.7209C19.0472 19.3509 14.6072 22.7109 9.55723 21.8909C5.76723 21.2809 2.71723 18.2309 2.09723 14.4409C1.28723 9.41088 4.62723 4.97088 9.23723 4.03088"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ChartPieIcon.displayName = "ChartPieIcon";
