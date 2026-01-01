import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const UserRoundPenIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 12.499C14.7614 12.499 17 10.2604 17 7.49902C17 4.7376 14.7614 2.49902 12 2.49902C9.23858 2.49902 7 4.7376 7 7.49902C7 10.2604 9.23858 12.499 12 12.499Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M19.2101 16.239L15.67 19.7791C15.53 19.9191 15.4 20.179 15.37 20.369L15.18 21.719C15.11 22.209 15.45 22.549 15.94 22.479L17.29 22.289C17.48 22.259 17.75 22.129 17.88 21.989L21.42 18.4491C22.03 17.8391 22.32 17.129 21.42 16.229C20.53 15.339 19.8201 15.629 19.2101 16.239Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M18.7001 16.749C19.0001 17.829 19.84 18.669 20.92 18.969"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.40991 22.499C3.40991 18.629 7.25994 15.499 11.9999 15.499C13.0399 15.499 14.0399 15.649 14.9699 15.929"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

UserRoundPenIcon.displayName = "UserRoundPenIcon";
