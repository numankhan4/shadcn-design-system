import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const LampCeilingIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M20.78 12.6478V17.5878H3.21997V12.6478C3.21997 7.8278 7.11997 3.9278 11.94 3.9278H12.06C16.88 3.9278 20.78 7.8278 20.78 12.6478Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 0.997803V3.9278"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.65 17.5878C15.52 19.4978 13.93 20.9978 12 20.9978C10.07 20.9978 8.47998 19.4978 8.34998 17.5878H15.65Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

LampCeilingIcon.displayName = "LampCeilingIcon";
