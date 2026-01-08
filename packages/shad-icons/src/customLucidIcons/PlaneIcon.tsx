import React, { forwardRef } from 'react';
import { LucideProps } from 'lucide-react';

export const PlaneIcon = forwardRef<SVGSVGElement, LucideProps>(({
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
      <path d="M9.12374 21.5963L11.4537 19.6363C11.8037 19.3363 12.3837 19.3363 12.7337 19.6363L15.0637 21.5963C15.6037 21.8663 16.2637 21.5963 16.4637 21.0163L16.9037 19.6863C17.0137 19.3663 16.9037 18.8963 16.6637 18.6563L14.3937 16.3763C14.2237 16.2163 14.0937 15.8963 14.0937 15.6663V12.8163C14.0937 12.3963 14.4037 12.1963 14.7937 12.3563L19.7037 14.4763C20.4737 14.8063 21.1037 14.3963 21.1037 13.5563V12.2663C21.1037 11.5963 20.6037 10.8263 19.9837 10.5663L14.3937 8.15626C14.2337 8.08626 14.0937 7.87626 14.0937 7.69626V4.69626C14.0937 3.75626 13.4037 2.64626 12.5637 2.21626C12.2637 2.06626 11.9137 2.06626 11.6137 2.21626C10.7737 2.64626 10.0837 3.76626 10.0837 4.70626V7.70626C10.0837 7.88626 9.94374 8.09626 9.78374 8.16626L4.20374 10.5763C3.58374 10.8263 3.08374 11.5963 3.08374 12.2663V13.5563C3.08374 14.3963 3.71374 14.8063 4.48374 14.4763L9.39374 12.3563C9.77374 12.1863 10.0937 12.3963 10.0937 12.8163V15.6663C10.0937 15.8963 9.96374 16.2163 9.80374 16.3763L7.53374 18.6563C7.29374 18.8963 7.18374 19.3563 7.29374 19.6863L7.73374 21.0163C7.91374 21.5963 8.57374 21.8763 9.12374 21.5963Z"  stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" vectorEffect={absoluteStrokeWidth ? 'non-scaling-stroke' : undefined} />
    </svg>
  );
});

PlaneIcon.displayName = "PlaneIcon";
