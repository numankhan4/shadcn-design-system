import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const LockOpenIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M17 21.9975H7C3 21.9975 2 20.9975 2 16.9975V14.9975C2 10.9975 3 9.99748 7 9.99748H17C21 9.99748 22 10.9975 22 14.9975V16.9975C22 20.9975 21 21.9975 17 21.9975Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6 9.99748V7.99748C6 4.68748 7 1.99748 12 1.99748C15.4038 1.99748 17.0911 3.14173 17.7113 4.99748C17.8161 5.31118 17.8904 5.64521 17.9374 5.99748"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

LockOpenIcon.displayName = "LockOpenIcon";
