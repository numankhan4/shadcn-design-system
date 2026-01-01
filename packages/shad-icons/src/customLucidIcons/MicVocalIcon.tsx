import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MicVocalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12.9062 19.0183C16.2162 19.0183 18.9062 16.3283 18.9062 13.0183V8.01831C18.9062 4.70831 16.2162 2.01831 12.9062 2.01831C9.59625 2.01831 6.90625 4.70831 6.90625 8.01831V13.0183C6.90625 16.3283 9.59625 19.0183 12.9062 19.0183Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.90625 11.0183V13.0183C3.90625 17.9883 7.93625 22.0183 12.9062 22.0183C17.8762 22.0183 21.9062 17.9883 21.9062 13.0183V11.0183"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.0162 7.4983C11.7962 6.8483 13.7362 6.8483 15.5162 7.4983"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.9363 10.4983C12.1363 10.1683 13.4063 10.1683 14.6063 10.4983"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MicVocalIcon.displayName = "MicVocalIcon";
