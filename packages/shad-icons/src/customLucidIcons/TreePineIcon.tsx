import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const TreePineIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M16.17 10.5599H7.82994C6.64995 10.5599 6.23995 9.76994 6.92995 8.80994L11.1 2.96995C11.59 2.26995 12.41 2.26995 12.89 2.96995L17.06 8.80994C17.76 9.76994 17.35 10.5599 16.17 10.5599Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M17.59 18.4999H6.41998C4.83998 18.4999 4.29998 17.4499 5.22998 16.1699L9.21997 10.5599H14.79L18.78 16.1699C19.71 17.4499 19.17 18.4999 17.59 18.4999Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 22.5V18.5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

TreePineIcon.displayName = "TreePineIcon";
