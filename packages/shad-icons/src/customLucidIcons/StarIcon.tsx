import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const StarIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M13.73 3.02002L15.49 6.54002C15.73 7.03002 16.37 7.50002 16.91 7.59002L20.1 8.12002C22.14 8.46002 22.62 9.94002 21.15 11.4L18.67 13.88C18.25 14.3 18.02 15.11 18.15 15.69L18.86 18.76C19.42 21.19 18.13 22.13 15.98 20.86L12.99 19.09C12.45 18.77 11.56 18.77 11.01 19.09L8.02003 20.86C5.88003 22.13 4.58003 21.18 5.14003 18.76L5.85003 15.69C5.98003 15.11 5.75003 14.3 5.33003 13.88L2.85003 11.4C1.39003 9.94002 1.86003 8.46002 3.90003 8.12002L7.09003 7.59002C7.62003 7.50002 8.26003 7.03002 8.50003 6.54002L10.26 3.02002C11.22 1.11002 12.78 1.11002 13.73 3.02002Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

StarIcon.displayName = "StarIcon";
