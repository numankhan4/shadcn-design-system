import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PencilIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14.0798 5.15936L6.32538 13.3671C6.03259 13.6788 5.74924 14.2927 5.69257 14.7177L5.3431 17.7779C5.22031 18.883 6.0137 19.6386 7.10932 19.4497L10.1506 18.9302C10.5756 18.8547 11.1707 18.543 11.4635 18.2218L19.2178 10.0141C20.559 8.59735 21.1635 6.98225 19.0762 5.00824C16.9983 3.05312 15.4209 3.7426 14.0798 5.15936Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M13.738 6.20776C14.0964 8.50776 15.963 10.2661 18.2797 10.4994"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PencilIcon.displayName = "PencilIcon";
