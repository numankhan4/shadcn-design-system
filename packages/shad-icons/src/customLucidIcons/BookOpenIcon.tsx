import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BookOpenIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M22 16.7425V4.67251C22 3.47251 21.02 2.58251 19.83 2.68251H19.77C17.67 2.86251 14.48 3.93251 12.7 5.05251L12.53 5.16251C12.24 5.34251 11.76 5.34251 11.47 5.16251L11.22 5.01251C9.44 3.90251 6.26 2.84251 4.16 2.67251C2.97 2.57251 2 3.47251 2 4.66251V16.7425C2 17.7025 2.78 18.6025 3.74 18.7225L4.03 18.7625C6.2 19.0525 9.55 20.1525 11.47 21.2025L11.51 21.2225C11.78 21.3725 12.21 21.3725 12.47 21.2225C14.39 20.1625 17.75 19.0525 19.93 18.7625L20.26 18.7225C21.22 18.6025 22 17.7025 22 16.7425Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 5.49255V20.4926"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BookOpenIcon.displayName = "BookOpenIcon";
