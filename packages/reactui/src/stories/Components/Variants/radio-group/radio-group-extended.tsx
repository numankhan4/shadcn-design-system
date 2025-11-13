import * as React from 'react';
import { RadioGroup, RadioGroupItem } from '../../../../components/ui/radio-group';
import { Label } from '../../../../components/ui/label';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupExtendedProps {
  /** Radio options */
  options: RadioOption[];
  /** Current selected value */
  value?: string;
  /** Callback when value changes */
  onValueChange?: (value: string) => void;
  /** Error message */
  error?: string;
  /** Layout orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: {
    container: 'gap-2',
    item: 'gap-2',
    label: 'text-sm',
    description: 'text-xs',
  },
  md: {
    container: 'gap-3',
    item: 'gap-2',
    label: 'text-sm',
    description: 'text-sm',
  },
  lg: {
    container: 'gap-4',
    item: 'gap-3',
    label: 'text-base',
    description: 'text-sm',
  },
};

export const RadioGroupExtended: React.FC<RadioGroupExtendedProps> = (props) => {
  const {
    options,
    value,
    onValueChange,
    error,
    orientation = 'vertical',
    size = 'md',
    disabled,
    required,
    className,
  } = props;
  const hasError = Boolean(error);
  const sizeStyles = sizeClasses[size];

  return (
    <div className={cn('space-y-2', className)}>
      <RadioGroup
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        required={required}
        aria-invalid={hasError}
        aria-describedby={hasError ? 'radio-group-error' : undefined}
        className={cn(
          orientation === 'horizontal' ? 'flex flex-wrap gap-4' : 'flex flex-col',
          sizeStyles.container
        )}
      >
        {options.map((option) => (
          <div 
            key={option.value} 
            className={cn('flex items-start', sizeStyles.item)}
          >
            <RadioGroupItem 
              value={option.value} 
              id={option.value}
              disabled={option.disabled || disabled}
              className="mt-1"
            />
            <div className="grid gap-1.5 leading-none">
              <Label 
                htmlFor={option.value}
                className={cn(
                  sizeStyles.label,
                  (option.disabled || disabled) && 'opacity-70 cursor-not-allowed'
                )}
              >
                {option.label}
                {required && <span className="text-destructive ml-1">*</span>}
              </Label>
              {option.description && (
                <p className={cn(
                  'text-muted-foreground', 
                  sizeStyles.description,
                  (option.disabled || disabled) && 'opacity-70'
                )}>
                  {option.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </RadioGroup>

      {hasError && (
        <p 
          id="radio-group-error"
          className="text-destructive text-sm"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  );
};

// Usage Examples:
// <RadioGroupExtended
//   options={[
//     { value: 'option1', label: 'Option 1', description: 'First option' },
//     { value: 'option2', label: 'Option 2', description: 'Second option' },
//   ]}
//   value={selectedValue}
//   onValueChange={setSelectedValue}
// />
//
// <RadioGroupExtended
//   options={radioOptions}
//   value={value}
//   onValueChange={setValue}
//   orientation="horizontal"
//   size="lg"
//   required
//   error="Please select an option"
// />