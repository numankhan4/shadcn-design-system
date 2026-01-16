import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const RadiationIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12.0001 12H12.0101M7.50011 4.20001C7.20011 3.70001 6.60011 3.50001 6.20011 3.80001C3.90011 5.50001 2.30011 8.10001 2.00011 11C1.90011 11.5 2.40011 12 3.00011 12H8.00011C8.00011 10.5 8.80011 9.20001 10.0001 8.60001C8.90011 6.70001 8.00011 5.10001 7.50011 4.20001ZM21.0001 12C21.6001 12 22.0001 11.6 22.0001 11C21.7001 8.10001 20.2001 5.50001 17.9001 3.90001C17.5001 3.60001 16.8001 3.70001 16.6001 4.20001C16.0001 5.10001 15.1001 6.70001 14.0001 8.50001C15.2001 9.20001 16.0001 10.5 16.0001 12H21.0001ZM7.50011 19.8C7.20011 20.3 7.40011 20.9 7.90011 21.1C10.5001 22.3 13.5001 22.3 16.1001 21.1C16.6001 20.9 16.8001 20.3 16.5001 19.8C16.0001 18.9 15.1001 17.3 14.0001 15.5C12.8001 16.2 11.2001 16.2 10.0001 15.5C8.90011 17.3 8.00011 18.9 7.50011 19.8Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

RadiationIcon.displayName = "RadiationIcon";
