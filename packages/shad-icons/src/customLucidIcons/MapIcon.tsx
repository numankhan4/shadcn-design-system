import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MapIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2.29004 7.78049V17.5105C2.29004 19.4105 3.64004 20.1905 5.28004 19.2505L7.63004 17.9105C8.14004 17.6205 8.99004 17.5905 9.52004 17.8605L14.77 20.4905C15.3 20.7505 16.15 20.7305 16.66 20.4405L20.99 17.9605C21.54 17.6405 22 16.8605 22 16.2205V6.49049C22 4.59049 20.65 3.81049 19.01 4.75049L16.66 6.09049C16.15 6.38049 15.3 6.41049 14.77 6.14049L9.52004 3.52049C8.99004 3.26049 8.14004 3.28049 7.63004 3.57049L3.30004 6.05049C2.74004 6.37049 2.29004 7.15049 2.29004 7.78049Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8.56006 4.00049V17.0005"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.73 6.62048V20.0005"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MapIcon.displayName = "MapIcon";
