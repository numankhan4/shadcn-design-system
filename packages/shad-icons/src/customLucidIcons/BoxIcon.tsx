import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BoxIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M3.17004 7.44104L12 12.551L20.77 7.47104"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 21.6111V12.5411"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M9.93001 2.48114L4.59001 5.44114C3.38001 6.11114 2.39001 7.79114 2.39001 9.17114V14.8211C2.39001 16.2011 3.38001 17.8811 4.59001 18.5511L9.93001 21.5211C11.07 22.1511 12.94 22.1511 14.08 21.5211L19.42 18.5511C20.63 17.8811 21.62 16.2011 21.62 14.8211V9.17114C21.62 7.79114 20.63 6.11114 19.42 5.44114L14.08 2.47114C12.93 1.84114 11.07 1.84114 9.93001 2.48114Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BoxIcon.displayName = "BoxIcon";
