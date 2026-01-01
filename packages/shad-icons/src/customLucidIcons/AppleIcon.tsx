import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const AppleIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 7C13 6.44 14.78 5 17 5C18.2955 4.9758 19.548 5.46467 20.4846 6.36005C21.4212 7.25543 21.9659 8.48472 22 9.78C22 14 19 22 16 22C14.75 22 13.5 20.94 12 20.94C10.5 20.94 9.25 22 8 22C5 22 2 14 2 9.78C2.03147 8.48385 2.57536 7.25302 3.51253 6.35708C4.4497 5.46115 5.70375 4.97316 7 5C9.22 5 11 6.44 12 7ZM12 7C12 4 11 2.5 10 2"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

AppleIcon.displayName = "AppleIcon";
