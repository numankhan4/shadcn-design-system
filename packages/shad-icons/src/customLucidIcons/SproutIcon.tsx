import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SproutIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M7 20H17M10 20C15.5 17.5 10.8 13.6 13 10M13 10C12.9541 8.58615 13.3376 7.19156 14.1 6C15 5 16.3 4.1 19 4C18.9 6.3 18.3 7.6 17.3 8.6C16.3 9.4 14.9 9.9 13 10ZM9.5 9.4C10.6 10.2 11.3 11.6 11.8 13.1C9.8 13.5 8.3 13.5 7 12.8C5.8 12.2 4.7 10.9 4 8.6C6.8 8.1 8.4 8.6 9.5 9.4Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SproutIcon.displayName = "SproutIcon";
