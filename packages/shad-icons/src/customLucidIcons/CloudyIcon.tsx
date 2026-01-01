import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const CloudyIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M22 10C22 9.20435 21.684 8.44129 21.1214 7.87868C20.5587 7.31607 19.7957 7 19 7H16.793C16.4538 5.80633 15.721 4.76239 14.7136 4.03772C13.7062 3.31306 12.4835 2.95022 11.2439 3.00813C10.0043 3.06605 8.82065 3.54131 7.88523 4.35675C6.94981 5.17218 6.31752 6.27989 6.09104 7.5M17.5 21H9.00004C7.7019 20.9997 6.42943 20.6384 5.32481 19.9565C4.2202 19.2746 3.32696 18.2989 2.74491 17.1386C2.16286 15.9783 1.91493 14.6789 2.02883 13.3858C2.14273 12.0927 2.61397 10.8567 3.38988 9.81598C4.1658 8.77525 5.21583 7.97079 6.42264 7.49248C7.62944 7.01418 8.94548 6.88087 10.2237 7.10746C11.5019 7.33405 12.6919 7.91161 13.6608 8.7756C14.6296 9.63959 15.3391 10.756 15.71 12H17.5C18.091 12 18.6761 12.1164 19.2221 12.3425C19.7681 12.5687 20.2642 12.9002 20.682 13.318C21.0999 13.7359 21.4313 14.232 21.6575 14.7779C21.8836 15.3239 22 15.909 22 16.5C22 17.0909 21.8836 17.6761 21.6575 18.2221C21.4313 18.768 21.0999 19.2641 20.682 19.682C20.2642 20.0998 19.7681 20.4313 19.2221 20.6575C18.6761 20.8836 18.091 21 17.5 21Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

CloudyIcon.displayName = "CloudyIcon";
