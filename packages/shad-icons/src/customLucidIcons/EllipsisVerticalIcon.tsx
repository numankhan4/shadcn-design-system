import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const EllipsisVerticalIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M12.755 6.01868L12.7511 6.09485C12.7128 6.47319 12.3934 6.76868 12.005 6.76868C11.6166 6.76868 11.2972 6.47319 11.2589 6.09485L11.255 6.01868L11.255 6.005C11.255 5.59079 11.5908 5.255 12.005 5.255C12.4192 5.255 12.755 5.59079 12.755 6.005L12.755 6.01868ZM12.755 12.0118L12.7511 12.088C12.7129 12.4664 12.3935 12.7618 12.005 12.7618C11.6165 12.7618 11.2971 12.4664 11.2589 12.088L11.255 12.0118L11.255 11.9982C11.2551 11.584 11.5908 11.2482 12.005 11.2482C12.4192 11.2482 12.755 11.584 12.755 11.9982L12.755 12.0118ZM12.755 18.005C12.755 18.4192 12.4192 18.755 12.005 18.755C11.5908 18.755 11.255 18.4192 11.255 18.005L11.255 17.9913C11.2551 17.5772 11.5909 17.2413 12.005 17.2413C12.4192 17.2413 12.7549 17.5772 12.755 17.9913L12.755 18.005Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

EllipsisVerticalIcon.displayName = "EllipsisVerticalIcon";
