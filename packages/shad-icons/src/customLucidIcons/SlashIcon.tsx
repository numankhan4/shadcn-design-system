import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SlashIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M15.2374 2.28845C15.6303 2.41943 15.8427 2.84417 15.7117 3.23713L9.71172 21.2371C9.58073 21.6301 9.15599 21.8425 8.76303 21.7115C8.37008 21.5805 8.15771 21.1557 8.28869 20.7628L14.2887 2.76279C14.4197 2.36983 14.8444 2.15746 15.2374 2.28845Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SlashIcon.displayName = "SlashIcon";
