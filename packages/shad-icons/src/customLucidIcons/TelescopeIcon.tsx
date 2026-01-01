import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const TelescopeIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M15.0284 10.8765L20.6884 7.08655C21.2584 6.70655 21.4084 5.92654 21.0284 5.36654L19.2084 2.65652C18.8284 2.08652 18.0484 1.93653 17.4884 2.31653L11.8284 6.10653L15.0284 10.8765Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.1722 6.58577L7.39453 9.78564L9.95443 13.6078L14.7321 10.4079L12.1722 6.58577Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.82833 16.0066L9.77833 13.3666L7.53833 10.0266L3.58833 12.6666C3.12833 12.9766 3.00833 13.5966 3.31833 14.0566L4.44833 15.7366C4.74833 16.1866 5.36833 16.3066 5.82833 16.0066Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.0484 12.3066L7.55835 22.1066"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.9983 12.3066L16.4383 22.1066"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

TelescopeIcon.displayName = "TelescopeIcon";
