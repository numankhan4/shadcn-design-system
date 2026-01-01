import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FigmaIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 2.5H8.70005C6.80005 2.5 5.30005 4 5.30005 5.8C5.30005 7.6 6.80005 9.1 8.60005 9.1H12V2.5Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 9.20001H8.70002C6.90002 9.20001 5.40002 10.7 5.40002 12.5C5.40002 14.3 6.90002 15.8 8.70002 15.8H12V9.20001Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 15.8H8.70002C6.90002 15.8 5.40002 17.3 5.40002 19.1C5.40002 20.9 6.90002 22.4 8.70002 22.4C10.5 22.4 12 20.9 12 19.1V15.8Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12 2.5H15.3C17.1 2.5 18.6 4 18.6 5.8C18.6 7.6 17.1 9.1 15.3 9.1H12V2.5Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.3 9.20001C17.1 9.20001 18.6 10.7 18.6 12.5C18.6 14.3 17.1 15.8 15.3 15.8C13.5 15.8 12 14.3 12 12.5C12 10.7 13.5 9.20001 15.3 9.20001Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FigmaIcon.displayName = "FigmaIcon";
