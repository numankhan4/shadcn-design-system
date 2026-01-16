import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FileCogIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14 2V6C14 6.53043 14.2108 7.03914 14.5858 7.41421C14.9609 7.78929 15.4696 8 16 8H20M3.20005 12.9L2.30005 12.5M3.20005 15.1L2.30005 15.5M4.67705 21.5C5.03985 21.82 5.50632 21.9976 5.99005 22H18C18.5305 22 19.0392 21.7893 19.4143 21.4142C19.7893 21.0391 20 20.5304 20 20V7L15 2H6.00005C5.46962 2 4.96091 2.21071 4.58584 2.58579C4.21076 2.96086 4.00005 3.46957 4.00005 4V6.5M4.90005 11.2L4.50005 10.3M4.90005 16.8L4.50005 17.7M7.50005 10.3L7.10005 11.2M7.50005 17.7L7.10005 16.8M9.70005 12.5L8.80005 12.9M9.70005 15.5L8.80005 15.1M9.00005 14C9.00005 15.6569 7.6569 17 6.00005 17C4.34319 17 3.00005 15.6569 3.00005 14C3.00005 12.3431 4.34319 11 6.00005 11C7.6569 11 9.00005 12.3431 9.00005 14Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FileCogIcon.displayName = "FileCogIcon";
