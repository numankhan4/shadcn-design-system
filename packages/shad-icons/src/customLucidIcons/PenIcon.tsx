import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PenIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M21.81 3.93951C20.27 7.77951 16.41 12.9995 13.18 15.5895L11.21 17.1695C10.96 17.3495 10.71 17.5095 10.43 17.6195C10.43 17.4395 10.42 17.2395 10.39 17.0495C10.28 16.2095 9.90002 15.4295 9.23002 14.7595C8.55002 14.0795 7.72002 13.6795 6.87002 13.5695C6.67002 13.5595 6.47002 13.5395 6.27002 13.5595C6.38002 13.2495 6.55002 12.9595 6.76002 12.7195L8.32002 10.7495C10.9 7.51951 16.14 3.63951 19.97 2.10951C20.56 1.88951 21.13 2.04951 21.49 2.41951C21.87 2.78951 22.05 3.35951 21.81 3.93951Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.43 17.6195C10.43 18.7195 10.01 19.7695 9.22003 20.5695C8.61003 21.1795 7.78003 21.5995 6.79003 21.7295L4.33003 21.9995C2.99003 22.1495 1.84003 21.0095 2.00003 19.6495L2.27003 17.1895C2.51003 14.9995 4.34003 13.5995 6.28003 13.5595C6.48003 13.5495 6.69003 13.5595 6.88003 13.5695C7.73003 13.6795 8.56003 14.0695 9.24003 14.7595C9.91003 15.4295 10.29 16.2095 10.4 17.0495C10.41 17.2395 10.43 17.4295 10.43 17.6195Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M14.24 14.4695C14.24 11.8595 12.12 9.7395 9.51001 9.7395"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PenIcon.displayName = "PenIcon";
