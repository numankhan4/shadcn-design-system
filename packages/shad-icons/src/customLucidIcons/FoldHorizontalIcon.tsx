import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FoldHorizontalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2 12H8M8 12L5 15M8 12L5 9M22 12H16M16 12L19 9M16 12L19 15M12 2V4M12 8V10M12 14V16M12 20V22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FoldHorizontalIcon.displayName = "FoldHorizontalIcon";
