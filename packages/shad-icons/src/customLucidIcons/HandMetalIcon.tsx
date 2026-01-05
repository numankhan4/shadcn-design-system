import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const HandMetalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M18 12.5V10C18 9.46957 17.7893 8.96086 17.4142 8.58579C17.0391 8.21071 16.5304 8 16 8C15.4695 8 14.9608 8.21071 14.5858 8.58579C14.2107 8.96086 14 9.46957 14 10V11.4M14 11V9C14 8.46957 13.7893 7.96086 13.4142 7.58579C13.0391 7.21071 12.5304 7 12 7C11.4695 7 10.9608 7.21071 10.5858 7.58579C10.2107 7.96086 9.99998 8.46957 9.99998 9V11M9.99998 10.5V5C9.99998 4.46957 9.78927 3.96086 9.41419 3.58579C9.03912 3.21071 8.53041 3 7.99998 3C7.46955 3 6.96084 3.21071 6.58577 3.58579C6.21069 3.96086 5.99998 4.46957 5.99998 5V14M6.99998 15L5.23998 13.24C4.86014 12.8946 4.36202 12.7085 3.84875 12.7202C3.33548 12.7319 2.84638 12.9406 2.4827 13.303C2.11903 13.6653 1.90864 14.1537 1.89511 14.6669C1.88157 15.1802 2.06592 15.6789 2.40998 16.06L6.00998 19.66C7.49998 21.14 9.19998 22 12 22H14C16.1217 22 18.1565 21.1571 19.6568 19.6569C21.1571 18.1566 22 16.1217 22 14V7C22 6.46957 21.7893 5.96086 21.4142 5.58579C21.0391 5.21071 20.5304 5 20 5C19.4695 5 18.9608 5.21071 18.5858 5.58579C18.2107 5.96086 18 6.46957 18 7V12"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

HandMetalIcon.displayName = "HandMetalIcon";
