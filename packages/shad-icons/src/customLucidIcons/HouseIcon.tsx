import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const HouseIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9.02 2.34025L3.63 6.54025C2.73 7.24025 2 8.73025 2 9.86025V17.2702C2 19.5902 3.89 21.4902 6.21 21.4902H17.79C20.11 21.4902 22 19.5902 22 17.2802V10.0002C22 8.79025 21.19 7.24025 20.2 6.55025L14.02 2.22025C12.62 1.24025 10.37 1.29025 9.02 2.34025Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 17.4902V14.4902"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

HouseIcon.displayName = "HouseIcon";
