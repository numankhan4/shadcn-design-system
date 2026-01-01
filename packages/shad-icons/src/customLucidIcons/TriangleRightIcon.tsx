import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const TriangleRightIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M22 18C22 18.5305 21.7893 19.0392 21.4142 19.4142C21.0391 19.7893 20.5304 20 20 20H2.99999C1.89999 20 1.69999 19.4 2.59999 18.7L20.4 4.30002C21.3 3.60002 22 3.90002 22 5.00002V18Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

TriangleRightIcon.displayName = "TriangleRightIcon";
