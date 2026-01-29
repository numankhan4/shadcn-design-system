import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const View360Icon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M15.192 13.709L19.006 15.569L17.146 19.383M18.998 15.572C17.194 16.457 14.724 17.002 11.998 17.002C6.47505 17.002 1.99805 14.763 1.99805 12.002C1.99805 9.24095 6.47505 7.00195 11.998 7.00195C16.836 7.00195 20.871 8.71995 21.798 11.002"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

View360Icon.displayName = "View360Icon";
