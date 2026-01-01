import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MapPinnedIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M21.9998 9V15C21.9998 17.5 21.4998 19.25 20.3798 20.38L13.9998 14L21.7298 6.27C21.9098 7.06 21.9998 7.96 21.9998 9Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.7298 6.27L6.26974 21.73C3.25974 21.04 1.99976 18.96 1.99976 15V9C1.99976 4 3.99976 2 8.99976 2H14.9998C18.9598 2 21.0398 3.26 21.7298 6.27Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M20.3798 20.38C19.2498 21.5 17.4998 22 14.9998 22H8.99979C7.95979 22 7.05978 21.91 6.26978 21.73L13.9998 14L20.3798 20.38Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6.23977 7.98C6.91977 5.05 11.3198 5.05 11.9998 7.98C12.3898 9.7 11.3098 11.16 10.3598 12.06C9.66977 12.72 8.57979 12.72 7.87979 12.06C6.92979 11.16 5.83977 9.7 6.23977 7.98Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M9.09436 8.70001H9.10334"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MapPinnedIcon.displayName = "MapPinnedIcon";
