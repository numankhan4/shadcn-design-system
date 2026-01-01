import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CloudMoonRainIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.1879 8.5C10.5206 7.21165 11.2721 6.07042 12.3242 5.25581C13.3763 4.4412 14.6693 3.99944 15.9999 4C15.2043 4.79565 14.7573 5.87478 14.7573 7C14.7573 7.55715 14.867 8.10885 15.0803 8.62359C15.2935 9.13833 15.606 9.60603 15.9999 10C16.3939 10.394 16.8616 10.7065 17.3764 10.9197C17.8911 11.1329 18.4428 11.2426 18.9999 11.2426C20.1252 11.2426 21.2043 10.7956 21.9999 10C22.0001 11.0534 21.7229 12.0882 21.1963 13.0005C20.6697 13.9128 19.9122 14.6703 18.9999 15.197M10.9999 20V22M2.99994 20C2.55048 19.4001 2.24164 18.7069 2.09627 17.9715C1.9509 17.2362 1.97273 16.4776 2.16012 15.7518C2.34752 15.0261 2.6957 14.3517 3.1789 13.7787C3.6621 13.2056 4.26796 12.7486 4.95165 12.4413C5.63534 12.134 6.37937 11.9844 7.1287 12.0035C7.87803 12.0226 8.61347 12.2099 9.28063 12.5516C9.94778 12.8933 10.5296 13.3806 10.983 13.9775C11.4364 14.5744 11.7497 15.2656 11.8999 16H12.9999C13.6084 15.9991 14.2027 16.1832 14.7041 16.528C15.2055 16.8727 15.5902 17.3618 15.8071 17.9302C16.0241 18.4987 16.0631 19.1197 15.9189 19.7108C15.7748 20.3019 15.4543 20.8353 14.9999 21.24M6.99994 19V21"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CloudMoonRainIcon.displayName = "CloudMoonRainIcon";
