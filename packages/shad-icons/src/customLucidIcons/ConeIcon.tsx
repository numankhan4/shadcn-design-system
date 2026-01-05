import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ConeIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M20.9 18.55L12.9 2.56997C12.8181 2.4009 12.6903 2.25831 12.5311 2.15854C12.3719 2.05877 12.1879 2.00586 12 2.00586C11.8121 2.00586 11.6281 2.05877 11.4689 2.15854C11.3097 2.25831 11.1819 2.4009 11.1 2.56997L3.1 18.55M21 19C21 20.6568 16.9706 22 12 22C7.02944 22 3 20.6568 3 19C3 17.3431 7.02944 16 12 16C16.9706 16 21 17.3431 21 19Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ConeIcon.displayName = "ConeIcon";
