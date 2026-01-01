import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const OrbitIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.3999 21.9C12.3227 22.2159 14.2959 21.9632 16.077 21.173C17.8581 20.3827 19.3695 19.0893 20.4255 17.4517C21.4815 15.8141 22.036 13.9037 22.021 11.9552C22.006 10.0067 21.4221 8.1051 20.3409 6.48399M13.4999 2.09999C11.585 1.80757 9.62643 2.0776 7.8621 2.87729C6.09778 3.67697 4.60368 4.97187 3.56138 6.60465C2.51908 8.23742 1.97344 10.1378 1.99076 12.0748C2.00808 14.0118 2.58761 15.9021 3.65894 17.516M14.9999 12C14.9999 13.6568 13.6568 15 11.9999 15C10.3431 15 8.99994 13.6568 8.99994 12C8.99994 10.3431 10.3431 8.99999 11.9999 8.99999C13.6568 8.99999 14.9999 10.3431 14.9999 12ZM20.9999 4.99999C20.9999 6.10456 20.1045 6.99999 18.9999 6.99999C17.8954 6.99999 16.9999 6.10456 16.9999 4.99999C16.9999 3.89542 17.8954 2.99999 18.9999 2.99999C20.1045 2.99999 20.9999 3.89542 20.9999 4.99999ZM6.99994 19C6.99994 20.1046 6.10451 21 4.99994 21C3.89537 21 2.99994 20.1046 2.99994 19C2.99994 17.8954 3.89537 17 4.99994 17C6.10451 17 6.99994 17.8954 6.99994 19Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

OrbitIcon.displayName = "OrbitIcon";
