import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PackageCheckIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M23.4999 17.9111C23.5199 18.6611 23.3199 19.3711 22.9599 19.9811C22.7599 20.3411 22.4899 20.6711 22.1899 20.9411C21.4999 21.5811 20.5899 21.9711 19.5799 22.0011C18.1199 22.0311 16.8299 21.2811 16.1199 20.1311C15.7399 19.5411 15.5099 18.8311 15.4999 18.0811C15.4699 16.8211 16.0299 15.6811 16.9299 14.9311C17.6099 14.3711 18.4699 14.0211 19.4099 14.0011C21.6199 13.9511 23.4499 15.7011 23.4999 17.9111Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M17.9402 18.0311L18.9502 18.991L21.0402 16.971"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.67004 7.4411L12.5 12.5511L21.27 7.47107"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.5 21.6111V12.5411"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M22.11 9.1711V14.8311C22.11 14.8811 22.11 14.9211 22.1 14.9711C21.4 14.3611 20.5 14.0011 19.5 14.0011C18.56 14.0011 17.69 14.3311 17 14.8811C16.08 15.6111 15.5 16.7411 15.5 18.0011C15.5 18.7511 15.71 19.4611 16.08 20.0611C16.17 20.2211 16.28 20.3711 16.4 20.5111L14.57 21.5211C13.43 22.1611 11.57 22.1611 10.43 21.5211L5.09 18.5611C3.88 17.8911 2.89001 16.2111 2.89001 14.8311V9.1711C2.89001 7.7911 3.88 6.11112 5.09 5.44112L10.43 2.4811C11.57 1.8411 13.43 1.8411 14.57 2.4811L19.91 5.44112C21.12 6.11112 22.11 7.7911 22.11 9.1711Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PackageCheckIcon.displayName = "PackageCheckIcon";
