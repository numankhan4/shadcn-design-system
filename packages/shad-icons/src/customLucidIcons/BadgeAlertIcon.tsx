import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const BadgeAlertIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.7421 2.45385C11.4421 1.86385 12.5721 1.86385 13.2521 2.45385L14.8321 3.80385C15.1321 4.05385 15.7021 4.26385 16.1021 4.26385H17.8021C18.8621 4.26385 19.7321 5.13385 19.7321 6.19385V7.89385C19.7321 8.29385 19.9421 8.85385 20.1921 9.15385L21.5421 10.7339C22.1321 11.4339 22.1321 12.5639 21.5421 13.2439L20.1921 14.8239C19.9421 15.1239 19.7321 15.6839 19.7321 16.0839V17.7839C19.7321 18.8439 18.8621 19.7139 17.8021 19.7139H16.1021C15.7021 19.7139 15.1421 19.9239 14.8421 20.1739L13.2621 21.5239C12.5621 22.1139 11.4321 22.1139 10.7521 21.5239L9.17207 20.1739C8.87207 19.9239 8.30207 19.7139 7.91207 19.7139H6.16207C5.10207 19.7139 4.23207 18.8439 4.23207 17.7839V16.0739C4.23207 15.6839 4.03207 15.1139 3.78207 14.8239L2.43207 13.2339C1.85207 12.5439 1.85207 11.4239 2.43207 10.7339L3.78207 9.14385C4.03207 8.84385 4.23207 8.28385 4.23207 7.89385V6.20385C4.23207 5.14385 5.10207 4.27385 6.16207 4.27385H7.89207C8.29207 4.27385 8.85207 4.06385 9.15207 3.81385L10.7421 2.45385Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.9921 8.13391V12.9639"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M11.9866 16.0039H11.9956"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

BadgeAlertIcon.displayName = "BadgeAlertIcon";
