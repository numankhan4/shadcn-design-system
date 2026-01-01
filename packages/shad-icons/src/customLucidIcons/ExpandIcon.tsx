import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ExpandIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2.25 9.9906V9.04C2.25 4.19 4.19 2.25 9.04 2.25H14.86C19.71 2.25 21.65 4.19 21.65 9.04V14.86C21.65 19.71 19.71 21.65 14.86 21.65H13.89"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.9219 10.9798L17.7816 6.11035H13.8919"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M17.7812 6.11035V10"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.98 15.9753V18.5943C10.98 20.7768 10.107 21.6498 7.9245 21.6498H5.3055C3.123 21.6498 2.25 20.7768 2.25 18.5943V15.9753C2.25 13.7928 3.123 12.9198 5.3055 12.9198H7.9245C10.107 12.9198 10.98 13.7928 10.98 15.9753Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ExpandIcon.displayName = "ExpandIcon";
