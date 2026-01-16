import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const NfcIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M6 8.32C6.6392 9.44114 6.97535 10.7094 6.97535 12C6.97535 13.2906 6.6392 14.5589 6 15.68M9.46 6.21C10.4591 7.97619 10.9841 9.97083 10.9841 12C10.9841 14.0292 10.4591 16.0238 9.46 17.79M12.91 4.1C14.2876 6.50463 15.0132 9.22739 15.0149 11.9987C15.0167 14.77 14.2945 17.4936 12.92 19.9M16.37 2C18.1099 5.04561 19.025 8.49246 19.025 12C19.025 15.5075 18.1099 18.9544 16.37 22"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

NfcIcon.displayName = "NfcIcon";
