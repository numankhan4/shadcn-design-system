/**
 * @file Required Input Component
 * @description Extended component combining Field, FieldLabel, and Input with required indicator
 * @see {@link https://shadcnstudio.com/docs/components/input} for reference
 */

"use client";

import * as React from "react";
import { cn } from "../../utils/cn";
import { Input } from "../ui/Input";
import { Field, FieldLabel, FieldDescription, FieldError } from "../ui/field";

// ============================================================================
// Types
// ============================================================================

export interface RequiredInputProps extends Omit<React.ComponentProps<"input">, "size"> {
  /** Label text for the input */
  label?: string;
  
  /** Whether the input is required - shows red asterisk */
  required?: boolean;
  
  /** Description/helper text below the input */
  description?: string;
  
  /** Error message to display */
  error?: string;
  
  /** Size variant */
  size?: "sm" | "md" | "lg";
  
  /** Field orientation */
  orientation?: "vertical" | "horizontal" | "responsive";
  
  /** Custom class for the wrapper Field component */
  fieldClassName?: string;
  
  /** Custom class for the label */
  labelClassName?: string;
}

// ============================================================================
// Component
// ============================================================================

/**
 * Required Input Component
 *
 * @description
 * A comprehensive input component that combines Field, FieldLabel, Input, and optional
 * FieldDescription/FieldError. When 'required' prop is true, displays a red asterisk
 * next to the label using text-destructive class.
 *
 * @example
 * ```tsx
 * <RequiredInput
 *   label="Email"
 *   required
 *   type="email"
 *   placeholder="Enter your email"
 * />
 * ```
 *
 * @example With description
 * ```tsx
 * <RequiredInput
 *   label="Username"
 *   required
 *   description="Choose a unique username"
 *   placeholder="username"
 * />
 * ```
 *
 * @example With error
 * ```tsx
 * <RequiredInput
 *   label="Email"
 *   required
 *   error="This email is invalid"
 *   value="invalid@email"
 * />
 * ```
 */
export const RequiredInput = React.forwardRef<HTMLInputElement, RequiredInputProps>(
  (
    {
      label,
      required,
      description,
      error,
      size = "md",
      orientation = "vertical",
      fieldClassName,
      labelClassName,
      className,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    // Generate id if not provided
    const inputId = id || React.useId();

    return (
      <Field
        orientation={orientation}
        data-invalid={error ? true : undefined}
        data-disabled={disabled ? true : undefined}
        className={cn(fieldClassName)}
      >
        {label && (
          <FieldLabel
            htmlFor={inputId}
            className={cn(labelClassName)}
          >
            {label}
            {required && (
              <span className="text-destructive ml-0.5" aria-hidden="true">
                *
              </span>
            )}
          </FieldLabel>
        )}
        
        <Input
          id={inputId}
          ref={ref}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            description || error
              ? `${inputId}-description ${inputId}-error`.trim()
              : undefined
          }
          className={cn(
            size === "sm" && "h-8 px-2 text-xs rounded-md",
            size === "lg" && "h-11 px-4 text-base rounded-lg",
            className
          )}
          {...props}
        />
        
        {description && !error && (
          <FieldDescription id={`${inputId}-description`}>
            {description}
          </FieldDescription>
        )}
        
        {error && (
          <FieldError id={`${inputId}-error`}>
            {error}
          </FieldError>
        )}
      </Field>
    );
  }
);

RequiredInput.displayName = "RequiredInput";
