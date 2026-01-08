import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PentagonIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M10.1201 2.83172L3.19007 8.3817C2.41007 9.0017 1.91007 10.3117 2.08007 11.2917L3.41007 19.2517C3.65007 20.6717 5.01006 21.8217 6.45006 21.8217H17.6501C19.0801 21.8217 20.4501 20.6617 20.6901 19.2517L22.0201 11.2917C22.1801 10.3117 21.6801 9.0017 20.9101 8.3817L13.9801 2.84173C12.9101 1.98173 11.1801 1.98172 10.1201 2.83172Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PentagonIcon.displayName = "PentagonIcon";
