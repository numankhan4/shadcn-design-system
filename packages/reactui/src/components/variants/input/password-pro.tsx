import * as React from 'react';
import { useState, createContext, useContext } from 'react';
import { Input } from '../../ui/Input';
import { Button } from '../../ui/Button';
import { Label } from '../../ui/label';
import { Eye, EyeOff, Check, X } from '@c4/shad-icons';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Types for password strength
type PasswordStrength = {
  score: number;
  checks: {
    length: boolean;
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    special: boolean;
  };
};

// Context for sharing password state between components
type PasswordProContextValue = {
  value: string;
  onChange: (value: string) => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  strength: PasswordStrength;
};

const PasswordProContext = createContext<PasswordProContextValue | null>(null);

function usePasswordPro() {
  const context = useContext(PasswordProContext);
  if (!context) {
    throw new Error('usePasswordPro must be used within PasswordProGroup');
  }
  return context;
}

// Base props for input
export interface PasswordProInputProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Filled variant */
  filled?: boolean;
  /** Pill (rounded) variant */
  pill?: boolean;
}

export interface PasswordProToggleProps {
  className?: string;
}

export interface PasswordProStrengthProps {
  /** Show detailed checks */
  showChecks?: boolean;
  className?: string;
}

export interface PasswordProGroupProps {
  /** Current password value */
  value: string;
  /** Callback when password changes */
  onChange: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

const sizeClasses = {
  sm: 'h-8 text-sm px-2',
  md: 'h-9 text-base px-3', 
  lg: 'h-11 text-lg px-4',
};

const getPasswordStrength = (password: string): PasswordStrength => {
  let score = 0;
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    numbers: /\d/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  Object.values(checks).forEach(check => {
    if (check) score++;
  });

  return { score, checks };
};

const getStrengthLabel = (score: number) => {
  if (score < 2) return { label: 'Weak', color: 'text-red-500' };
  if (score < 4) return { label: 'Medium', color: 'text-yellow-500' };
  return { label: 'Strong', color: 'text-green-500' };
};

// Group component that provides context
export const PasswordProGroup = React.forwardRef<HTMLDivElement, PasswordProGroupProps>(
  ({ value, onChange, children, className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const strength = getPasswordStrength(value);
    
    const contextValue: PasswordProContextValue = {
      value,
      onChange,
      showPassword,
      setShowPassword,
      strength,
    };

    return (
      <PasswordProContext.Provider value={contextValue}>
        <div ref={ref} className={cn('relative', className)} {...props}>
          {children}
        </div>
      </PasswordProContext.Provider>
    );
  }
);
PasswordProGroup.displayName = 'PasswordProGroup';

// Input component
export const PasswordProInput = React.forwardRef<HTMLInputElement, PasswordProInputProps>(
  ({ size = 'md', filled, pill, className, onChange, ...props }, ref) => {
    const { value, showPassword, onChange: contextOnChange } = usePasswordPro();
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      contextOnChange(newValue);
      if (onChange) {
        onChange(e);
      }
    };
    
    return (
      <Input
        ref={ref}
        type={showPassword ? 'text' : 'password'}
        value={value}
        onChange={handleChange}
        className={cn(
          sizeClasses[size],
          filled && 'bg-input/80 hover:bg-input/90 dark:bg-input/20 dark:hover:bg-input/30',
          pill && 'rounded-full',
          'pr-10', // Space for toggle button
          className
        )}
        {...props}
      />
    );
  }
);
PasswordProInput.displayName = 'PasswordProInput';

// Toggle visibility button
export const PasswordProToggle = React.forwardRef<HTMLButtonElement, PasswordProToggleProps>(
  ({ className, ...props }, ref) => {
    const { showPassword, setShowPassword } = usePasswordPro();
    
    return (
      <Button
        ref={ref}
        type="button"
        variant="ghost"
        size="sm"
        className={cn(
          'absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent',
          className
        )}
        onClick={() => setShowPassword(!showPassword)}
        aria-label={showPassword ? 'Hide password' : 'Show password'}
        {...props}
      >
        {showPassword ? (
          <EyeOff className="h-4 w-4" />
        ) : (
          <Eye className="h-4 w-4" />
        )}
      </Button>
    );
  }
);
PasswordProToggle.displayName = 'PasswordProToggle';

// Strength meter component
export const PasswordProStrength = React.forwardRef<HTMLDivElement, PasswordProStrengthProps>(
  ({ showChecks = true, className, ...props }, ref) => {
    const { value, strength } = usePasswordPro();
    
    if (!value) return null;
    
    const strengthInfo = getStrengthLabel(strength.score);
    
    return (
      <div ref={ref} className={cn('space-y-2', className)} {...props}>
        {/* Strength bar */}
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className={cn(
                "h-2 rounded-full transition-all",
                strength.score < 2 && "bg-red-500 w-1/3",
                strength.score >= 2 && strength.score < 4 && "bg-yellow-500 w-2/3",
                strength.score >= 4 && "bg-green-500 w-full"
              )}
            />
          </div>
          <span className={cn("text-sm font-medium", strengthInfo.color)}>
            {strengthInfo.label}
          </span>
        </div>
        
        {/* Detailed checks */}
        {showChecks && (
          <div className="grid grid-cols-2 gap-2 text-xs">
            {Object.entries(strength.checks).map(([key, passed]) => (
              <div key={key} className="flex items-center gap-1">
                {passed ? (
                  <Check className="h-3 w-3 text-green-500" />
                ) : (
                  <X className="h-3 w-3 text-gray-400" />
                )}
                <span className={passed ? 'text-green-600' : 'text-gray-500'}>
                  {key === 'length' && '8+ characters'}
                  {key === 'uppercase' && 'Uppercase'}
                  {key === 'lowercase' && 'Lowercase'}
                  {key === 'numbers' && 'Numbers'}
                  {key === 'special' && 'Special chars'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
);
PasswordProStrength.displayName = 'PasswordProStrength';

// Convenience component for backward compatibility
export interface PasswordProProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Label text */
  label?: string;
  /** Show password strength meter */
  showStrength?: boolean;
  /** Error message to display below the input */
  error?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Filled variant */
  filled?: boolean;
  /** Pill (rounded) variant */
  pill?: boolean;
  /** Default value for uncontrolled mode */
  defaultValue?: string;
}

export const PasswordPro = React.forwardRef<HTMLInputElement, PasswordProProps>(
  ({ 
    label,
    showStrength,
    error, 
    className, 
    size = 'md', 
    filled, 
    pill, 
    value,
    defaultValue = '',
    onChange,
    ...props 
  }, ref) => {
    const [internalValue, setInternalValue] = useState(defaultValue);
    
    // Determine if this is controlled or uncontrolled
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      
      // Update internal state if uncontrolled
      if (!isControlled) {
        setInternalValue(newValue);
      }
      
      // Call external onChange if provided
      if (onChange) {
        onChange(e);
      }
    };
    
    const hasError = Boolean(error);
    
    return (
      <div className="w-full space-y-2">
        {label && <Label>{label}</Label>}
        
        <PasswordProGroup
          value={String(currentValue || '')}
          onChange={(newValue) => {
            const syntheticEvent = {
              target: { value: newValue },
              currentTarget: { value: newValue }
            } as React.ChangeEvent<HTMLInputElement>;
            handleChange(syntheticEvent);
          }}
        >
          <PasswordProInput
            ref={ref}
            size={size}
            filled={filled}
            pill={pill}
            aria-invalid={hasError}
            aria-describedby={hasError ? 'password-error' : undefined}
            className={cn(
              hasError && 'border-destructive',
              className
            )}
            onChange={handleChange}
            {...props}
          />
          <PasswordProToggle />
          {showStrength && <PasswordProStrength />}
        </PasswordProGroup>

        {hasError && (
          <p 
            id="password-error" 
            className="text-destructive text-sm"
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

PasswordPro.displayName = 'PasswordPro';

// Usage Examples:
// Composite Pattern (Recommended):
// <Field>
//   <FieldLabel>Password</FieldLabel>
//   <PasswordProGroup value={password} onChange={setPassword}>
//     <PasswordProInput placeholder="Enter password" />
//     <PasswordProToggle />
//   </PasswordProGroup>
//   <PasswordProStrength />
//   <FieldDescription>Must be at least 8 characters</FieldDescription>
// </Field>
//
// Convenience Pattern (Backward compatibility):
// <PasswordPro label="Password" showStrength value={password} onChange={handleChange} />
