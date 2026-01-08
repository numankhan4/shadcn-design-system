import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const WarehouseIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6 18H18M6 14H18M22 8.35002V20C22 20.5305 21.7893 21.0392 21.4142 21.4142C21.0391 21.7893 20.5304 22 20 22H4C3.46957 22 2.96086 21.7893 2.58579 21.4142C2.21071 21.0392 2 20.5305 2 20V8.35002C2.00161 7.95117 2.12244 7.5619 2.34696 7.23225C2.57149 6.90259 2.88945 6.64759 3.26 6.50002L11.26 3.30002C11.7352 3.11077 12.2648 3.11077 12.74 3.30002L20.74 6.50002C21.1106 6.64759 21.4285 6.90259 21.653 7.23225C21.8776 7.5619 21.9984 7.95117 22 8.35002ZM6 10H18V22H6V10Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

WarehouseIcon.displayName = "WarehouseIcon";
