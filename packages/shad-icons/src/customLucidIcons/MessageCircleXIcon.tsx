import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const MessageCircleXIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M21.5039 7.92609V13.9261C21.5039 15.4261 21.0039 16.6761 20.1239 17.5561C19.2539 18.4261 18.0039 18.9261 16.5039 18.9261V21.0561C16.5039 21.8561 15.6139 22.3361 14.9539 21.8961L10.5039 18.9261H8.38391C8.46391 18.6261 8.50391 18.3161 8.50391 17.9961C8.50391 16.9761 8.11391 16.0361 7.47391 15.3261C6.75391 14.5061 5.68391 13.9961 4.50391 13.9961C3.38391 13.9961 2.36391 14.4561 1.63391 15.2061C1.54391 14.8061 1.50391 14.3761 1.50391 13.9261V7.92609C1.50391 4.92609 3.50391 2.92609 6.50391 2.92609H16.5039C19.5039 2.92609 21.5039 4.92609 21.5039 7.92609Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8.50391 17.9961C8.50391 18.3161 8.46391 18.6261 8.38391 18.9261C8.29391 19.3261 8.13392 19.7161 7.92392 20.0561C7.23392 21.2161 5.96391 21.9961 4.50391 21.9961C3.47391 21.9961 2.5439 21.6061 1.8439 20.9661C1.5439 20.7061 1.28389 20.3961 1.08389 20.0561C0.713893 19.4561 0.503906 18.7461 0.503906 17.9961C0.503906 16.9161 0.933911 15.9261 1.63391 15.2061C2.36391 14.4561 3.38391 13.9961 4.50391 13.9961C5.68391 13.9961 6.75391 14.5061 7.47391 15.3261C8.11391 16.0361 8.50391 16.9761 8.50391 17.9961Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.57385 19.0361L3.45386 16.9261"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M5.55383 16.9561L3.43384 19.0661"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
      <path d="M8.00391 10.9961H15.0039"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

MessageCircleXIcon.displayName = "MessageCircleXIcon";
