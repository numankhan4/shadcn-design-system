import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SquarePenIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M11.4982 1.50195H9.49817C4.49817 1.50195 2.49817 3.50195 2.49817 8.50195V14.502C2.49817 19.502 4.49817 21.502 9.49817 21.502H15.4982C20.4982 21.502 22.4982 19.502 22.4982 14.502V12.502"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M16.5382 2.52196L8.65817 10.402C8.35817 10.702 8.05817 11.292 7.99817 11.722L7.56817 14.732C7.40817 15.822 8.17817 16.582 9.26817 16.432L12.2782 16.002C12.6982 15.942 13.2882 15.642 13.5982 15.342L21.4782 7.46196C22.8382 6.10196 23.4782 4.52196 21.4782 2.52196C19.4782 0.521962 17.8982 1.16196 16.5382 2.52196Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.4082 3.65198C16.0782 6.04198 17.9482 7.91198 20.3482 8.59198"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SquarePenIcon.displayName = "SquarePenIcon";
