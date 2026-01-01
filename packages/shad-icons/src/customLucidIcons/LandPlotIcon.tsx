import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const LandPlotIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M22 8.99902V14.999C22 17.499 21.5 19.249 20.38 20.379L14 13.999L21.73 6.26903C21.91 7.05903 22 7.95902 22 8.99902Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.73 6.26903L6.26999 21.729C3.25999 21.039 2 18.959 2 14.999V8.99902C2 3.99902 4 1.99902 9 1.99902H15C18.96 1.99902 21.04 3.25903 21.73 6.26903Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M20.38 20.379C19.25 21.499 17.5 21.999 15 21.999H9.00003C7.96003 21.999 7.06002 21.909 6.27002 21.729L14 13.999L20.38 20.379Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6.24002 7.97902C6.92002 5.04902 11.32 5.04902 12 7.97902C12.39 9.69902 11.31 11.159 10.36 12.059C9.67001 12.719 8.58003 12.719 7.88003 12.059C6.93003 11.159 5.84002 9.69902 6.24002 7.97902Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M9.0946 8.69904H9.10359"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

LandPlotIcon.displayName = "LandPlotIcon";
