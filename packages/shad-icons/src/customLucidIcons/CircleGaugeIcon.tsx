import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CircleGaugeIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M15.6001 2.70002C13.4612 1.8691 11.1017 1.79899 8.91737 2.50144C6.733 3.20389 4.85664 4.63618 3.60306 6.55802C2.34949 8.47986 1.79496 10.7743 2.03251 13.0566C2.27005 15.3388 3.28522 17.4699 4.90771 19.0924C6.5302 20.7149 8.6613 21.73 10.9435 21.9676C13.2257 22.2051 15.5202 21.6506 17.4421 20.397C19.3639 19.1434 20.7962 17.2671 21.4986 15.0827C22.2011 12.8983 22.131 10.5388 21.3001 8.40002M13.4001 10.6L19.0001 5.00002M14.0001 12C14.0001 13.1046 13.1046 14 12.0001 14C10.8955 14 10.0001 13.1046 10.0001 12C10.0001 10.8954 10.8955 10 12.0001 10C13.1046 10 14.0001 10.8954 14.0001 12Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CircleGaugeIcon.displayName = "CircleGaugeIcon";
