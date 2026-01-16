import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MousePointer2Icon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M7.15098 3.14871L19.6597 7.03072C22.6296 7.94996 22.672 12.136 19.7233 13.1189L16.2868 14.2644C15.3322 14.5826 14.5827 15.3322 14.2645 16.2868L13.119 19.7233C12.1361 22.6719 7.95709 22.6224 7.03078 19.6596L3.14876 7.15093C2.38508 4.6902 4.69025 2.38503 7.15098 3.14871Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MousePointer2Icon.displayName = "MousePointer2Icon";
