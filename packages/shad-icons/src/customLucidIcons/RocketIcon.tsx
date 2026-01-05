import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const RocketIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M13.3077 10.7714L3.80775 20.2714M14.3262 3.30986C15.5442 4.11806 16.7149 5.07089 17.8089 6.16488C18.9123 7.26831 19.8721 8.4498 20.6848 9.67914M9.56271 7.66753L6.68784 6.70924C6.35675 6.59888 5.99209 6.66911 5.72567 6.89454L2.86851 9.31214C2.28358 9.80707 2.44976 10.749 3.16875 11.0139L5.87594 12.0113M11.9888 18.1239L12.9862 20.8311C13.2511 21.5501 14.193 21.7163 14.6879 21.1314L17.1055 18.2742C17.3309 18.0078 17.4012 17.6431 17.2908 17.312L16.3325 14.4372M19.6563 2.04212L14.7499 2.85986C14.2201 2.94816 13.7341 3.20857 13.3672 3.60081L6.75411 10.6699C5.03995 12.5023 5.08763 15.3639 6.86188 17.1382C8.63613 18.9124 11.4977 18.9601 13.3301 17.2459L20.3992 10.6329C20.7915 10.2659 21.0519 9.77998 21.1402 9.25018L21.9579 4.3437C22.1835 2.99006 21.01 1.81651 19.6563 2.04212Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

RocketIcon.displayName = "RocketIcon";
