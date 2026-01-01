import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CloudCogIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4.19998 15.1C3.41919 14.3631 2.81837 13.4565 2.44397 12.4503C2.06957 11.4441 1.93163 10.3653 2.04081 9.29725C2.15 8.22922 2.50339 7.20061 3.07365 6.29099C3.6439 5.38137 4.41575 4.6151 5.32948 4.05146C6.24322 3.48782 7.27436 3.1419 8.34315 3.04047C9.41195 2.93904 10.4897 3.0848 11.4932 3.46649C12.4967 3.84818 13.3989 4.45557 14.1301 5.24168C14.8612 6.02779 15.4018 6.97155 15.71 7.99997H17.5C18.4539 8.01283 19.379 8.32849 20.1417 8.90138C20.9045 9.47427 21.4655 10.2747 21.7437 11.1872C22.0219 12.0997 22.0029 13.077 21.6895 13.978C21.3761 14.879 20.7844 15.6571 20 16.2M15.7 18.4L14.8 18.1M9.19998 15.9L8.29998 15.6M10.6 20.7L10.9 19.8M13.1 14.2L13.4 13.3M13.6 20.7L13.2 19.7M10.8 14.3L10.4 13.3M8.29998 18.6L9.29998 18.2M14.7 15.8L15.7 15.4M15 17C15 18.6568 13.6568 20 12 20C10.3431 20 8.99998 18.6568 8.99998 17C8.99998 15.3431 10.3431 14 12 14C13.6568 14 15 15.3431 15 17Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CloudCogIcon.displayName = "CloudCogIcon";
