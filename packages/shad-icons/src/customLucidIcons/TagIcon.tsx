import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const TagIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4.16745 15.2976L8.69745 19.8276C10.5575 21.6876 13.5775 21.6876 15.4475 19.8276L19.8375 15.4376C21.6975 13.5776 21.6975 10.5576 19.8375 8.68761L15.2975 4.16761C14.3475 3.21761 13.0375 2.70761 11.6975 2.77761L6.69745 3.01761C4.69745 3.10761 3.10745 4.69761 3.00745 6.68761L2.76745 11.6876C2.70745 13.0376 3.21745 14.3476 4.16745 15.2976Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M9.49744 11.9976C10.8781 11.9976 11.9974 10.8783 11.9974 9.49756C11.9974 8.11685 10.8781 6.99756 9.49744 6.99756C8.11672 6.99756 6.99744 8.11685 6.99744 9.49756C6.99744 10.8783 8.11672 11.9976 9.49744 11.9976Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

TagIcon.displayName = "TagIcon";
