import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CarFrontIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M15.51 3.32971H8.49C6 3.32971 5.45 4.56971 5.13 6.08971L4 11.4997H20L18.87 6.08971C18.55 4.56971 18 3.32971 15.51 3.32971Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.99 20.3198C22.1 21.4898 21.16 22.4998 19.96 22.4998H18.08C17 22.4998 16.85 22.0398 16.66 21.4698L16.46 20.8698C16.18 20.0498 16 19.4998 14.56 19.4998H9.43998C7.99998 19.4998 7.78998 20.1198 7.53998 20.8698L7.33998 21.4698C7.14998 22.0398 6.99998 22.4998 5.91998 22.4998H4.03998C2.83998 22.4998 1.89998 21.4898 2.00998 20.3198L2.56998 14.2298C2.70998 12.7298 2.99998 11.4998 5.61998 11.4998H18.38C21 11.4998 21.29 12.7298 21.43 14.2298L21.99 20.3198Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M4 8.49976H3"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21 8.49976H20"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 3.49976V5.49976"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.5 5.49976H13.5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6 15.4998H9"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15 15.4998H18"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CarFrontIcon.displayName = "CarFrontIcon";
