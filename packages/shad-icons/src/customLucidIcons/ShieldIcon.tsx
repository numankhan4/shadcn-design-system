import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ShieldIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M20.91 11.1212C20.91 16.0112 17.36 20.5912 12.51 21.9312C12.18 22.0212 11.82 22.0212 11.49 21.9312C6.63996 20.5912 3.08997 16.0112 3.08997 11.1212V6.73119C3.08997 5.91119 3.70998 4.9812 4.47998 4.6712L10.05 2.39123C11.3 1.88123 12.71 1.88123 13.96 2.39123L19.53 4.6712C20.29 4.9812 20.92 5.91119 20.92 6.73119L20.91 11.1212Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ShieldIcon.displayName = "ShieldIcon";
