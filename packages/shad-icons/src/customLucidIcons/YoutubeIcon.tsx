import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const YoutubeIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M17 20.0001H7C4 20.0001 2 18.0001 2 15.0001V9.00012C2 6.00012 4 4.00012 7 4.00012H17C20 4.00012 22 6.00012 22 9.00012V15.0001C22 18.0001 20 20.0001 17 20.0001Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.4 9.50018L13.9 11.0002C14.8 11.6002 14.8 12.5002 13.9 13.1002L11.4 14.6002C10.4 15.2002 9.59998 14.7002 9.59998 13.6002V10.6002C9.59998 9.30018 10.4 8.90018 11.4 9.50018Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

YoutubeIcon.displayName = "YoutubeIcon";
