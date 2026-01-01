import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MedalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M11.9976 15C15.7255 15 18.7476 12.0899 18.7476 8.5C18.7476 4.91015 15.7255 2 11.9976 2C8.26964 2 5.24756 4.91015 5.24756 8.5C5.24756 12.0899 8.26964 15 11.9976 15Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M7.51755 13.52L7.50757 20.9C7.50757 21.8 8.13757 22.24 8.91757 21.87L11.5976 20.6C11.8176 20.49 12.1876 20.49 12.4076 20.6L15.0976 21.87C15.8676 22.23 16.5076 21.8 16.5076 20.9V13.34"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MedalIcon.displayName = "MedalIcon";
