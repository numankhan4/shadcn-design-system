import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ArchiveIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M19.5049 10.2231V19.0031C19.5049 21.0031 19.0049 22.0031 16.5049 22.0031H7.50488C5.00488 22.0031 4.50488 21.0031 4.50488 19.0031V10.2231"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.00488 2.00317H19.0049C21.0049 2.00317 22.0049 3.00317 22.0049 5.00317V7.00317C22.0049 9.00317 21.0049 10.0032 19.0049 10.0032H5.00488C3.00488 10.0032 2.00488 9.00317 2.00488 7.00317V5.00317C2.00488 3.00317 3.00488 2.00317 5.00488 2.00317Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.1849 14.0032H13.8249"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ArchiveIcon.displayName = "ArchiveIcon";
