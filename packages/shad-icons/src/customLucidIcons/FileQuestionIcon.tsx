import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FileQuestionIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12 17H12.01M9.1 9C9.33998 8.33863 9.80477 7.78264 10.4131 7.42923C11.0215 7.07582 11.7347 6.94746 12.4281 7.0666C13.1215 7.18574 13.751 7.5448 14.2065 8.08101C14.662 8.61721 14.9145 9.29646 14.92 10C14.92 12 11.92 13 11.92 13M15 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V7L15 2Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FileQuestionIcon.displayName = "FileQuestionIcon";
