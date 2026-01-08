import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FlaskRoundIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10 1.99999V9.30999M14 1.98999V9.29999C15.4733 9.77644 16.7282 10.7632 17.5386 12.0826C18.3491 13.402 18.6619 14.9675 18.4207 16.497C18.1795 18.0266 17.4002 19.4198 16.2231 20.4258C15.046 21.4319 13.5485 21.9846 12 21.9846C10.4516 21.9846 8.95398 21.4319 7.77688 20.4258C6.59978 19.4198 5.8205 18.0266 5.57933 16.497C5.33817 14.9675 5.65096 13.402 6.4614 12.0826C7.27184 10.7632 8.52669 9.77644 10 9.29999M8.50001 1.99999H15.5M5.52001 16H18.48"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FlaskRoundIcon.displayName = "FlaskRoundIcon";
