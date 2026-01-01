import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const AlignVerticalJustifyEndIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2 22H22M7 12H17C18.1046 12 19 12.8954 19 14V16C19 17.1046 18.1046 18 17 18H7C5.89543 18 5 17.1046 5 16V14C5 12.8954 5.89543 12 7 12ZM9 2H15C16.1046 2 17 2.89543 17 4V6C17 7.10457 16.1046 8 15 8H9C7.89543 8 7 7.10457 7 6V4C7 2.89543 7.89543 2 9 2Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

AlignVerticalJustifyEndIcon.displayName = "AlignVerticalJustifyEndIcon";
