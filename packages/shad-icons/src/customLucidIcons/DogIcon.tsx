import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const DogIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M16 14V14.5M4.41998 11.247C4.14011 12.3277 3.99898 13.4397 3.99998 14.556C3.99998 18.728 7.58198 21 12 21C16.418 21 20 18.728 20 14.556C19.995 13.4351 19.829 12.3207 19.507 11.247M7.99998 14V14.5M8.49998 8.50003C8.11598 9.55003 7.41698 10.528 6.15598 11C4.22498 11.722 2.57998 10.703 2.49998 10C2.38698 9.00603 3.67698 3.47003 6.49998 3.00003C8.42298 2.67903 10.151 3.84503 10.151 5.23503C11.4158 4.91381 12.7425 4.92829 14 5.27703C14 3.88703 15.844 2.67903 17.767 3.00003C20.59 3.47003 21.88 9.00603 21.767 10C21.687 10.703 20.042 11.722 18.111 11C16.85 10.528 16.256 9.55003 15.872 8.50003M11.25 16.25H12.75L12 17L11.25 16.25Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

DogIcon.displayName = "DogIcon";
