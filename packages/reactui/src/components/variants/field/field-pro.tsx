import * as React from 'react';
import { Label } from '../../ui/label';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface FieldProProps {
  /** Label text */
  label?: string;
  /** Description text shown below the label */
  description?: string;
  /** Error message */
  error?: string;
  /** Help text (shown when no error) */
  hint?: string;
  /** Required field indicator */
  required?: boolean;
  /** Size variant for text sizing */
  size?: 'sm' | 'md' | 'lg';
  /** Layout orientation */
  orientation?: 'vertical' | 'horizontal';
  /** Child components (input, select, etc.) */
  children: React.ReactNode;
  /** Additional className for the field wrapper */
  className?: string;
  /** Whether field is disabled */
  disabled?: boolean;
}

const sizeClasses = {
  sm: {
    label: 'text-xs font-medium',
    description: 'text-xs',
    error: 'text-xs', 
    hint: 'text-xs',
    gap: 'gap-1.5',
  },
  md: {
    label: 'text-sm font-medium',
    description: 'text-sm',
    error: 'text-sm',
    hint: 'text-sm',
    gap: 'gap-2',
  },
  lg: {
    label: 'text-base font-medium',
    description: 'text-sm', 
    error: 'text-sm',
    hint: 'text-sm',
    gap: 'gap-3',
  },
};

export const FieldPro: React.FC<FieldProProps> = ({
  label,
  description,
  error,
  hint,
  required,
  size = 'md',
  orientation = 'vertical',
  children,
  className,
  disabled,
  ...props
}) => {
  const hasError = Boolean(error);
  const sizeStyles = sizeClasses[size];
  const fieldId = React.useId();

  return (
    <div
      className={cn(
        'w-full',
        sizeStyles.gap,
        orientation === 'vertical' ? 'flex flex-col' : 'flex flex-row items-start',
        orientation === 'horizontal' && '[&>[data-slot=field-label]]:min-w-[120px] [&>[data-slot=field-label]]:pt-2',
        disabled && 'opacity-60',
        className
      )}
      {...props}
    >
      {label && (
        <div data-slot="field-label" className="flex flex-col gap-1">
          <Label 
            htmlFor={fieldId}
            className={cn(
              sizeStyles.label,
              hasError && 'text-destructive',
              disabled && 'cursor-not-allowed'
            )}
          >
            {label}
            {required && <span className="text-destructive ml-1" aria-label="required">*</span>}
          </Label>
          {description && (
            <p className={cn('text-muted-foreground', sizeStyles.description)}>
              {description}
            </p>
          )}
        </div>
      )}
      
      <div className={cn('flex flex-col', orientation === 'horizontal' ? 'flex-1' : 'w-full')}>
        <div className="relative">
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              return React.cloneElement(child, {
                id: fieldId,
                'aria-invalid': hasError ? true : undefined,
                'aria-describedby': hasError ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined,
                disabled: disabled || (child.props as any)?.disabled,
              } as any);
            }
            return child;
          })}
        </div>
        
        {(error || hint) && (
          <div className={cn('mt-1.5', sizeStyles.gap)}>
            {error && (
              <p 
                id={`${fieldId}-error`}
                className={cn('text-destructive', sizeStyles.error)}
                role="alert"
                aria-live="polite"
              >
                {error}
              </p>
            )}
            {hint && !error && (
              <p 
                id={`${fieldId}-hint`}
                className={cn('text-muted-foreground', sizeStyles.hint)}
              >
                {hint}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

FieldPro.displayName = "FieldPro";

// Usage Examples:
// <FieldPro label="Email" required>
//   <Input type="email" placeholder="Enter your email" />
// </FieldPro>
// 
// <FieldPro 
//   label="Password" 
//   description="Must be at least 8 characters"
//   error="Password is too short"
//   required
//   orientation="horizontal"
// >
//   <Input type="password" />
// </FieldPro>
