import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const WandSparklesIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M3.50214 20.5014C4.33214 21.3314 5.67214 21.3314 6.50214 20.5014L19.5021 7.50141C20.3321 6.67141 20.3321 5.33141 19.5021 4.50141C18.6721 3.67141 17.3321 3.67141 16.5021 4.50141L3.50214 17.5014C2.67214 18.3314 2.67214 19.6714 3.50214 20.5014Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M18.0122 8.99146L15.0122 5.99146"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8.5022 2.44146L10.0022 2.00146L9.5622 3.50146L10.0022 5.00146L8.5022 4.56146L7.0022 5.00146L7.4422 3.50146L7.0022 2.00146L8.5022 2.44146Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M4.5022 8.44146L6.0022 8.00146L5.5622 9.50146L6.0022 11.0015L4.5022 10.5615L3.0022 11.0015L3.4422 9.50146L3.0022 8.00146L4.5022 8.44146Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M19.5022 13.4415L21.0022 13.0015L20.5622 14.5015L21.0022 16.0015L19.5022 15.5615L18.0022 16.0015L18.4422 14.5015L18.0022 13.0015L19.5022 13.4415Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

WandSparklesIcon.displayName = "WandSparklesIcon";
