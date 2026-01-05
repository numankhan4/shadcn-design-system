import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const SectionIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M16 5C16 4.20435 15.5786 3.44129 14.8284 2.87868C14.0783 2.31607 13.0609 2 12 2C10.9391 2 9.92172 2.31607 9.17157 2.87868C8.42143 3.44129 8 4.20435 8 5C8 9 16 8 16 12M16 12C16 12.7956 15.5786 13.5587 14.8284 14.1213C14.0783 14.6839 13.0609 15 12 15C10.9391 15 9.92172 14.6839 9.17157 14.1213C8.42143 13.5587 8 12.7956 8 12M16 12C16 11.2044 15.5786 10.4413 14.8284 9.87868C14.0783 9.31607 13.0609 9 12 9C10.9391 9 9.92172 9.31607 9.17157 9.87868C8.42143 10.4413 8 11.2044 8 12M8 12C8 16 16 15 16 19C16 19.7956 15.5786 20.5587 14.8284 21.1213C14.0783 21.6839 13.0609 22 12 22C10.9391 22 9.92172 21.6839 9.17157 21.1213C8.42143 20.5587 8 19.7956 8 19"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

SectionIcon.displayName = "SectionIcon";
