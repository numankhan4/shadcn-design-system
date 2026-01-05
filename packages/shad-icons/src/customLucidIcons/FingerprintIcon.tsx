import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FingerprintIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M11.9629 22C17.4857 22 21.9629 17.5228 21.9629 12C21.9629 6.47715 17.4857 2 11.9629 2C6.44004 2 1.96289 6.47715 1.96289 12C1.96289 17.5228 6.44004 22 11.9629 22Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.9629 14.88C11.0529 14.88 10.3129 14.14 10.3129 13.23V10.76C10.3129 9.85001 11.0529 9.10999 11.9629 9.10999C12.8729 9.10999 13.6129 9.85001 13.6129 10.76V13.23C13.6129 14.14 12.8729 14.88 11.9629 14.88Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M16.9429 13.47C16.7429 16.05 14.5829 18.07 11.9629 18.07C9.20289 18.07 6.96289 15.83 6.96289 13.07V10.93C6.96289 8.16999 9.20289 5.92999 11.9629 5.92999C14.5529 5.92999 16.6829 7.89998 16.9329 10.42"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FingerprintIcon.displayName = "FingerprintIcon";
