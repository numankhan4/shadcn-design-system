import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PaperclipIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12.0508 12.1512L9.58076 14.6212C8.21076 15.9912 8.21076 18.2012 9.58076 19.5712C10.9508 20.9412 13.1608 20.9412 14.5308 19.5712L18.4208 15.6812C21.1508 12.9512 21.1508 8.51123 18.4208 5.78123C15.6908 3.05123 11.2508 3.05123 8.52076 5.78123L4.28076 10.0212C1.94076 12.3612 1.94076 16.1612 4.28076 18.5112"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PaperclipIcon.displayName = "PaperclipIcon";
