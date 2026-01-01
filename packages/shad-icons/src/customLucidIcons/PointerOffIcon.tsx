import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PointerOffIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9.99998 4.5V4C9.9999 3.70261 9.9335 3.40898 9.80562 3.14049C9.67774 2.872 9.49159 2.63541 9.26073 2.44794C9.02987 2.26047 8.7601 2.12685 8.47108 2.0568C8.18206 1.98675 7.88105 1.98204 7.58998 2.043M13.9 8.4C13.8063 8.10041 13.6434 7.82708 13.4246 7.6021C13.2057 7.37713 12.9369 7.20684 12.64 7.105M21.7 16.2C21.9018 15.4842 22.0027 14.7437 22 14V11C22 10.4696 21.7893 9.96086 21.4142 9.58579C21.0391 9.21071 20.5304 9 20 9C19.4695 9 18.9608 9.21071 18.5858 9.58579C18.2107 9.96086 18 10.4696 18 11V10C17.9998 9.57597 17.8648 9.16297 17.6146 8.82065C17.3644 8.47833 17.0118 8.2244 16.6078 8.09553C16.2038 7.96665 15.7694 7.96951 15.3671 8.10369C14.9649 8.23786 14.6157 8.49641 14.37 8.842M6.99998 15L5.19998 13.2C4.81542 12.859 4.31436 12.6792 3.80076 12.6978C3.28715 12.7164 2.80043 12.9321 2.44154 13.2999C2.08266 13.6678 1.87918 14.1597 1.8733 14.6736C1.86742 15.1876 2.05961 15.684 2.40998 16.06L5.99998 19.7C6.77703 20.4907 7.71486 21.1053 8.75002 21.5021C9.78518 21.8989 10.8935 22.0687 12 22H14C15.0506 22 16.0909 21.7931 17.0615 21.3911C18.0321 20.9891 18.9141 20.3999 19.657 19.657M5.99998 6V14M1.99998 2L22 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PointerOffIcon.displayName = "PointerOffIcon";
