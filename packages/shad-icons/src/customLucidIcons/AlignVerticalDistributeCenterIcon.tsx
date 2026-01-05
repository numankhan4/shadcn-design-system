import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const AlignVerticalDistributeCenterIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M22 17H19M22 7H17M5 17H2M7 7H2M7 14H17C18.1046 14 19 14.8954 19 16V18C19 19.1046 18.1046 20 17 20H7C5.89543 20 5 19.1046 5 18V16C5 14.8954 5.89543 14 7 14ZM9 4H15C16.1046 4 17 4.89543 17 6V8C17 9.10457 16.1046 10 15 10H9C7.89543 10 7 9.10457 7 8V6C7 4.89543 7.89543 4 9 4Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

AlignVerticalDistributeCenterIcon.displayName = "AlignVerticalDistributeCenterIcon";
