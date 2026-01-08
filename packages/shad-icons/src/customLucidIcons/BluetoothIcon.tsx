import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BluetoothIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M5.64001 18.64L17.99 7.31998C18.5 6.84998 18.49 6.09997 17.95 5.64997L14.1 2.43998C13.1 1.60998 12.28 1.98998 12.28 3.28998V20.71C12.28 22.01 13.1 22.39 14.1 21.56L17.95 18.35C18.49 17.9 18.5 17.15 17.99 16.68L5.64001 5.35996"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BluetoothIcon.displayName = "BluetoothIcon";
