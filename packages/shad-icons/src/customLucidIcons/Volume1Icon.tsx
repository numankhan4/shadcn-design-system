import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const Volume1Icon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M0.831909 10V14C0.831909 16 1.83191 17 3.83191 17H5.26191C5.63191 17 6.00191 17.11 6.32191 17.3L9.24191 19.13C11.7619 20.71 13.8319 19.56 13.8319 16.59V7.41003C13.8319 4.43003 11.7619 3.29003 9.24191 4.87003L6.32191 6.70003C6.00191 6.89003 5.63191 7.00003 5.26191 7.00003H3.83191C1.83191 7.00003 0.831909 8.00003 0.831909 10Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M16.8319 8C18.6119 10.37 18.6119 13.63 16.8319 16"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

Volume1Icon.displayName = "Volume1Icon";
