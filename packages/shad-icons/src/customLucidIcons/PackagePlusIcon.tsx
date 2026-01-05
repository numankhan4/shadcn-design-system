import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PackagePlusIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M23.5 18.0011C23.5 18.7511 23.29 19.4611 22.92 20.0611C22.71 20.4211 22.44 20.7411 22.13 21.0011C21.43 21.6311 20.51 22.0011 19.5 22.0011C18.28 22.0011 17.19 21.4511 16.47 20.5911C16.45 20.5611 16.42 20.5411 16.4 20.5111C16.28 20.3711 16.17 20.2211 16.08 20.0611C15.71 19.4611 15.5 18.7511 15.5 18.0011C15.5 16.7411 16.08 15.6111 17 14.8811C17.69 14.3311 18.56 14.0011 19.5 14.0011C20.5 14.0011 21.4 14.3611 22.1 14.9711C22.22 15.0611 22.33 15.1711 22.43 15.2811C23.09 16.0011 23.5 16.9511 23.5 18.0011Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M20.99 17.9811H18.01"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M19.5 16.5211V19.5111"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.67004 7.4411L12.5 12.5511L21.2701 7.47107"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.5 21.6111V12.5411"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M22.11 9.1711V14.8311C22.11 14.8811 22.11 14.9211 22.1 14.9711C21.4 14.3611 20.5 14.0011 19.5 14.0011C18.56 14.0011 17.69 14.3311 17 14.8811C16.08 15.6111 15.5 16.7411 15.5 18.0011C15.5 18.7511 15.71 19.4611 16.08 20.0611C16.17 20.2211 16.28 20.3711 16.4 20.5111L14.57 21.5211C13.43 22.1611 11.57 22.1611 10.43 21.5211L5.09001 18.5611C3.88001 17.8911 2.89001 16.2111 2.89001 14.8311V9.1711C2.89001 7.7911 3.88001 6.11112 5.09001 5.44112L10.43 2.4811C11.57 1.8411 13.43 1.8411 14.57 2.4811L19.91 5.44112C21.12 6.11112 22.11 7.7911 22.11 9.1711Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PackagePlusIcon.displayName = "PackagePlusIcon";
