import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ParkingMeterIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9.00005 9.00001C9.00005 8.20436 9.31612 7.4413 9.87873 6.87869C10.4413 6.31608 11.2044 6.00001 12 6.00001C12.7957 6.00001 13.5588 6.31608 14.1214 6.87869C14.684 7.4413 15 8.20436 15 9.00001M12 12V15M11 15H13M12 19V22M19 9.00001C19.0047 7.97927 18.7861 6.96986 18.3596 6.04252C17.933 5.11518 17.3088 4.29235 16.5307 3.6317C15.7525 2.97106 14.8393 2.48858 13.8551 2.21809C12.8708 1.94759 11.8393 1.89563 10.8329 2.06584C9.82642 2.23605 8.86936 2.62431 8.02879 3.20342C7.18822 3.78252 6.48447 4.53845 5.96686 5.41823C5.44925 6.298 5.13031 7.28034 5.0324 8.29638C4.93449 9.31242 5.05997 10.3376 5.40005 11.3C6.40005 14.4 8.00005 19 8.00005 19H16C16 19 17.6 14.4 18.6 11.3C18.9 10.5 19 9.80001 19 9.00001Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ParkingMeterIcon.displayName = "ParkingMeterIcon";
