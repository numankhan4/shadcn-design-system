import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const DrumIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2 2L10 10M22 2L14 10M22 9C22 11.7614 17.5228 14 12 14M22 9C22 6.23858 17.5228 4 12 4C6.47715 4 2 6.23858 2 9M22 9V17C22 18.3261 20.9464 19.5979 19.0711 20.5355C17.1957 21.4732 14.6522 22 12 22M12 14C6.47715 14 2 11.7614 2 9M12 14V22M2 9V17C2 18.3261 3.05357 19.5979 4.92893 20.5355C6.8043 21.4732 9.34784 22 12 22M7 13.4V21.3M17 13.4V21.3"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

DrumIcon.displayName = "DrumIcon";
