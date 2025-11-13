import * as React from 'react';
import { Input } from '../../../../components/ui/Input';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface InputExtendedProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Error message to display below the input */
  error?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Filled variant */
  filled?: boolean;
  /** Pill (rounded) variant */
  pill?: boolean;
}

const sizeClasses = {
  sm: 'h-8 text-sm px-2',
  md: 'h-9 text-base px-3', 
  lg: 'h-11 text-lg px-4',
};

export const InputExtended = React.forwardRef<HTMLInputElement, InputExtendedProps>(
  (props, ref) => {
    const { error, className, size = 'md', filled, pill, ...restProps } = props;
    const hasError = Boolean(error);

    return (
      <div className="w-full">
        <Input
          ref={ref}
          aria-invalid={hasError}
          aria-describedby={hasError ? 'input-error' : undefined}
          className={cn(
            sizeClasses[size],
            filled && 'bg-input/80 hover:bg-input/90 dark:bg-input/20 dark:hover:bg-input/30',
            pill && 'rounded-full',
            hasError && 'border-destructive',
            className
          )}
          {...restProps}
        />
        {hasError && (
          <p 
            id="input-error" 
            className="text-destructive text-sm mt-1"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

InputExtended.displayName = 'InputExtended';

// Usage Examples:
// <InputExtended placeholder="Enter your name" />
// <InputExtended size="lg" filled placeholder="Large filled input" />
// <InputExtended pill placeholder="Rounded input" />
// <InputExtended error="This field is required" />