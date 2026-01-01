import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SmartphoneIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14 5.5H10M20 7V17C20 21 19 22 15 22H9C5 22 4 21 4 17V7C4 3 5 2 9 2H15C19 2 20 3 20 7Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.0001 19.1001C12.4112 19.1001 12.8054 18.9368 13.0961 18.6461C13.3868 18.3554 13.5501 17.9611 13.5501 17.5501C13.5501 17.139 13.3868 16.7447 13.0961 16.454C12.8054 16.1634 12.4112 16.0001 12.0001 16.0001C11.589 16.0001 11.1947 16.1634 10.9041 16.454C10.6134 16.7447 10.4501 17.139 10.4501 17.5501C10.4501 17.9611 10.6134 18.3554 10.9041 18.6461C11.1947 18.9368 11.589 19.1001 12.0001 19.1001Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SmartphoneIcon.displayName = "SmartphoneIcon";
