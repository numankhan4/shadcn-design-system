import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MailOpenIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.0605 11.48H14.0005"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10 8.25H13.8822"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M2 10.5L6 6.25M22 10.5L18 6.25"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M2 10.8183C2 10.3943 2.4947 10.1627 2.82031 10.4344L10.0782 16.4895C11.1911 17.418 12.8089 17.418 13.9218 16.4895L21.1797 10.4344C21.5053 10.1627 22 10.3943 22 10.8183V18.75C22 20.4069 20.6569 21.75 19 21.75H5C3.34315 21.75 2 20.4069 2 18.75V10.8183Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6 13V4.05C6 3.05589 6.80589 2.25 7.8 2.25H16C17.1046 2.25 18 3.14543 18 4.25V13"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MailOpenIcon.displayName = "MailOpenIcon";
