import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FileChartPieIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M13.9999 2V6C13.9999 6.53043 14.2107 7.03914 14.5857 7.41421C14.9608 7.78929 15.4695 8 15.9999 8H19.9999M15.9999 22H17.9999C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7892 21.0391 19.9999 20.5304 19.9999 20V7L14.9999 2H5.99995C5.46952 2 4.96081 2.21071 4.58574 2.58579C4.21066 2.96086 3.99995 3.46957 3.99995 4V7.5M4.01695 11.512C3.40532 12.0548 2.9111 12.7169 2.56464 13.4576C2.21818 14.1983 2.02679 15.002 2.00222 15.8194C1.97765 16.6368 2.12043 17.4506 2.42178 18.2108C2.72313 18.9709 3.17669 19.6615 3.75462 20.2401C4.33254 20.8186 5.02263 21.2729 5.7825 21.5751C6.54238 21.8772 7.35599 22.0209 8.1734 21.9972C8.9908 21.9735 9.79472 21.7829 10.5358 21.4372C11.2769 21.0916 11.9395 20.5981 12.4829 19.987M8.99995 16C8.73473 16 8.48038 15.8946 8.29284 15.7071C8.10531 15.5196 7.99995 15.2652 7.99995 15V11C7.99995 10.448 8.44995 9.992 8.99495 10.083C10.2253 10.2899 11.3605 10.8751 12.2427 11.7573C13.1248 12.6395 13.7101 13.7747 13.9169 15.005C14.0079 15.549 13.5519 16 12.9999 16H8.99995Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FileChartPieIcon.displayName = "FileChartPieIcon";
