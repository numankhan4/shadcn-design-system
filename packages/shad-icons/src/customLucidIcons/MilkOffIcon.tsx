import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MilkOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M8 2H16M9 2V3.343M15 2V4.789C15 5.57879 15.2338 6.3509 15.672 7.008L16.328 7.992C16.7663 8.64939 17.0002 9.42187 17 10.212V11.343M7.8 7.8L7.672 7.992C7.23366 8.64939 6.99982 9.42187 7 10.212V20C7 20.5304 7.21071 21.0391 7.58579 21.4142C7.96086 21.7893 8.46957 22 9 22H15C15.5304 22 16.0391 21.7893 16.4142 21.4142C16.7893 21.0391 17 20.5304 17 20V17M7 15C7.79175 14.6683 8.64158 14.4975 9.5 14.4975C10.3584 14.4975 11.2083 14.6683 12 15C13.0842 15.4543 14.2717 15.6047 15.435 15.435M2 2L22 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MilkOffIcon.displayName = "MilkOffIcon";
