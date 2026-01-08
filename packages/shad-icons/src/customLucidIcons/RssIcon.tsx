import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const RssIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6 20.3792C7.10457 20.3792 8 19.4837 8 18.3792C8 17.2746 7.10457 16.3792 6 16.3792C4.89543 16.3792 4 17.2746 4 18.3792C4 19.4837 4.89543 20.3792 6 20.3792Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6 10.3792C8.39 10.3792 10.68 11.3292 12.36 13.0192C14.05 14.6992 15 16.9892 15 19.3792"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5 4.37915C9.24 4.37915 13.31 6.06915 16.31 9.06915C19.31 12.0691 21 16.1392 21 20.3792"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

RssIcon.displayName = "RssIcon";
