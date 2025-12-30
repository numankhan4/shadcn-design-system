import * as React from 'react';
import { useState } from 'react';
import { Input } from '@c4/reactui/components/ui/Input';
import { Button } from '@c4/reactui/components/ui/Button';
import { Eye, EyeOff, Check, X } from '@c4/shad-icons';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Base input props interface
export interface PasswordProInputProps 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Filled variant */
  filled?: boolean;
  /** Pill (rounded) variant */
  pill?: boolean;
  /** Error state */
  error?: boolean;
}

// Strength meter props
export interface PasswordProStrengthProps {
  /** Password value to evaluate */
  value: string;
  /** Additional class names */
  className?: string;
}

// Requirements list props
export interface PasswordProRequirementsProps {
  /** Password value to evaluate */
  value: string;
  /** Additional class names */
  className?: string;
  variant?: 'box' | string;
}

// Convenience wrapper props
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
  /** Variant for layout: 'box' (default) or 'plain' */
  variant?: 'box' | 'plain';
}

const sizeClasses = {
  sm: 'h-8 text-sm px-2',
  md: 'h-9 text-base px-3', 
  lg: 'h-11 text-lg px-4',
};


const passwordRequirements = [
  { key: 'length', label: 'At least 12 characters', test: (pw: string) => pw.length >= 12 },
  { key: 'lowercase', label: 'At least 1 lowercase letter', test: (pw: string) => /[a-z]/.test(pw) },
  { key: 'uppercase', label: 'At least 1 uppercase letter', test: (pw: string) => /[A-Z]/.test(pw) },
  { key: 'number', label: 'At least 1 number', test: (pw: string) => /\d/.test(pw) },
  { key: 'special', label: 'At least 1 special character', test: (pw: string) => /[!@#$%^&*(),.?":{}|<>]/.test(pw) },
];

function getPasswordStrength(password: string) {
  const checks = Object.fromEntries(passwordRequirements.map(req => [req.key, req.test(password)]));
  // Find the first unmet requirement index for bar coloring
  const met = passwordRequirements.map(req => req.test(password));
  const firstUnmet = met.indexOf(false);
  const score = met.filter(Boolean).length;
  return { score, checks, met, firstUnmet };
}

// Atomic Components

// Base Password Input with toggle visibility
export const PasswordProInput = React.forwardRef<HTMLInputElement, PasswordProInputProps>(
  ({ size = 'md', filled, pill, error, className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className="relative">
        <Input
          ref={ref}
          type={showPassword ? 'text' : 'password'}
          aria-invalid={error}
          className={cn(
            sizeClasses[size],
            filled && 'bg-input/80 hover:bg-input/90 dark:bg-input/20 dark:hover:bg-input/30',
            pill && 'rounded-full',
            error && 'border-destructive',
            'pr-10',
            '[&::-ms-reveal]:hidden [&::-ms-clear]:hidden [&::-webkit-credentials-auto-fill-button]:hidden',
            className
          )}
          {...props}
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          tabIndex={-1}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Eye className="h-4 w-4 text-muted-foreground" />
          )}
        </Button>
      </div>
    );
  }
);
PasswordProInput.displayName = 'PasswordProInput';

// Strength Meter Component
export const PasswordProStrength = React.forwardRef<HTMLDivElement, PasswordProStrengthProps>(
  ({ value, className }, ref) => {
    const password = String(value || '');
    const { score, firstUnmet } = getPasswordStrength(password);

    // Bar segment coloring logic
    let barColors = Array(5).fill('bg-border');
    if (password) {
      if (score === 5) {
        barColors = Array(5).fill('bg-success-alt');
      } else {
        for (let i = 0; i < 5; ++i) {
          if (i < firstUnmet) {
            barColors[i] = 'bg-orange-500';
          } else if (i === firstUnmet) {
            barColors[i] = 'bg-destructive';
          } else {
            barColors[i] = 'bg-border';
          }
        }
      }
    }

    return (
      <div ref={ref} className={cn('flex gap-2', className)}>
        {barColors.map((color, idx) => (
          <div key={idx} className={`h-1.5 rounded-full flex-1 transition-all ${color}`}></div>
        ))}
      </div>
    );
  }
);
PasswordProStrength.displayName = 'PasswordProStrength';

// Requirements List Component
export const PasswordProRequirements = React.forwardRef<HTMLDivElement, PasswordProRequirementsProps>(
  ({ value, className, variant }, ref) => {
    const password = String(value || '');
    const { score, checks } = getPasswordStrength(password);

    let labelText = 'Weak password. Must contain:';
    if (score >= 4 && score < 5) labelText = 'Medium password. Must contain:';
    if (score === 5) labelText = 'Strong password. Must contain:';

    return (
      <div ref={ref} className={cn('mt-5', className)}>
        <div className={cn("text-sm font-medium text-foreground mb-[10px]")}>{labelText}</div>
        <ul className={cn("flex flex-col ml-1", variant === "box" ? "gap-[10px]" : "gap-[10px]")}>
          {passwordRequirements.map(req => (
            <li
              key={req.key}
              className={
                cn(
                  "flex items-center gap-2 text-xs",
                  variant === "box" ? "text-foreground" : "text-foreground"
                )
              }
            >
              {checks[req.key]
                ? <Check className="h-4 w-4 text-success-alt" />
                : <X className={cn("h-4 w-4", password ? "text-destructive-alt" : "text-foreground")} />}
              <span className={checks[req.key]
                ? "text-success-alt"
                : password ? "text-destructive-alt" : "text-foreground"
              }>{req.label}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
PasswordProRequirements.displayName = 'PasswordProRequirements';

// Convenience Wrapper Component
export const PasswordPro = React.forwardRef<HTMLInputElement, PasswordProProps>(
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
      variant,
      ...restProps 
    } = props;
    const [showPassword, setShowPassword] = useState(false);
    const [internalValue, setInternalValue] = useState(defaultValue);
    const [showStrengthMeter, setShowStrengthMeter] = useState(false);
    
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

    // Force box layout unless variant is explicitly 'plain'
    const effectiveVariant = variant === 'plain' ? 'plain' : 'box';
    const isBox = effectiveVariant === 'box';

    return (
      <div className={cn("w-full flex flex-col gap-2", isBox && "relative") }>
        {label && <label className="mb-1 font-medium text-sm text-foreground/80">{label}</label>}
        <PasswordProInput
          ref={ref}
          value={currentValue}
          onChange={handleChange}
          error={hasError}
          size={size}
          filled={filled}
          pill={pill}
          className={className}
          aria-describedby={hasError ? 'password-error' : undefined}
          onFocus={() => setShowStrengthMeter(true)}
          onBlur={() => setShowStrengthMeter(false)}
          {...restProps}
        />
        {showStrengthMeter && password && (
          <div 
            className={cn(
              "flex flex-col mt-2",
              isBox
                ? "absolute left-0 w-full p-4 bg-card z-10 top-full border rounded-md" 
                : ""
            )}
            style={isBox ? { boxShadow: 'var(--shadow-default-lg)' } : undefined}
          >
            <PasswordProStrength value={password} />
            <PasswordProRequirements value={password} variant={isBox ? 'box' : 'plain'} />
          </div>
        )}
        {hasError && (
          <p
            id="password-error"
            className="mt-1 text-destructive text-xs"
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
//
// Convenience Pattern (Simple):
// <PasswordPro placeholder="Enter your password" />
// <PasswordPro label="Password" showStrength />
// <PasswordPro size="lg" filled showStrength defaultValue="initial" />
//
// Controlled:
// const [password, setPassword] = useState('');
// <PasswordPro value={password} onChange={(e) => setPassword(e.target.value)} showStrength />
//
// Compositional Pattern (Flexible):
// const [password, setPassword] = useState('');
// <div className="flex flex-col gap-2">
//   <label>Create Password</label>
//   <PasswordProInput
//     value={password}
//     onChange={(e) => setPassword(e.target.value)}
//     size="lg"
//     filled
//   />
//   {password && (
//     <>
//       <PasswordProStrength value={password} />
//       <PasswordProRequirements value={password} />
//     </>
//   )}
// </div>
//
// Custom Layout:
// <div className="grid grid-cols-2 gap-4">
//   <PasswordProInput value={password} onChange={handleChange} />
//   <PasswordProRequirements value={password} className="col-span-2" />
// </div>

export default PasswordPro;


