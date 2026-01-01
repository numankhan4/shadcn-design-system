import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PilcrowLeftIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14 3V14M14 9H11C10.2044 9 9.44129 8.68393 8.87868 8.12132C8.31607 7.55871 8 6.79565 8 6C8 5.20435 8.31607 4.44129 8.87868 3.87868C9.44129 3.31607 10.2044 3 11 3H20M18 3V14M22 18H2M2 18L6 14M2 18L6 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PilcrowLeftIcon.displayName = "PilcrowLeftIcon";
