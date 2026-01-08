import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const HammerIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14.9999 12L6.62694 20.373C6.22911 20.7708 5.68954 20.9943 5.12694 20.9943C4.56433 20.9943 4.02476 20.7708 3.62694 20.373C3.22911 19.9752 3.00562 19.4356 3.00562 18.873C3.00562 18.3104 3.22911 17.7708 3.62694 17.373L11.9999 9.00001M17.9999 15L21.9999 11M21.4999 11.5L19.5859 9.58601C19.2108 9.21102 19 8.7024 18.9999 8.17201V7.00001L16.7399 4.74001C15.6245 3.62519 14.1149 2.99437 12.5379 2.98401L8.99994 2.96001L9.91994 3.78001C10.5734 4.3594 11.0966 5.07071 11.4552 5.86705C11.8137 6.66339 11.9994 7.52668 11.9999 8.40001V10L13.9999 12H15.1719C15.7023 12.0001 16.211 12.2109 16.5859 12.586L18.4999 14.5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

HammerIcon.displayName = "HammerIcon";
