import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const UtensilsCrossedIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M16 2L13.7 4.3C13.1504 4.86079 12.8425 5.61474 12.8425 6.4C12.8425 7.18526 13.1504 7.93921 13.7 8.5L15.5 10.3C16.0608 10.8497 16.8148 11.1576 17.6 11.1576C18.3853 11.1576 19.1393 10.8497 19.7 10.3L22 8M15 15L3.30004 3.3C2.90092 3.69105 2.58385 4.15782 2.36739 4.67295C2.15092 5.18809 2.03943 5.74123 2.03943 6.3C2.03943 6.85877 2.15092 7.41191 2.36739 7.92705C2.58385 8.44218 2.90092 8.90895 3.30004 9.3L10.6 16.6C11.3 17.3 12.6 17.3 13.4 16.6L15 15ZM15 15L22 22M2.10004 21.8L8.50004 15.5M19 5L12 12"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

UtensilsCrossedIcon.displayName = "UtensilsCrossedIcon";
