import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const AxeIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14 12L5.49998 20.5C5.10216 20.8978 4.56259 21.1213 3.99998 21.1213C3.43737 21.1213 2.89781 20.8978 2.49998 20.5C2.10216 20.1022 1.87866 19.5626 1.87866 19C1.87866 18.4374 2.10216 17.8978 2.49998 17.5L11 9M15 13L8.99998 7L13 3L19 9H22C21.7881 10.7831 20.9824 12.443 19.7127 13.7128C18.443 14.9825 16.7831 15.7881 15 16V13Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

AxeIcon.displayName = "AxeIcon";
