import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CloudOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2.00004 2L22 22M5.78204 5.782C4.38831 6.50263 3.27709 7.67061 2.62673 9.09849C1.97638 10.5264 1.82459 12.1313 2.19573 13.6558C2.56688 15.1803 3.43943 16.5359 4.67336 17.505C5.90728 18.4742 7.43103 19.0007 9.00004 19H17.5C17.9428 19.0003 18.3832 18.9353 18.807 18.807M21.532 16.5C21.8725 15.8139 22.0321 15.0522 21.9959 14.2871C21.9596 13.522 21.7287 12.7788 21.3249 12.1279C20.9212 11.477 20.358 10.94 19.6886 10.5676C19.0193 10.1952 18.266 9.99985 17.5 10H15.71C15.3275 8.71927 14.5867 7.57465 13.575 6.70114C12.5633 5.82763 11.3229 5.26166 10 5.07"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CloudOffIcon.displayName = "CloudOffIcon";
