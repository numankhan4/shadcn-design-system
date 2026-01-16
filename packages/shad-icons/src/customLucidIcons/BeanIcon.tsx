import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BeanIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M5.34097 10.62C5.60461 11.2132 6.00869 11.7334 6.51833 12.1356C7.02797 12.5378 7.62784 12.8099 8.26615 12.9284C8.90446 13.0469 9.56202 13.0083 10.1821 12.8158C10.8021 12.6234 11.366 12.2829 11.825 11.8238C12.284 11.3647 12.6244 10.8007 12.8167 10.1806C13.0091 9.56057 13.0476 8.903 12.929 8.26471C12.8103 7.62643 12.5381 7.0266 12.1358 6.51704C11.7336 6.00748 11.2133 5.60349 10.62 5.33997M10.165 6.59797C9.95397 7.47797 9.63997 8.35997 8.99997 8.99997C8.35997 9.63997 7.47897 9.95397 6.59797 10.165C5.16853 10.5073 3.91447 11.3624 3.07375 12.5681C2.23303 13.7738 1.86412 15.2461 2.03704 16.7058C2.20995 18.1655 2.91265 19.5109 4.01181 20.4867C5.11097 21.4626 6.53011 22.0011 7.99997 22C15.732 22 22 15.732 22 7.99997C22.0011 6.53011 21.4626 5.11097 20.4867 4.01181C19.5109 2.91265 18.1655 2.20995 16.7058 2.03704C15.2461 1.86412 13.7738 2.23303 12.5681 3.07375C11.3624 3.91447 10.5073 5.16853 10.165 6.59797Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BeanIcon.displayName = "BeanIcon";
