import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BluetoothSearchingIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M7 7L17 17L12 22V2L17 7L7 17M20.83 14.83C21.2019 14.4585 21.4969 14.0174 21.6982 13.5318C21.8995 13.0462 22.0031 12.5257 22.0031 12C22.0031 11.4743 21.8995 10.9538 21.6982 10.4682C21.4969 9.98265 21.2019 9.54149 20.83 9.17M18 12H18.01"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BluetoothSearchingIcon.displayName = "BluetoothSearchingIcon";
