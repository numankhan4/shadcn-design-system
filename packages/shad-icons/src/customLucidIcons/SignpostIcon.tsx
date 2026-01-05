import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SignpostIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 13V21M12 3V6M18 6C18.5304 6.00011 19.039 6.2109 19.414 6.586L21.707 8.793C21.8945 8.98053 21.9998 9.23484 21.9998 9.5C21.9998 9.76516 21.8945 10.0195 21.707 10.207L19.437 12.391C19.2147 12.6208 18.9404 12.794 18.6373 12.896C18.3342 12.9979 18.0111 13.0257 17.695 12.977L6.00003 13C5.46964 12.9999 4.96102 12.7891 4.58603 12.414L2.29303 10.207C2.10556 10.0195 2.00024 9.76516 2.00024 9.5C2.00024 9.23484 2.10556 8.98053 2.29303 8.793L4.58603 6.586C4.96102 6.2109 5.46964 6.00011 6.00003 6H18Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SignpostIcon.displayName = "SignpostIcon";
