import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const LockKeyholeOpenIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M17 22.0001H7C3 22.0001 2 21.0001 2 17.0001V15.0001C2 11.0001 3 10.0001 7 10.0001H17C21 10.0001 22 11.0001 22 15.0001V17.0001C22 21.0001 21 22.0001 17 22.0001Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6 10.0001V8.00011C6 4.69011 7 2.00011 12 2.00011C15.4038 2.00011 17.0911 3.14436 17.7113 5.00011C17.8161 5.31381 17.8904 5.64784 17.9374 6.00011"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 18.5001C13.3807 18.5001 14.5 17.3808 14.5 16.0001C14.5 14.6194 13.3807 13.5001 12 13.5001C10.6193 13.5001 9.5 14.6194 9.5 16.0001C9.5 17.3808 10.6193 18.5001 12 18.5001Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

LockKeyholeOpenIcon.displayName = "LockKeyholeOpenIcon";
