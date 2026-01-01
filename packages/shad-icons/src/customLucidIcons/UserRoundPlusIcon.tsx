import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const UserRoundPlusIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M18.5 20H14.5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M16.5 22V18"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.16 11.37C12.06 11.36 11.94 11.36 11.83 11.37C9.44997 11.29 7.55997 9.34 7.55997 6.94C7.54997 4.49 9.53997 2.5 11.99 2.5C14.44 2.5 16.43 4.49 16.43 6.94C16.43 9.34 14.53 11.29 12.16 11.37Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.99 22.3101C10.17 22.3101 8.36004 21.8501 6.98004 20.9301C4.56004 19.3101 4.56004 16.6701 6.98004 15.0601C9.73004 13.2201 14.24 13.2201 16.99 15.0601"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

UserRoundPlusIcon.displayName = "UserRoundPlusIcon";
