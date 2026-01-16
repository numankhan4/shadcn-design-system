import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const UnfoldVerticalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 22V16M12 22L15 19M12 22L9 19M12 8V2M12 2L15 5M12 2L9 5M4 12H2M10 12H8M16 12H14M22 12H20"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

UnfoldVerticalIcon.displayName = "UnfoldVerticalIcon";
