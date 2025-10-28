'use client';

import { Spinner } from '@c4/reactui';

interface InteractiveSpinnerProps {
  className?: string;
  label?: string;
}

export const InteractiveSpinner = ({ className = "size-6", label = "" }: InteractiveSpinnerProps) => (
  <div className="flex items-center gap-2">
    <Spinner className={className} />
    {label && <span>{label}</span>}
  </div>
);