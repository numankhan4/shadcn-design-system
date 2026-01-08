import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PlayIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M5 12V8.44002C5 4.02002 8.13 2.21002 11.96 4.42002L15.05 6.20002L18.14 7.98002C21.97 10.19 21.97 13.81 18.14 16.02L15.05 17.8L11.96 19.58C8.13 21.79 5 19.98 5 15.56V12Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PlayIcon.displayName = "PlayIcon";
