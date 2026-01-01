import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MapPinOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.42 12.9998C9.5 12.4598 8.88 11.4598 8.88 10.3098C8.88 8.58976 10.27 7.18976 12 7.18976C13.15 7.18976 14.15 7.80976 14.69 8.73976"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.98995 17.8098C4.14995 15.2998 2.80995 12.0898 3.62995 8.48976C5.27995 1.22976 14.57 0.0597563 18.68 4.97976"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M20.38 8.49976C21.53 13.5798 18.37 17.8798 15.6 20.5398C13.59 22.4798 10.41 22.4798 8.39001 20.5398"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M22 1.99976L2 21.9998"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MapPinOffIcon.displayName = "MapPinOffIcon";
