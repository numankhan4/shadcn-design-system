import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CircleDashedIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.1 2.18198C11.3551 1.9391 12.645 1.9391 13.9 2.18198M13.9 21.818C12.645 22.0609 11.3551 22.0609 10.1 21.818M17.609 3.72098C18.6705 4.4402 19.5838 5.35684 20.299 6.42098M2.18204 13.9C1.93916 12.645 1.93916 11.355 2.18204 10.1M20.279 17.609C19.5598 18.6704 18.6432 19.5837 17.579 20.299M21.818 10.1C22.0609 11.355 22.0609 12.645 21.818 13.9M3.72104 6.39098C4.44026 5.32951 5.35691 4.41626 6.42104 3.70098M6.39104 20.279C5.32957 19.5598 4.41632 18.6431 3.70104 17.579"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CircleDashedIcon.displayName = "CircleDashedIcon";
