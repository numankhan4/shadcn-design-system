import * as React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface SelectExtendedProps {
  /** Select options */
  options: SelectOption[];
  /** Current selected value */
  value?: string;
  /** Callback when value changes */
  onValueChange?: (value: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Error message */
  error?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  /** Multiple selection */
  multiple?: boolean;
  /** Search/filter functionality */
  searchable?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'h-8 text-sm px-2',
  md: 'h-9 text-base px-3',
  lg: 'h-11 text-lg px-4',
};

export const SelectExtended: React.FC<SelectExtendedProps> = (props) => {
  const {
    options,
    value,
    onValueChange,
    placeholder = "Select an option...",
    error,
    size = 'md',
    disabled,
    required,
    className,
  } = props;
  const hasError = Boolean(error);

  return (
    <div className="w-full space-y-2">
      <Select
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        required={required}
      >
        <SelectTrigger 
          className={cn(
            sizeClasses[size],
            hasError && 'border-destructive',
            className
          )}
          aria-invalid={hasError}
          aria-describedby={hasError ? 'select-error' : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem 
              key={option.value} 
              value={option.value}
              disabled={option.disabled}
              className="flex flex-col items-start"
            >
              <div>
                <div className="font-medium">{option.label}</div>
                {option.description && (
                  <div className="text-sm text-muted-foreground">
                    {option.description}
                  </div>
                )}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasError && (
        <p 
          id="select-error"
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
// <SelectExtended
//   options={[
//     { value: 'option1', label: 'Option 1', description: 'First option' },
//     { value: 'option2', label: 'Option 2', description: 'Second option' },
//   ]}
//   value={selectedValue}
//   onValueChange={setSelectedValue}
//   placeholder="Choose an option"
// />
//
// <SelectExtended
//   options={selectOptions}
//   value={value}
//   onValueChange={setValue}
//   size="lg"
//   required
//   error="Please select an option"
// />