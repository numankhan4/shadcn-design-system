import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const GraduationCapIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.0588 2.52988L4.03881 6.45988C2.10881 7.71988 2.10881 10.5399 4.03881 11.7999L10.0588 15.7299C11.1388 16.4399 12.9188 16.4399 13.9988 15.7299L19.9888 11.7999C21.9088 10.5399 21.9088 7.72988 19.9888 6.46988L13.9988 2.53988C12.9188 1.81988 11.1388 1.81988 10.0588 2.52988Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.63878 13.0799L5.62878 17.7699C5.62878 19.0399 6.60878 20.3999 7.80878 20.7999L10.9988 21.8599C11.5488 22.0399 12.4588 22.0399 13.0188 21.8599L16.2088 20.7999C17.4088 20.3999 18.3888 19.0399 18.3888 17.7699V13.1299"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.4088 14.9999V8.99988"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

GraduationCapIcon.displayName = "GraduationCapIcon";
