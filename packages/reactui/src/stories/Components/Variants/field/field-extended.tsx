import * as React from 'react';
import { Label } from '../../../../components/ui/label';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface FieldExtendedProps {
  /** Label text */
  label?: string;
  /** Description text shown below the label */
  description?: string;
  /** Error message */
  error?: string;
  /** Help text */
  hint?: string;
  /** Required field indicator */
  required?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Child components (input, select, etc.) */
  children: React.ReactNode;
  className?: string;
}

const sizeClasses = {
  sm: {
    container: 'gap-1.5',
    label: 'text-xs font-medium',
    description: 'text-xs',
    error: 'text-xs',
    hint: 'text-xs',
  },
  md: {
    container: 'gap-2',
    label: 'text-sm font-medium',
    description: 'text-sm',
    error: 'text-sm',
    hint: 'text-sm',
  },
  lg: {
    container: 'gap-3',
    label: 'text-base font-medium',
    description: 'text-sm',
    error: 'text-sm',
    hint: 'text-sm',
  },
};

export const FieldExtended: React.FC<FieldExtendedProps> = (props) => {
  const {
    label,
    description,
    error,
    hint,
    required,
    size = 'md',
    children,
    className,
  } = props;
  const hasError = Boolean(error);
  const sizeStyles = sizeClasses[size];

  return (
    <div className={cn('flex flex-col', sizeStyles.container, className)}>
      {label && (
        <div className="flex flex-col gap-1">
          <Label className={cn(sizeStyles.label)}>
            {label}
            {required && <span className="text-destructive ml-1">*</span>}
          </Label>
          {description && (
            <p className={cn('text-muted-foreground', sizeStyles.description)}>
              {description}
            </p>
          )}
        </div>
      )}
      
      <div className="relative">
        {children}
      </div>
      
      {(error || hint) && (
        <div className="space-y-1">
          {error && (
            <p 
              className={cn('text-destructive', sizeStyles.error)}
              role="alert"
              aria-live="polite"
            >
              {error}
            </p>
          )}
          {hint && !error && (
            <p className={cn('text-muted-foreground', sizeStyles.hint)}>
              {hint}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

// Usage Examples:
// <FieldExtended label="Email" required>
//   <Input type="email" placeholder="Enter your email" />
// </FieldExtended>
// 
// <FieldExtended 
//   label="Password" 
//   description="Must be at least 8 characters"
//   error="Password is too short"
//   required
// >
//   <Input type="password" />
// </FieldExtended>