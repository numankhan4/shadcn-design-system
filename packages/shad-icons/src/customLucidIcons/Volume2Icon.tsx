import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const Volume2Icon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M1.99902 10V14C1.99902 16 2.99902 17 4.99902 17H6.42902C6.79902 17 7.16902 17.11 7.48902 17.3L10.409 19.13C12.929 20.71 14.999 19.56 14.999 16.59V7.41003C14.999 4.43003 12.929 3.29003 10.409 4.87003L7.48902 6.70003C7.16902 6.89003 6.79902 7.00003 6.42902 7.00003H4.99902C2.99902 7.00003 1.99902 8.00003 1.99902 10Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M17.999 8C19.779 10.37 19.779 13.63 17.999 16"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M19.829 5.5C22.719 9.35 22.719 14.65 19.829 18.5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

Volume2Icon.displayName = "Volume2Icon";
