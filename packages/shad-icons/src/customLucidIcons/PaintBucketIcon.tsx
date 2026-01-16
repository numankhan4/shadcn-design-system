import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PaintBucketIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6.92406 18L2.91406 13.99C1.57406 12.65 1.57406 11.32 2.91406 9.97998L9.59406 3.29999L16.9441 10.65C17.3141 11.02 17.3141 11.62 16.9441 11.99L10.9241 18.01C9.60406 19.33 8.26406 19.33 6.92406 18Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8.26404 1.95001L9.60404 3.28998"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M1.98401 11.92L17.104 11.26"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M2.91406 22H15.9141"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M18.7641 15C18.7641 15 16.9141 17.01 16.9141 18.24C16.9141 19.26 17.7441 20.09 18.7641 20.09C19.7841 20.09 20.6141 19.26 20.6141 18.24C20.6141 17.01 18.7641 15 18.7641 15Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PaintBucketIcon.displayName = "PaintBucketIcon";
