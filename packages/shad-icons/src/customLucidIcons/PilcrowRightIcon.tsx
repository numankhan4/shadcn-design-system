import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PilcrowRightIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10 3V14M10 9H7C6.20435 9 5.44129 8.68393 4.87868 8.12132C4.31607 7.55871 4 6.79565 4 6C4 5.20435 4.31607 4.44129 4.87868 3.87868C5.44129 3.31607 6.20435 3 7 3H15M14 3V14M18 14L22 18M22 18H2M22 18L18 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PilcrowRightIcon.displayName = "PilcrowRightIcon";
