import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BeanOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M8.99997 8.99995C8.35997 9.63995 7.47897 9.95395 6.59797 10.1649C5.16853 10.5073 3.91447 11.3624 3.07375 12.5681C2.23303 13.7738 1.86412 15.2461 2.03704 16.7058C2.20995 18.1654 2.91265 19.5108 4.01181 20.4867C5.11097 21.4626 6.53011 22.0011 7.99997 21.9999C9.83885 22.0023 11.6601 21.6412 13.359 20.9376C15.058 20.234 16.6012 19.2017 17.9 17.8999M10.75 5.09295C11.394 3.92887 12.4067 3.01187 13.6288 2.48611C14.8508 1.96035 16.213 1.85566 17.5011 2.18849C18.7891 2.52133 19.93 3.27281 20.7444 4.32479C21.5588 5.37677 22.0005 6.66958 22 7.99995C22 10.4109 21.39 12.6799 20.317 14.6599M5.34097 10.6199C5.60402 11.2141 6.00786 11.7352 6.51755 12.1382C7.02724 12.5412 7.62743 12.814 8.26622 12.933C8.905 13.0519 9.56316 13.0135 10.1837 12.8209C10.8043 12.6284 11.3687 12.2876 11.828 11.8279M10.62 5.34095C11.5289 5.74492 12.2554 6.47186 12.659 7.38095M1.99997 1.99995L22 21.9999"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BeanOffIcon.displayName = "BeanOffIcon";
