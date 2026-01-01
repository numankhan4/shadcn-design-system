import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ThumbsUpIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M16.435 5.65002L13.335 3.25002C12.935 2.85002 12.035 2.65002 11.435 2.65002H7.63502C6.43502 2.65002 5.13502 3.55002 4.83502 4.75002L2.43502 12.05C1.93502 13.45 2.83502 14.65 4.33502 14.65H8.33502C8.93502 14.65 9.43502 15.15 9.33502 15.85L8.83502 19.05C8.63502 19.95 9.23502 20.95 10.135 21.25C10.935 21.55 11.935 21.15 12.335 20.55L16.435 14.45"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.535 5.65V15.45C21.535 16.85 20.935 17.35 19.535 17.35H18.535C17.135 17.35 16.535 16.85 16.535 15.45V5.65C16.535 4.25 17.135 3.75 18.535 3.75H19.535C20.935 3.75 21.535 4.25 21.535 5.65Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ThumbsUpIcon.displayName = "ThumbsUpIcon";
