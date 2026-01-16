import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const DatabaseZapIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M20.9999 5C20.9999 6.65685 16.9705 8 11.9999 8C7.02938 8 2.99994 6.65685 2.99994 5M20.9999 5C20.9999 3.34315 16.9705 2 11.9999 2C7.02938 2 2.99994 3.34315 2.99994 5M20.9999 5V8M2.99994 5L2.99995 19C2.99438 19.4809 3.33574 19.9552 3.99528 20.383C4.65481 20.8107 5.61317 21.1793 6.78958 21.4577C7.96599 21.7361 9.32596 21.9162 10.7549 21.9827C12.1838 22.0493 13.6397 22.0003 14.9999 21.84M20.9999 12L17.9999 17H21.9999L18.9999 22M2.99994 12C3.00139 12.4675 3.33063 12.9285 3.9614 13.3461C4.59217 13.7636 5.507 14.1263 6.63291 14.4051C7.75882 14.6839 9.06463 14.8711 10.4462 14.9519C11.8277 15.0326 13.2467 15.0045 14.5899 14.87"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

DatabaseZapIcon.displayName = "DatabaseZapIcon";
