import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const VolumeIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2.5 10V14C2.5 16 3.5 17 5.5 17H6.93C7.3 17 7.67 17.11 7.99 17.3L10.91 19.13C13.43 20.71 15.5 19.56 15.5 16.59V7.41003C15.5 4.43003 13.43 3.29003 10.91 4.87003L7.99 6.70003C7.67 6.89003 7.3 7.00003 6.93 7.00003H5.5C3.5 7.00003 2.5 8.00003 2.5 10Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

VolumeIcon.displayName = "VolumeIcon";
