import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SunDimIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12.0049 18.5C15.5947 18.5 18.5049 15.5899 18.5049 12C18.5049 8.41015 15.5947 5.5 12.0049 5.5C8.41503 5.5 5.50488 8.41015 5.50488 12C5.50488 15.5899 8.41503 18.5 12.0049 18.5Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M19.1449 19.14L19.0149 19.01M19.0149 4.99L19.1449 4.86L19.0149 4.99ZM4.86488 19.14L4.99488 19.01L4.86488 19.14ZM12.0049 2.08V2V2.08ZM12.0049 22V21.92V22ZM2.08488 12H2.00488H2.08488ZM22.0049 12H21.9249H22.0049ZM4.99488 4.99L4.86488 4.86L4.99488 4.99Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SunDimIcon.displayName = "SunDimIcon";
