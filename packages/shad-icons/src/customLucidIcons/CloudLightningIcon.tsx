import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CloudLightningIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M16.6152 20.5014C17.9552 20.5114 19.2452 20.0114 20.2352 19.1114C23.5052 16.2514 21.7552 10.5114 17.4452 9.97135C15.9052 0.631352 2.43522 4.17135 5.62523 13.0614"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M7.28524 13.4714C6.75524 13.2014 6.16524 13.0614 5.57524 13.0714C0.915236 13.4014 0.925235 20.1814 5.57524 20.5114"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.8252 10.3913C16.3452 10.1313 16.9052 9.99132 17.4852 9.98132"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M9.2352 19.6614H10.2352V21.9914C10.2352 22.3314 10.6652 22.5014 10.8852 22.2414L13.3352 19.4514C13.6352 19.1114 13.5052 18.8314 13.0552 18.8314H12.0552V16.5014C12.0552 16.1614 11.6252 15.9914 11.4052 16.2514L8.9552 19.0414C8.6552 19.3814 8.7852 19.6614 9.2352 19.6614Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CloudLightningIcon.displayName = "CloudLightningIcon";
