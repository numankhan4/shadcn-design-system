import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FileBoxIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M14.5 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7892 21.0391 20 20.5304 20 20V7L15 2H5.99996C5.46952 2 4.96082 2.21071 4.58574 2.58579C4.21067 2.96086 3.99996 3.46957 3.99996 4V8M14 2V6C14 6.53043 14.2107 7.03914 14.5857 7.41421C14.9608 7.78929 15.4695 8 16 8H20M6.99996 17V22M6.99996 17L11.7 14.2M6.99996 17L2.29996 14.2M2.99996 13.1C2.69178 13.2779 2.43664 13.5348 2.26085 13.8441C2.08507 14.1535 1.995 14.5042 1.99996 14.86V18.1C1.98838 18.4562 2.07219 18.809 2.24273 19.122C2.41327 19.4349 2.66434 19.6966 2.96996 19.88L5.99996 21.7C6.30664 21.8827 6.65663 21.9799 7.01359 21.9817C7.37056 21.9835 7.72149 21.8896 8.02996 21.71L11 19.9C11.3081 19.7221 11.5633 19.4652 11.7391 19.1559C11.9148 18.8465 12.0049 18.4958 12 18.14V14.9C12.0115 14.5438 11.9277 14.191 11.7572 13.878C11.5866 13.5651 11.3356 13.3034 11.03 13.12L7.99996 11.3C7.69327 11.1173 7.34328 11.0201 6.98632 11.0183C6.62936 11.0165 6.27843 11.1104 5.96996 11.29L2.99996 13.1Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FileBoxIcon.displayName = "FileBoxIcon";
