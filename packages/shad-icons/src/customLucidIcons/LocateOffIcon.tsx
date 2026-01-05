import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const LocateOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2 12H5M5 12C5 10.1 5.83 8.39 7.11 7.11M5 12C5 15.87 8.13 19 12 19M19 12H22M19 12C19 12.67 18.9 13.33 18.71 13.96M19 12C19 8.13 15.87 5 12 5M12 2V5M12 5C11.33 5 10.67 5.1 10.04 5.29M12 19V22M12 19C13.9 19 15.61 18.17 16.89 16.89M2 2L22 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

LocateOffIcon.displayName = "LocateOffIcon";
