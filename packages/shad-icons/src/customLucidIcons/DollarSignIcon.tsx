import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const DollarSignIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6.44849 15.8831C6.44849 18.0331 8.09849 19.7664 10.1485 19.7664H14.3318C16.1152 19.7664 17.5652 18.2498 17.5652 16.3831C17.5652 14.3498 16.6818 13.6331 15.3652 13.1664L8.64849 10.8331C7.33182 10.3664 6.44849 9.64976 6.44849 7.61643C6.44849 5.74976 7.89849 4.23309 9.68182 4.23309H13.8652C15.9152 4.23309 17.5652 5.96643 17.5652 8.11643"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.9954 2V22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

DollarSignIcon.displayName = "DollarSignIcon";
