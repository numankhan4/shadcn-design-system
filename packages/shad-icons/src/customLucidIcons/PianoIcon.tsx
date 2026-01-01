import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PianoIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2.00002 14H22M6.00002 14V18M10 14V18M14 14V18M18 14V18M18.5 7.99999C17.1 7.99999 15.9 7.19999 15.3 5.99999C14.732 4.42463 13.6081 3.111 12.1396 2.30602C10.6712 1.50103 8.95925 1.26014 7.32565 1.62862C5.69206 1.9971 4.24931 2.94957 3.2686 4.307C2.28789 5.66443 1.83677 7.33333 2.00002 8.99999V20C2.00002 20.5304 2.21074 21.0391 2.58581 21.4142C2.96088 21.7893 3.46959 22 4.00002 22H20C20.5305 22 21.0392 21.7893 21.4142 21.4142C21.7893 21.0391 22 20.5304 22 20V11.5C22 9.59999 20.4 7.99999 18.5 7.99999Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PianoIcon.displayName = "PianoIcon";
