import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const AlignStartHorizontalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M19.26 5.09998V16.9C19.26 18.4 18.62 19 17.03 19H15.99C14.4 19 13.76 18.4 13.76 16.9V5.09998"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.26001 5.09998V11.9C5.26001 13.4 5.90001 14 7.49001 14H8.53001C10.12 14 10.76 13.4 10.76 11.9V5.09998"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M2 5H22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

AlignStartHorizontalIcon.displayName = "AlignStartHorizontalIcon";
