import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MonitorCogIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 17V21M15.2 4.9L14.3 4.5M15.2 7.1L14.3 7.5M16.9 3.2L16.5 2.3M16.9 8.8L16.5 9.7M19.5 2.3L19.1 3.2M19.5 9.7L19.1 8.8M21.7 4.5L20.8 4.9M21.7 7.5L20.8 7.1M22 13V15C22 15.5304 21.7893 16.0391 21.4142 16.4142C21.0391 16.7893 20.5304 17 20 17H4C3.46957 17 2.96086 16.7893 2.58579 16.4142C2.21071 16.0391 2 15.5304 2 15V5C2 4.46957 2.21071 3.96086 2.58579 3.58579C2.96086 3.21072 3.46957 3 4 3H11M8 21H16M21 6C21 7.65686 19.6569 9 18 9C16.3431 9 15 7.65686 15 6C15 4.34315 16.3431 3 18 3C19.6569 3 21 4.34315 21 6Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MonitorCogIcon.displayName = "MonitorCogIcon";
