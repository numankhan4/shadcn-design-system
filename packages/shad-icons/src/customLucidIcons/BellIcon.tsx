import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BellIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12.02 2.91272C8.70997 2.91272 6.01997 5.60272 6.01997 8.91272V11.8027C6.01997 12.4127 5.75997 13.3427 5.44997 13.8627L4.29997 15.7727C3.58997 16.9527 4.07997 18.2627 5.37997 18.7027C9.68997 20.1427 14.34 20.1427 18.65 18.7027C19.86 18.3027 20.39 16.8727 19.73 15.7727L18.58 13.8627C18.28 13.3427 18.02 12.4127 18.02 11.8027V8.91272C18.02 5.61272 15.32 2.91272 12.02 2.91272Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M13.87 3.20263C13.56 3.11263 13.24 3.04263 12.91 3.00263C11.95 2.88263 11.03 2.95263 10.17 3.20263C10.46 2.46263 11.18 1.94263 12.02 1.94263C12.86 1.94263 13.58 2.46263 13.87 3.20263Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.02 19.0627C15.02 20.7127 13.67 22.0627 12.02 22.0627C11.2 22.0627 10.44 21.7227 9.90002 21.1827C9.36002 20.6427 9.02002 19.8827 9.02002 19.0627"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BellIcon.displayName = "BellIcon";
