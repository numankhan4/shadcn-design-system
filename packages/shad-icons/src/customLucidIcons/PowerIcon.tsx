import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PowerIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 2V12M18.4 6.6C19.6567 7.85711 20.513 9.45817 20.8609 11.2013C21.2087 12.9444 21.0327 14.7515 20.3549 16.3947C19.6771 18.0379 18.5279 19.4436 17.0523 20.4345C15.5766 21.4254 13.8406 21.9572 12.0631 21.9627C10.2856 21.9683 8.5463 21.4474 7.06447 20.4658C5.58264 19.4841 4.42467 18.0856 3.7366 16.4467C3.04852 14.8078 2.86115 13.0019 3.19812 11.2566C3.53509 9.51135 4.3813 7.90495 5.63005 6.64"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PowerIcon.displayName = "PowerIcon";
