import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const AccessibilityIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M18 19L19 12L13 13M5.00002 8L8.00002 5L13.5 8L11.14 11.5M4.24002 14.5C3.95785 15.4231 3.9489 16.4081 4.21423 17.3361C4.47956 18.2641 5.00784 19.0955 5.73529 19.73C6.46274 20.3644 7.35827 20.7746 8.31378 20.9113C9.26928 21.0479 10.2439 20.9051 11.12 20.5M13.76 17.5C14.0422 16.5769 14.0511 15.5919 13.7858 14.6639C13.5205 13.7359 12.9922 12.9045 12.2647 12.27C11.5373 11.6356 10.6418 11.2254 9.68626 11.0887C8.73075 10.9521 7.75612 11.0949 6.88002 11.5M17 4C17 4.55228 16.5523 5 16 5C15.4477 5 15 4.55228 15 4C15 3.44772 15.4477 3 16 3C16.5523 3 17 3.44772 17 4Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

AccessibilityIcon.displayName = "AccessibilityIcon";
