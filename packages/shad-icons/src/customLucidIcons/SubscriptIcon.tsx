import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SubscriptIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4 5L12 13M12 5L4 13M20 19H16C16 17.5 16.44 17 17.5 16.5C18.56 16 20 15.33 20 14C20 13.53 19.83 13.07 19.52 12.71C19.1999 12.3475 18.7649 12.106 18.2879 12.0259C17.811 11.9458 17.321 12.032 16.9 12.27C16.48 12.51 16.16 12.89 16 13.34"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SubscriptIcon.displayName = "SubscriptIcon";
