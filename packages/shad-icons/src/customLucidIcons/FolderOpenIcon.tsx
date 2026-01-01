import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FolderOpenIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M21.6717 13.8L21.2717 18.8C21.1217 20.33 21.0017 21.5 18.2917 21.5H5.71172C3.00172 21.5 2.88172 20.33 2.73172 18.8L2.33172 13.8C2.25172 12.97 2.51172 12.2 2.98172 11.61C2.99172 11.6 2.99172 11.6 3.00172 11.59C3.55172 10.92 4.38172 10.5 5.31172 10.5H18.6917C19.6217 10.5 20.4417 10.92 20.9817 11.57C20.9917 11.58 21.0017 11.59 21.0017 11.6C21.4917 12.19 21.7617 12.96 21.6717 13.8Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.50195 10.93V5.78003C3.50195 2.38003 4.35195 1.53003 7.75195 1.53003H9.02195C10.292 1.53003 10.582 1.91003 11.062 2.55003L12.332 4.25003C12.652 4.67003 12.842 4.93003 13.692 4.93003H16.242C19.642 4.93003 20.492 5.78003 20.492 9.18003V10.97"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M9.43201 16.5H14.572"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FolderOpenIcon.displayName = "FolderOpenIcon";
