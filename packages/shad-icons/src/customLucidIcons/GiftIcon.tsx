import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const GiftIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M19.97 9.99976H3.96997V17.9998C3.96997 20.9998 4.96997 21.9998 7.96997 21.9998H15.97C18.97 21.9998 19.97 20.9998 19.97 17.9998V9.99976Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.5 6.99976V7.99976C21.5 9.09976 20.97 9.99976 19.5 9.99976H4.5C2.97 9.99976 2.5 9.09976 2.5 7.99976V6.99976C2.5 5.89976 2.97 4.99976 4.5 4.99976H19.5C20.97 4.99976 21.5 5.89976 21.5 6.99976Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.64 4.99976H6.12003C5.78003 4.62976 5.79003 4.05976 6.15003 3.69976L7.57003 2.27976C7.94003 1.90976 8.55003 1.90976 8.92003 2.27976L11.64 4.99976Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M17.8701 4.99976H12.3501L15.0701 2.27976C15.4401 1.90976 16.0501 1.90976 16.4201 2.27976L17.8401 3.69976C18.2001 4.05976 18.2101 4.62976 17.8701 4.99976Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8.93994 9.99976V15.1398C8.93994 15.9398 9.81994 16.4098 10.4899 15.9798L11.4299 15.3598C11.7699 15.1398 12.1999 15.1398 12.5299 15.3598L13.4199 15.9598C14.0799 16.3998 14.9699 15.9298 14.9699 15.1298V9.99976H8.93994Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

GiftIcon.displayName = "GiftIcon";
