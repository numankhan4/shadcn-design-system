import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const RadicalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M3 12H6.28C6.48979 12.0002 6.69422 12.0663 6.86436 12.189C7.03449 12.3118 7.16171 12.485 7.228 12.684L9.526 20.618C9.56074 20.7208 9.62798 20.8095 9.71755 20.8707C9.80712 20.9319 9.91418 20.9623 10.0226 20.9574C10.1309 20.9524 10.2348 20.9123 10.3184 20.8432C10.402 20.774 10.4608 20.6795 10.486 20.574L13.82 4.771C13.8716 4.55183 13.9956 4.35647 14.172 4.21654C14.3484 4.07662 14.5668 4.00032 14.792 4H21"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

RadicalIcon.displayName = "RadicalIcon";
