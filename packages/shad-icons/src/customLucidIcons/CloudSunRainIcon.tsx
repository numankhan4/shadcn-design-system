import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CloudSunRainIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M11.9999 2V4M4.92994 4.93L6.33994 6.34M19.9999 12H21.9999M19.0699 4.93L17.6599 6.34M15.9469 12.65C16.07 11.9045 15.9794 11.1394 15.6856 10.4432C15.3919 9.74711 14.9069 9.14841 14.287 8.71648C13.667 8.28455 12.9374 8.03704 12.1826 8.00262C11.4278 7.96821 10.6786 8.14828 10.0219 8.522M2.99994 20C2.55048 19.4001 2.24164 18.7069 2.09627 17.9715C1.9509 17.2362 1.97273 16.4776 2.16012 15.7518C2.34752 15.0261 2.6957 14.3517 3.1789 13.7787C3.6621 13.2056 4.26796 12.7486 4.95165 12.4413C5.63534 12.134 6.37937 11.9844 7.1287 12.0035C7.87803 12.0226 8.61347 12.2099 9.28063 12.5516C9.94778 12.8933 10.5296 13.3806 10.983 13.9775C11.4364 14.5744 11.7497 15.2656 11.8999 16H12.9999C13.6084 15.9991 14.2027 16.1832 14.7041 16.528C15.2055 16.8727 15.5902 17.3618 15.8071 17.9302C16.0241 18.4987 16.0631 19.1197 15.9189 19.7108C15.7748 20.3019 15.4543 20.8353 14.9999 21.24M10.9999 20V22M6.99994 19V21"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CloudSunRainIcon.displayName = "CloudSunRainIcon";
