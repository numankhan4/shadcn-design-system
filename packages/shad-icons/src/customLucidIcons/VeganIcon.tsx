import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const VeganIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2.00003 2C5.01863 4.40804 7.47676 7.44442 9.20364 10.8982C10.9305 14.352 11.8848 18.1403 12 22C12.9 15.18 13.5 12.5 16 8M16 8C20 8 22 6 22 2C18 2 16 4 16 8ZM17.41 3.6C15.3349 2.26507 12.8394 1.74449 10.4036 2.13837C7.96775 2.53226 5.76355 3.81279 4.21486 5.73372C2.66618 7.65465 1.88237 10.0803 2.01416 12.5443C2.14596 15.0082 3.18406 17.3364 4.92882 19.0812C6.67358 20.826 9.00181 21.8641 11.4658 21.9959C13.9297 22.1277 16.3554 21.3438 18.2763 19.7952C20.1972 18.2465 21.4778 16.0423 21.8717 13.6065C22.2655 11.1706 21.745 8.67517 20.41 6.6"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

VeganIcon.displayName = "VeganIcon";
