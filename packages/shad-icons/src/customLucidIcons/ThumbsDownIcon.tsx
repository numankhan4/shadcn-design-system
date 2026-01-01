import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const ThumbsDownIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M7.56494 18.35L10.6649 20.75C11.0649 21.15 11.9649 21.35 12.5649 21.35H16.3649C17.5649 21.35 18.8649 20.45 19.1649 19.25L21.5649 11.95C22.0649 10.55 21.1649 9.34997 19.6649 9.34997H15.6649C15.0649 9.34997 14.5649 8.84997 14.6649 8.14997L15.1649 4.94997C15.3649 4.04997 14.7649 3.04997 13.8649 2.74997C13.0649 2.44997 12.0649 2.84997 11.6649 3.44997L7.56494 9.54997"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M2.46497 18.35V8.55002C2.46497 7.15002 3.06497 6.65002 4.46497 6.65002H5.46497C6.86497 6.65002 7.46497 7.15002 7.46497 8.55002V18.35C7.46497 19.75 6.86497 20.25 5.46497 20.25H4.46497C3.06497 20.25 2.46497 19.75 2.46497 18.35Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

ThumbsDownIcon.displayName = "ThumbsDownIcon";
