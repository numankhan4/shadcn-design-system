import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CircleOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M2.00006 2L22.0001 22M8.35006 2.69C10.1607 1.98282 12.1382 1.81868 14.0406 2.21764C15.943 2.61661 17.688 3.56139 19.0619 4.93641C20.4359 6.31143 21.3793 8.05708 21.7768 9.95983C22.1743 11.8626 22.0086 13.8399 21.3001 15.65M19.0801 19.08C18.1503 20.0098 17.0465 20.7473 15.8317 21.2505C14.6169 21.7536 13.3149 22.0126 12.0001 22.0126C10.6852 22.0126 9.38318 21.7536 8.16839 21.2505C6.9536 20.7473 5.84982 20.0098 4.92006 19.08C3.9903 18.1502 3.25277 17.0465 2.74959 15.8317C2.24641 14.6169 1.98743 13.3149 1.98743 12C1.98743 10.6851 2.24641 9.38312 2.74959 8.16833C3.25277 6.95354 3.9903 5.84976 4.92006 4.92"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CircleOffIcon.displayName = "CircleOffIcon";
