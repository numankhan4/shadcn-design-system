import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MailSearchIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 21.5H7C4 21.5 2 20 2 16.5V9.5C2 6 4 4.5 7 4.5H17C20 4.5 22 6 22 9.5V12.5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M17 10L13.87 12.5C12.84 13.32 11.15 13.32 10.12 12.5L7 10"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M18.2 22.4C19.9673 22.4 21.4 20.9673 21.4 19.2C21.4 17.4327 19.9673 16 18.2 16C16.4327 16 15 17.4327 15 19.2C15 20.9673 16.4327 22.4 18.2 22.4Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M22 23L21 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MailSearchIcon.displayName = "MailSearchIcon";
