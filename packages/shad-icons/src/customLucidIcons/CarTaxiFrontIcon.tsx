import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CarTaxiFrontIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10 2H14M21 8L19 10M19 10L17.5 6.3C17.3585 5.92134 17.1057 5.59442 16.7747 5.36235C16.4437 5.13028 16.0502 5.00395 15.646 5H8.4C7.9925 4.99064 7.59188 5.10601 7.25177 5.33067C6.91166 5.55532 6.64832 5.87852 6.497 6.257L5 10M19 10H5M19 10C20.1046 10 21 10.8954 21 12V16C21 17.1046 20.1046 18 19 18M5 10L3 8M5 10C3.89543 10 3 10.8954 3 12V16C3 17.1046 3.89543 18 5 18M7 14H7.01M17 14H17.01M19 18H5M19 18V20M5 18V20"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CarTaxiFrontIcon.displayName = "CarTaxiFrontIcon";
