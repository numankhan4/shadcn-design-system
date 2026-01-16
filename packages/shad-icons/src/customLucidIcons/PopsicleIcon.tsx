import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PopsicleIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M22 22L16.5 16.5M18.6 14.4C19.4 13.6 19.4 12.4 18.6 11.6L10.5 3.5C9.55851 2.55848 8.28153 2.02954 6.95002 2.02954C5.61852 2.02954 4.34154 2.55848 3.40002 3.5C2.45851 4.44152 1.92957 5.71849 1.92957 7.05C1.92957 8.38151 2.45851 9.65848 3.40002 10.6L11.5 18.7C12.4 19.4 13.6 19.4 14.4 18.6L18.6 14.4Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PopsicleIcon.displayName = "PopsicleIcon";
