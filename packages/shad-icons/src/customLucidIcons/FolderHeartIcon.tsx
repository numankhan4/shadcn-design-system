import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const FolderHeartIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9.19997 14.7799L11.78 17.0399C11.9 17.1499 12.09 17.1499 12.21 17.0399L14.79 14.7799C15.46 14.1899 15.55 13.1899 14.99 12.4899C14.43 11.7899 13.41 11.6599 12.7 12.1999L12 12.7399L11.29 12.2099C10.57 11.6699 9.55997 11.7999 8.99997 12.4999C8.43997 13.1899 8.52997 14.1999 9.19997 14.7799Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M22 10.9999V16.9999C22 20.9999 21 21.9999 17 21.9999H7C3 21.9999 2 20.9999 2 16.9999V6.99994C2 2.99994 3 1.99994 7 1.99994H8.5C10 1.99994 10.33 2.43994 10.9 3.19994L12.4 5.19994C12.78 5.69994 13 5.99994 14 5.99994H17C21 5.99994 22 6.99994 22 10.9999Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

FolderHeartIcon.displayName = "FolderHeartIcon";
