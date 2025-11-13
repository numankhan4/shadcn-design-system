import * as React from 'react';
import { useState } from 'react';
import { Input } from '../../../../components/ui/Input';
import { Button } from '../../../../components/ui/Button';
import { Label } from '../../../../components/ui/label';
import { Eye, EyeOff, Check, X } from '@c4/shad-icons';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface PasswordExtendedProps 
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

const sizeClasses = {
  sm: 'h-8 text-sm px-2',
  md: 'h-9 text-base px-3', 
  lg: 'h-11 text-lg px-4',
};

const getPasswordStrength = (password: string) => {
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

export const PasswordExtended = React.forwardRef<HTMLInputElement, PasswordExtendedProps>(
  (props, ref) => {
    const { 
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
      ...restProps 
    } = props;
    const [showPassword, setShowPassword] = useState(false);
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
    const password = String(currentValue || '');
    const { score, checks } = getPasswordStrength(password);
    const strength = getStrengthLabel(score);

    return (
      <div className="w-full space-y-2">
        {label && <Label>{label}</Label>}
        
        <div className="relative">
          <Input
            ref={ref}
            type={showPassword ? 'text' : 'password'}
            value={currentValue}
            onChange={handleChange}
            aria-invalid={hasError}
            aria-describedby={hasError ? 'password-error' : undefined}
            className={cn(
              sizeClasses[size],
              filled && 'bg-input/80 hover:bg-input/90 dark:bg-input/20 dark:hover:bg-input/30',
              pill && 'rounded-full',
              hasError && 'border-destructive',
              'pr-10',
              className
            )}
            {...restProps}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </Button>
        </div>

        {showStrength && password && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div 
                  className={cn(
                    "h-2 rounded-full transition-all",
                    score < 2 && "bg-red-500 w-1/3",
                    score >= 2 && score < 4 && "bg-yellow-500 w-2/3",
                    score >= 4 && "bg-green-500 w-full"
                  )}
                />
              </div>
              <span className={cn("text-sm font-medium", strength.color)}>
                {strength.label}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-xs">
              {Object.entries(checks).map(([key, passed]) => (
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
          </div>
        )}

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

PasswordExtended.displayName = 'PasswordExtended';

// Usage Examples:
// Uncontrolled (manages its own state):
// <PasswordExtended placeholder="Enter your password" />
// <PasswordExtended label="Password" showStrength />
// <PasswordExtended size="lg" filled showStrength defaultValue="initial" />
//
// Controlled (parent manages state):
// const [password, setPassword] = useState('');
// <PasswordExtended value={password} onChange={(e) => setPassword(e.target.value)} showStrength />
// <PasswordExtended error="Password is required" value={password} onChange={handleChange} />