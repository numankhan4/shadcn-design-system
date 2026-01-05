import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FileHeartIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4.00004 22H18C18.5305 22 19.0392 21.7893 19.4143 21.4142C19.7893 21.0391 20 20.5304 20 20V7L15 2H6.00004C5.46961 2 4.9609 2.21071 4.58583 2.58579C4.21075 2.96086 4.00004 3.46957 4.00004 4V6M14 2V6C14 6.53043 14.2108 7.03914 14.5858 7.41421C14.9609 7.78929 15.4696 8 16 8H20M10.29 10.7C9.94845 10.3589 9.51302 10.1273 9.03927 10.0347C8.56552 9.94209 8.07493 9.99267 7.63004 10.18C7.34004 10.3 7.07004 10.48 6.85004 10.71L6.50004 11.05L6.15004 10.71C5.81041 10.3693 5.37727 10.137 4.90551 10.0426C4.43375 9.94828 3.9446 9.99609 3.50004 10.18C3.20004 10.3 2.94004 10.48 2.71004 10.71C1.76004 11.65 1.71004 13.24 2.91004 14.45L6.50004 18L10.1 14.45C11.3 13.24 11.24 11.65 10.29 10.71V10.7Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FileHeartIcon.displayName = "FileHeartIcon";
