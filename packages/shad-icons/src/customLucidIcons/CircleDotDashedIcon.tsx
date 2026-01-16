import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CircleDotDashedIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.1 2.17999C11.3549 1.93537 12.6452 1.93537 13.9 2.17999M17.6 3.70999C18.6623 4.42824 19.5757 5.34506 20.2901 6.40999M21.82 10.1C22.0647 11.3548 22.0647 12.6451 21.82 13.9M20.2901 17.6C19.5718 18.6623 18.655 19.5757 17.59 20.29M13.9 21.82C12.6452 22.0644 11.3549 22.0644 10.1 21.82M6.40005 20.29C5.33778 19.5717 4.42436 18.6549 3.71005 17.59M2.18005 13.9C1.93543 12.6451 1.93543 11.3548 2.18005 10.1M3.71005 6.39999C4.4283 5.33772 5.34512 4.4243 6.41005 3.70999M13 12C13 12.5523 12.5523 13 12 13C11.4478 13 11 12.5523 11 12C11 11.4477 11.4478 11 12 11C12.5523 11 13 11.4477 13 12Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CircleDotDashedIcon.displayName = "CircleDotDashedIcon";
