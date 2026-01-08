import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SigmaIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M18.6444 22H5.78729C5.65697 22 5.52916 21.9643 5.41767 21.8968C5.30619 21.8293 5.21529 21.7326 5.15482 21.6172C5.09434 21.5018 5.0666 21.372 5.07459 21.2419C5.08258 21.1119 5.126 20.9864 5.20014 20.8793L11.0189 12.4743C11.2165 12.189 11.2165 11.811 11.0189 11.5257L5.20014 3.12071C5.126 3.01355 5.08258 2.88815 5.07459 2.75808C5.0666 2.62801 5.09434 2.49824 5.15482 2.38281C5.21529 2.26738 5.30619 2.17069 5.41767 2.10321C5.52916 2.03574 5.65697 2.00004 5.78729 2H18.6444"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SigmaIcon.displayName = "SigmaIcon";
