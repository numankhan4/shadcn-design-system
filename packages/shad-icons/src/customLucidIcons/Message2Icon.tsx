import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const Message2Icon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6.375 7.875H11.625"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M9.00391 5.25391L9.00391 10.5039"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M12.75 13.8223H9.75L6.41249 16.0423C5.91749 16.3723 5.25 16.0198 5.25 15.4198V13.8223C3 13.8223 1.5 12.3223 1.5 10.0723V5.57227C1.5 3.32227 3 1.82227 5.25 1.82227H12.75C15 1.82227 16.5 3.32227 16.5 5.57227V10.0723C16.5 12.3223 15 13.8223 12.75 13.8223Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

Message2Icon.displayName = "Message2Icon";
