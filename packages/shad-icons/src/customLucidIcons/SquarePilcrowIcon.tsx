import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SquarePilcrowIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 12H9.5C8.83696 12 8.20107 11.7366 7.73223 11.2678C7.26339 10.7989 7 10.163 7 9.5C7 8.83696 7.26339 8.20107 7.73223 7.73223C8.20107 7.26339 8.83696 7 9.5 7H17M12 7V17M16 7V17M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SquarePilcrowIcon.displayName = "SquarePilcrowIcon";
