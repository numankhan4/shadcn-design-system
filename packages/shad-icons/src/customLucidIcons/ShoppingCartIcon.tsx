import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ShoppingCartIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2.07007 2.0249H3.81007C4.89007 2.0249 5.74007 2.9549 5.65007 4.0249L4.82007 13.9849C4.68007 15.6149 5.97006 17.0149 7.61006 17.0149H18.2601C19.7001 17.0149 20.9601 15.8349 21.0701 14.4049L21.6101 6.90491C21.7301 5.24491 20.4701 3.8949 18.8001 3.8949H5.89008"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M16.3201 22.0249C17.0104 22.0249 17.5701 21.4653 17.5701 20.7749C17.5701 20.0845 17.0104 19.5249 16.3201 19.5249C15.6297 19.5249 15.0701 20.0845 15.0701 20.7749C15.0701 21.4653 15.6297 22.0249 16.3201 22.0249Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8.32007 22.0249C9.01042 22.0249 9.57007 21.4653 9.57007 20.7749C9.57007 20.0845 9.01042 19.5249 8.32007 19.5249C7.62971 19.5249 7.07007 20.0845 7.07007 20.7749C7.07007 21.4653 7.62971 22.0249 8.32007 22.0249Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M9.07007 8.0249H21.0701"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ShoppingCartIcon.displayName = "ShoppingCartIcon";
