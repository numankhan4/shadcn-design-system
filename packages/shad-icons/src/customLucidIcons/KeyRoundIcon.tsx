import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const KeyRoundIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M19.8091 14.9109C17.7491 16.9609 14.7991 17.5909 12.2091 16.7809L7.49907 21.4809C7.15907 21.8309 6.48907 22.0409 6.00907 21.9709L3.82907 21.6709C3.10907 21.5709 2.43907 20.8909 2.32907 20.1709L2.02907 17.9909C1.95907 17.5109 2.18907 16.8409 2.51907 16.5009L7.21907 11.8009C6.41907 9.2009 7.03907 6.2509 9.09907 4.2009C12.0491 1.2509 16.8391 1.2509 19.7991 4.2009C22.7591 7.1509 22.7591 11.9609 19.8091 14.9109Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6.90906 17.4709L9.20906 19.7709"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M14.519 10.9809C15.3475 10.9809 16.019 10.3093 16.019 9.4809C16.019 8.65247 15.3475 7.9809 14.519 7.9809C13.6906 7.9809 13.019 8.65247 13.019 9.4809C13.019 10.3093 13.6906 10.9809 14.519 10.9809Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

KeyRoundIcon.displayName = "KeyRoundIcon";
