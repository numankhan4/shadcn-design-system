import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PenLineIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M11.8904 4.55005C12.3204 7.31005 14.5604 9.42005 17.3404 9.70005"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M13.2605 3.1L5.05046 11.79C4.74046 12.12 4.44046 12.77 4.38046 13.22L4.01046 16.46C3.88046 17.63 4.72046 18.43 5.88046 18.23L9.10046 17.68C9.55046 17.6 10.1805 17.27 10.4905 16.93L18.7005 8.24C20.1205 6.74 20.7605 5.03 18.5505 2.94C16.3505 0.870003 14.6805 1.6 13.2605 3.1Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.00049 21.5H21.0005"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PenLineIcon.displayName = "PenLineIcon";
