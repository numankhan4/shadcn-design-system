import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const UmbrellaIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 12V20C12 20.5304 12.2107 21.0391 12.5858 21.4142C12.9609 21.7893 13.4696 22 14 22C14.5304 22 15.0391 21.7893 15.4142 21.4142C15.7893 21.0391 16 20.5304 16 20M12 2V3M22 12C21.7298 9.53666 20.5598 7.25974 18.7144 5.60575C16.869 3.95176 14.4781 3.03709 12 3.03709C9.52188 3.03709 7.13095 3.95176 5.28558 5.60575C3.44021 7.25974 2.27025 9.53666 2 12H22Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

UmbrellaIcon.displayName = "UmbrellaIcon";
