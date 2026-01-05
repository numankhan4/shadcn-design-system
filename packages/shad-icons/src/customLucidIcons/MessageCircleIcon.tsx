import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MessageCircleIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M17.9739 17.3261L18.3639 20.4861C18.4639 21.3161 17.5739 21.8961 16.8639 21.4661L12.6739 18.9761C12.2139 18.9761 11.7639 18.9461 11.3239 18.8861C12.0639 18.0161 12.5039 16.9161 12.5039 15.7261C12.5039 12.8861 10.0439 10.5861 7.00388 10.5861C5.84388 10.5861 4.77388 10.9161 3.88388 11.4961C3.85388 11.2461 3.84387 10.9961 3.84387 10.7361C3.84387 6.18608 7.79387 2.49609 12.6739 2.49609C17.5539 2.49609 21.5039 6.18608 21.5039 10.7361C21.5039 13.4361 20.1139 15.8261 17.9739 17.3261Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.5039 15.7261C12.5039 16.9161 12.0639 18.0161 11.3239 18.8861C10.3339 20.0861 8.76391 20.8561 7.00391 20.8561L4.39391 22.4061C3.95391 22.6761 3.3939 22.3061 3.4539 21.7961L3.7039 19.8261C2.3639 18.8961 1.50391 17.4061 1.50391 15.7261C1.50391 13.9661 2.44391 12.4161 3.88391 11.4961C4.77391 10.9161 5.84391 10.5861 7.00391 10.5861C10.0439 10.5861 12.5039 12.8861 12.5039 15.7261Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MessageCircleIcon.displayName = "MessageCircleIcon";
