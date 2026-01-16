import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const AwardIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 14.9996C15.7279 14.9996 18.75 12.0895 18.75 8.49963C18.75 4.90978 15.7279 1.99963 12 1.99963C8.27208 1.99963 5.25 4.90978 5.25 8.49963C5.25 12.0895 8.27208 14.9996 12 14.9996Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M7.51999 13.5196L7.51001 20.8996C7.51001 21.7996 8.14001 22.2396 8.92001 21.8696L11.6 20.5996C11.82 20.4896 12.19 20.4896 12.41 20.5996L15.1 21.8696C15.87 22.2296 16.51 21.7996 16.51 20.8996V13.3396"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

AwardIcon.displayName = "AwardIcon";
