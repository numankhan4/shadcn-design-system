import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const HistoryIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6.28181 6.72066C6.99519 6.15888 7.82537 5.6477 8.81106 5.25781C13.2653 3.49597 18.3004 5.67684 20.0622 10.1311C21.8241 14.5853 19.6432 19.6204 15.189 21.3822C10.7348 23.1441 5.69966 20.9632 3.93781 16.509C3.2831 14.8538 3.17467 13.1115 3.52259 11.4899"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6.09827 2.8546C6.26174 2.47404 6.70304 2.29761 7.08362 2.46104C7.46366 2.62457 7.63911 3.06513 7.4762 3.44542L6.06116 6.73839L9.2467 7.79503C9.63966 7.92544 9.85252 8.3502 9.72229 8.74327C9.59181 9.13594 9.1679 9.3488 8.77502 9.21886L4.81409 7.90636C4.80071 7.90192 4.78798 7.89584 4.77502 7.89073C4.76836 7.88809 4.76115 7.88674 4.75452 7.8839C4.7532 7.88333 4.75192 7.88251 4.75061 7.88194C4.73718 7.87611 4.72448 7.86895 4.71155 7.86241C4.66952 7.84113 4.63158 7.81502 4.59534 7.78722C4.57204 7.76933 4.54976 7.75087 4.52893 7.73058C4.51296 7.71503 4.49842 7.69854 4.48401 7.68175C4.46899 7.66425 4.45434 7.64677 4.44104 7.62804C4.4258 7.60656 4.41191 7.5845 4.39905 7.56163C4.38787 7.54178 4.37713 7.52187 4.3678 7.50108C4.35836 7.48005 4.35086 7.45843 4.34338 7.43663C4.33511 7.41251 4.3277 7.38831 4.3219 7.36339C4.31663 7.34078 4.31236 7.31811 4.3092 7.29503C4.30576 7.26979 4.30321 7.24453 4.30237 7.21886C4.30158 7.19543 4.30288 7.17213 4.30432 7.14854C4.3062 7.11838 4.30746 7.08798 4.31311 7.05772C4.32308 7.00414 4.33858 6.95072 4.36096 6.89854L6.09827 2.8546Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.5 9.5V13.6437C11.5 13.9568 11.5 14.1133 11.5432 14.2554C11.5814 14.3812 11.644 14.4982 11.7275 14.5998C11.8217 14.7145 11.952 14.8013 12.2125 14.975L14.5 16.5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

HistoryIcon.displayName = "HistoryIcon";
