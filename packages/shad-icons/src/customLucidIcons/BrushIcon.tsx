import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BrushIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M21.8255 4.42657C20.2855 8.26657 16.4255 13.4866 13.1955 16.0766L11.2255 17.6566C10.9755 17.8366 10.7255 17.9966 10.4455 18.1066C10.4455 17.9266 10.4355 17.7266 10.4055 17.5366C10.2955 16.6966 9.91552 15.9166 9.24552 15.2466C8.56552 14.5666 7.73552 14.1666 6.88552 14.0566C6.68552 14.0466 6.48552 14.0266 6.28552 14.0466C6.39552 13.7366 6.56552 13.4466 6.77552 13.2066L8.33552 11.2366C10.9155 8.00657 16.1555 4.12657 19.9855 2.59657C20.5755 2.37657 21.1455 2.53657 21.5055 2.90657C21.8855 3.27657 22.0655 3.84657 21.8255 4.42657Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.4455 18.1066C10.4455 19.2066 10.0255 20.2566 9.23553 21.0566C8.62553 21.6666 7.79553 22.0866 6.80553 22.2166L4.34553 22.4866C3.00553 22.6366 1.85553 21.4966 2.01553 20.1366L2.28553 17.6766C2.52553 15.4866 4.35553 14.0866 6.29553 14.0466C6.49553 14.0366 6.70553 14.0466 6.89553 14.0566C7.74553 14.1666 8.57553 14.5566 9.25553 15.2466C9.92553 15.9166 10.3055 16.6966 10.4155 17.5366C10.4255 17.7266 10.4455 17.9166 10.4455 18.1066Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M14.2555 14.9566C14.2555 12.3466 12.1355 10.2266 9.52551 10.2266"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BrushIcon.displayName = "BrushIcon";
