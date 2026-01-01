import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const GavelIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M20.4493 18.0707L15.4993 13.1207"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M15.4993 13.1207L11.9593 16.6607C11.1793 17.4407 9.90933 17.4407 9.12933 16.6607L4.88932 12.4207C4.10932 11.6407 4.10932 10.3707 4.88932 9.59068L11.9593 2.52067C12.7393 1.74067 14.0093 1.74067 14.7893 2.52067L19.0293 6.76069C19.8093 7.54069 19.8093 8.81068 19.0293 9.59068L15.4993 13.1207Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M2.43933 20.5607H8.43933"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M6.99927 7.48068L14.0693 14.5507"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

GavelIcon.displayName = "GavelIcon";
