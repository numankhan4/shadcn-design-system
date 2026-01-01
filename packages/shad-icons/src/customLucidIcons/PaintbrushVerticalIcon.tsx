import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PaintbrushVerticalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9.5 19.45V17.95H4.5C3.95 17.95 3.45 17.73 3.09 17.36C2.72 17 2.5 16.5 2.5 15.95C2.5 14.92 3.3 14.06 4.31 13.96C4.37 13.95 4.43 13.95 4.5 13.95H19.5C19.57 13.95 19.63 13.95 19.69 13.96C20.17 14 20.59 14.21 20.91 14.54C21.32 14.94 21.54 15.51 21.49 16.13C21.4 17.18 20.45 17.95 19.39 17.95H14.5V19.45C14.5 20.83 13.38 21.95 12 21.95C10.62 21.95 9.5 20.83 9.5 19.45Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M20.17 5.24995L19.69 13.96C19.63 13.95 19.57 13.95 19.5 13.95H4.50004C4.43004 13.95 4.37004 13.95 4.31004 13.96L3.83004 5.24995C3.65004 3.47995 5.04004 1.94995 6.81004 1.94995H17.19C18.96 1.94995 20.35 3.47995 20.17 5.24995Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M7.98999 1.94995V6.94995"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 1.94995V3.94995"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PaintbrushVerticalIcon.displayName = "PaintbrushVerticalIcon";
