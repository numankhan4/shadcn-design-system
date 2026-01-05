import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const RadioTowerIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M4.89998 16.1C0.999976 12.2 0.999976 5.80002 4.89998 1.90002M7.79998 4.70002C6.85128 5.683 6.25749 6.95429 6.1126 8.3127C5.9677 9.67111 6.27997 11.0391 6.99998 12.2M12 11C13.1045 11 14 10.1046 14 9.00002C14 7.89545 13.1045 7.00002 12 7.00002C10.8954 7.00002 9.99998 7.89545 9.99998 9.00002C9.99998 10.1046 10.8954 11 12 11ZM12 11L7.99998 22M12 11L16 22M16.2 4.80002C18.2 6.80002 18.46 9.91003 17 12.27M19.1 1.90002C20.027 2.82516 20.7625 3.92405 21.2643 5.13378C21.7661 6.34351 22.0244 7.64034 22.0244 8.95002C22.0244 10.2597 21.7661 11.5565 21.2643 12.7663C20.7625 13.976 20.027 15.0749 19.1 16M9.49998 18H14.5"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

RadioTowerIcon.displayName = "RadioTowerIcon";
