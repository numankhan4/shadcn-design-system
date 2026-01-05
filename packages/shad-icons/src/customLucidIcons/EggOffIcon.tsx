import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const EggOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6.399 6.399C5.362 8.157 4.65 10.189 4.5 12C4.13 16.43 5.77 21.95 12 22C15.256 21.974 17.259 20.453 18.375 18.375M19.532 13.875C19.563 13.25 19.5524 12.6236 19.5 12C19.14 7.66 15.55 2.04 12 2C10.96 2.012 9.918 2.502 8.954 3.297M2 2L22 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

EggOffIcon.displayName = "EggOffIcon";
