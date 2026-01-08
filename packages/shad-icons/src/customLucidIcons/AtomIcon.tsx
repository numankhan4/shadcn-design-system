import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const AtomIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M20.2 20.2C22.24 18.17 20.22 12.84 15.7 8.30001C11.16 3.78001 5.83001 1.76001 3.80001 3.80001C1.76001 5.83001 3.78001 11.16 8.30001 15.7C12.84 20.22 18.17 22.24 20.2 20.2Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.7 15.7C20.22 11.16 22.24 5.83001 20.2 3.80001C18.17 1.76001 12.84 3.78001 8.30001 8.30001C3.78001 12.84 1.76001 18.17 3.80001 20.2C5.83001 22.24 11.16 20.22 15.7 15.7Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

AtomIcon.displayName = "AtomIcon";
