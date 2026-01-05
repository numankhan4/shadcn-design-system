import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const DramaIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9.99995 11H10.0099M13.9999 6H14.0099M17.9999 6H18.0099M6.49995 13.1H6.50995M17.3999 9.9C16.5999 10.7 15.3999 10.7 14.5999 9.9M10.0999 7.1C8.99995 7.2 7.69995 7.7 5.99995 8.6C2.49995 10.6 1.29995 12.5 2.29995 14.2C6.79995 22 11.7999 22.6 13.4999 21.6C14.3999 21.1 15.3999 19.5 15.3999 16.9M9.09995 16.5C9.39995 15.4 10.4999 14.8 11.4999 15.1M21.9999 5C21.9999 14 17.9999 17 15.9999 17C13.9999 17 9.99995 14 9.99995 5C9.99995 3 11.9999 2 15.9999 2C19.9999 2 21.9999 3 21.9999 5Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

DramaIcon.displayName = "DramaIcon";
