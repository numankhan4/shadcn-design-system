import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ClapperboardIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2.99995 11L20.2 6.00001L19.4 3.40001C19.1 2.40001 18 1.80001 16.9 2.10001L3.39995 6.10001C2.39995 6.40001 1.79995 7.50001 2.09995 8.60001L2.99995 11ZM2.99995 11H21V19C21 19.5304 20.7892 20.0392 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H4.99995C4.46952 21 3.96081 20.7893 3.58574 20.4142C3.21067 20.0392 2.99995 19.5304 2.99995 19V11ZM6.19995 5.30001L9.29995 9.20001M12.4 3.40001L15.5 7.40001"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ClapperboardIcon.displayName = "ClapperboardIcon";
