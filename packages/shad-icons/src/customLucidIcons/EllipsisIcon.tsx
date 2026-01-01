import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const EllipsisIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6.01367 11.25L6.08984 11.2539C6.46819 11.2922 6.76367 11.6116 6.76367 12C6.76367 12.3884 6.46819 12.7078 6.08984 12.7461L6.01367 12.75H6C5.58579 12.75 5.25 12.4142 5.25 12C5.25 11.5858 5.58579 11.25 6 11.25H6.01367ZM12.0068 11.25L12.083 11.2539C12.4614 11.2921 12.7568 11.6115 12.7568 12C12.7568 12.3885 12.4614 12.7079 12.083 12.7461L12.0068 12.75H11.9932C11.579 12.7499 11.2432 12.4142 11.2432 12C11.2432 11.5858 11.579 11.2501 11.9932 11.25H12.0068ZM18 11.25C18.4142 11.25 18.75 11.5858 18.75 12C18.75 12.4142 18.4142 12.75 18 12.75H17.9863C17.5722 12.7499 17.2363 12.4141 17.2363 12C17.2363 11.5859 17.5722 11.2501 17.9863 11.25H18Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

EllipsisIcon.displayName = "EllipsisIcon";
