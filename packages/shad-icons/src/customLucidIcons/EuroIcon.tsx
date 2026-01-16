import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const EuroIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4 9.99997H16M4 14H13M19 5.99997C17.5771 4.70762 15.7222 3.99421 13.8 3.99997C12.7625 4.01302 11.7378 4.23031 10.7843 4.63943C9.83083 5.04854 8.96727 5.64147 8.24296 6.38436C7.51864 7.12724 6.94776 8.00553 6.56291 8.96907C6.17806 9.9326 5.98678 10.9625 6 12C6 16.4 9.5 20 13.8 20C15.8 20 17.6 19.2 19 18"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

EuroIcon.displayName = "EuroIcon";
