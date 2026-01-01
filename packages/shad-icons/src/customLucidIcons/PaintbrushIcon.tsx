import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PaintbrushIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M21.8105 3.92242C20.2705 7.76242 16.4105 12.9824 13.1805 15.5724L11.2105 17.1524C10.9605 17.3324 10.7105 17.4924 10.4305 17.6024C10.4305 17.4224 10.4205 17.2224 10.3905 17.0324C10.2805 16.1924 9.90051 15.4124 9.23051 14.7424C8.55051 14.0624 7.72051 13.6624 6.87051 13.5524C6.67051 13.5424 6.47051 13.5224 6.27051 13.5424C6.38051 13.2324 6.55051 12.9424 6.76051 12.7024L8.32051 10.7324C10.9005 7.50242 16.1405 3.62242 19.9705 2.09242C20.5605 1.87242 21.1305 2.03242 21.4905 2.40242C21.8705 2.77242 22.0505 3.34242 21.8105 3.92242Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.4305 17.6024C10.4305 18.7024 10.0105 19.7524 9.22052 20.5524C8.61052 21.1624 7.78052 21.5824 6.79052 21.7124L4.33052 21.9824C2.99052 22.1324 1.84052 20.9924 2.00052 19.6324L2.27052 17.1724C2.51052 14.9824 4.34052 13.5824 6.28052 13.5424C6.48052 13.5324 6.69052 13.5424 6.88052 13.5524C7.73052 13.6624 8.56052 14.0524 9.24052 14.7424C9.91052 15.4124 10.2905 16.1924 10.4005 17.0324C10.4105 17.2224 10.4305 17.4124 10.4305 17.6024Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M14.2405 14.4524C14.2405 11.8424 12.1205 9.72241 9.5105 9.72241"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PaintbrushIcon.displayName = "PaintbrushIcon";
