import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BirdIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M16 6.99995H16.01M3.4 17.9999H12C14.1217 17.9999 16.1566 17.1571 17.6569 15.6568C19.1571 14.1565 20 12.1217 20 9.99995V6.99995M20 6.99995C20.0023 6.14786 19.7323 5.31731 19.2296 4.62934C18.7269 3.94136 18.0175 3.43191 17.205 3.17521C16.3925 2.91851 15.5193 2.92798 14.7125 3.20224C13.9058 3.47651 13.2077 4.00123 12.72 4.69995L2 19.9999M20 6.99995L22 7.49995L20 7.99995M10 17.9999V20.9999M14 17.7499V20.9999M7 17.9999C8.23312 17.9999 9.43627 17.6199 10.4457 16.9117C11.4552 16.2034 12.2219 15.2014 12.6416 14.0419C13.0612 12.8823 13.1134 11.6217 12.7911 10.4315C12.4687 9.24122 11.7874 8.1792 10.84 7.38995"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BirdIcon.displayName = "BirdIcon";
