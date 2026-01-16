import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SuperscriptIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4 19L12 11M12 19L4 11M20 12H16C16 10.5 16.442 10 17.5 9.50003C18.558 9.00003 20 8.33403 20 7.00203C20 6.53003 19.83 6.07203 19.516 5.71203C19.196 5.3501 18.7613 5.10923 18.2848 5.02984C17.8083 4.95046 17.319 5.03738 16.899 5.27603C16.479 5.51503 16.161 5.89003 16 6.33603"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SuperscriptIcon.displayName = "SuperscriptIcon";
