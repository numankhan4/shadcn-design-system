import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ChartBarStackedIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M11 13V17M15 5V9M3 3V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H21M8 13H15C15.5523 13 16 13.4477 16 14V16C16 16.5523 15.5523 17 15 17H8C7.44772 17 7 16.5523 7 16V14C7 13.4477 7.44772 13 8 13ZM8 5H18C18.5523 5 19 5.44772 19 6V8C19 8.55228 18.5523 9 18 9H8C7.44772 9 7 8.55228 7 8V6C7 5.44772 7.44772 5 8 5Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ChartBarStackedIcon.displayName = "ChartBarStackedIcon";
