import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const GitlabIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M22 13.29L18.67 3.29C18.6408 3.21823 18.5923 3.15594 18.53 3.11C18.4708 3.04995 18.3935 3.01126 18.3099 3C18.2278 2.99853 18.1473 3.02303 18.08 3.07C18.0176 3.11594 17.9691 3.17823 17.94 3.25L15.68 9.92H8.31995L6.09995 3.26C6.08207 3.19263 6.0477 3.13077 5.99995 3.08C5.92612 3.02216 5.83352 2.99367 5.73995 3C5.65782 2.99853 5.57733 3.02303 5.50995 3.07C5.44758 3.11594 5.39912 3.17823 5.36995 3.25L1.99995 13.29C1.95116 13.4391 1.95102 13.5999 1.99955 13.749C2.04809 13.8982 2.14277 14.0281 2.26995 14.12L12 21L21.69 14.12C21.8281 14.0373 21.934 13.9101 21.9903 13.7593C22.0466 13.6085 22.05 13.443 22 13.29Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

GitlabIcon.displayName = "GitlabIcon";
