import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const Music2Icon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M7.46997 22C9.67911 22 11.47 20.2091 11.47 18C11.47 15.7909 9.67911 14 7.46997 14C5.26083 14 3.46997 15.7909 3.46997 18C3.46997 20.2091 5.26083 22 7.46997 22Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.47 18V4"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M14.11 2.11L18.53 3.58C19.6 3.94 20.48 5.15 20.48 6.28V7.45C20.48 8.98 19.3 9.83 17.85 9.35L13.43 7.88C12.36 7.52 11.48 6.31 11.48 5.18V4C11.47 2.48 12.66 1.62 14.11 2.11Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

Music2Icon.displayName = "Music2Icon";
