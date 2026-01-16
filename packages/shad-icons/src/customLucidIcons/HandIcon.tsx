import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const HandIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6.84727 11.4444V14.2222M6.84727 11.4444V4.77778C6.84727 3.8573 7.60838 3.11111 8.54727 3.11111C9.48615 3.11111 10.2473 3.8573 10.2473 4.77778M6.84727 11.4444C6.84727 10.524 6.08615 9.77778 5.14727 9.77778C4.20838 9.77778 3.44727 10.524 3.44727 11.4444V13.6667C3.44727 18.269 7.25285 22 11.9473 22C16.6417 22 20.4473 18.269 20.4473 13.6667V8.11111C20.4473 7.19064 19.6862 6.44444 18.7473 6.44444C17.8084 6.44444 17.0473 7.19064 17.0473 8.11111M10.2473 4.77778V10.8889M10.2473 4.77778V3.66667C10.2473 2.74619 11.0084 2 11.9473 2C12.8861 2 13.6473 2.74619 13.6473 3.66667V4.77778M13.6473 4.77778V10.8889M13.6473 4.77778C13.6473 3.8573 14.4084 3.11111 15.3473 3.11111C16.2861 3.11111 17.0473 3.8573 17.0473 4.77778V8.11111M17.0473 8.11111V10.8889"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

HandIcon.displayName = "HandIcon";
