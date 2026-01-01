import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const GoalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 13V2L20 6L12 10M20.561 10.222C21.0932 11.8621 21.143 13.6206 20.7045 15.2882C20.266 16.9559 19.3577 18.4624 18.0876 19.6287C16.8175 20.7949 15.2392 21.5718 13.5403 21.8668C11.8414 22.1619 10.0935 21.9626 8.50461 21.2929C6.91568 20.6231 5.5526 19.511 4.57753 18.0889C3.60246 16.6668 3.05645 14.9945 3.00446 13.2709C2.95247 11.5474 3.39668 9.84522 4.28425 8.36689C5.17182 6.88856 6.46539 5.69631 8.01105 4.932M8.00205 9.997C7.50095 10.664 7.17473 11.4458 7.05309 12.2712C6.93146 13.0966 7.01828 13.9392 7.30565 14.7224C7.59302 15.5057 8.0718 16.2045 8.69837 16.7554C9.32495 17.3062 10.0794 17.6915 10.893 17.8762C11.7066 18.0608 12.5534 18.039 13.3564 17.8126C14.1594 17.5862 14.8929 17.1625 15.4903 16.5801C16.0876 15.9977 16.5297 15.275 16.7763 14.478C17.0229 13.681 17.0661 12.835 16.902 12.017"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

GoalIcon.displayName = "GoalIcon";
