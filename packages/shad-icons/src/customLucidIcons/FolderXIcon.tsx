import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FolderXIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M13.81 15.23L10.27 11.69"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M13.77 11.73L10.23 15.27"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M22 10.5V16.5C22 20.5 21 21.5 17 21.5H7C3 21.5 2 20.5 2 16.5V6.5C2 2.5 3 1.5 7 1.5H8.5C10 1.5 10.33 1.94 10.9 2.7L12.4 4.7C12.78 5.2 13 5.5 14 5.5H17C21 5.5 22 6.5 22 10.5Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FolderXIcon.displayName = "FolderXIcon";
