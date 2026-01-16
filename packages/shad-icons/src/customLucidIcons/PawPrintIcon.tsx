import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PawPrintIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4.41308 16.7494C4.17308 19.6394 6.35308 21.9994 9.25308 21.9994H14.0431C17.3031 21.9994 19.5431 19.3694 19.0031 16.1494C18.4331 12.7694 15.1731 9.99939 11.7431 9.99939C8.02308 9.99939 4.72308 13.0394 4.41308 16.7494Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M10.473 7.49939C11.8537 7.49939 12.973 6.3801 12.973 4.99939C12.973 3.61868 11.8537 2.49939 10.473 2.49939C9.09231 2.49939 7.97302 3.61868 7.97302 4.99939C7.97302 6.3801 9.09231 7.49939 10.473 7.49939Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M17.3031 8.6994C18.4077 8.6994 19.3031 7.80397 19.3031 6.6994C19.3031 5.59483 18.4077 4.6994 17.3031 4.6994C16.1985 4.6994 15.3031 5.59483 15.3031 6.6994C15.3031 7.80397 16.1985 8.6994 17.3031 8.6994Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M21.0031 12.6994C21.8315 12.6994 22.5031 12.0278 22.5031 11.1994C22.5031 10.371 21.8315 9.6994 21.0031 9.6994C20.1746 9.6994 19.5031 10.371 19.5031 11.1994C19.5031 12.0278 20.1746 12.6994 21.0031 12.6994Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M3.97302 10.6994C5.07759 10.6994 5.97302 9.80397 5.97302 8.6994C5.97302 7.59483 5.07759 6.6994 3.97302 6.6994C2.86845 6.6994 1.97302 7.59483 1.97302 8.6994C1.97302 9.80397 2.86845 10.6994 3.97302 10.6994Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PawPrintIcon.displayName = "PawPrintIcon";
