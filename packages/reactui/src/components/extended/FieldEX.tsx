/**
 * @file Field Extended Component
 * @description Auto-generated extended component based on Field
 * @generated 2025-10-22
 * @see {@link ../ui/Field.tsx} for base component
 */

"use client";

import * as React from "react";
import {cva, VariantProps} from "class-variance-authority";
import {createExtendedComponent, extractVariants, mergeVariants} from "../../utils/extend-component";
import {Field as BaseField, fieldVariants as coreFieldVariants} from "../ui/field";
import {cn} from "../../utils/cn";

// ============================================================================
// Variants
// ============================================================================

/**
 * Base variants inherited from the core Field component
 */
const baseFieldVariants = coreFieldVariants;

/**
 * Extended variants for additional customization
 * Add your custom variants here
 */
const extraFieldVariants = cva("", {
    variants: {
        size: {
            sm: [
                "gap-1.5",
                "[&_[data-slot=field-label]]:text-[0.75rem] [&_[data-slot=field-label]]:font-medium",
                "[&_[data-slot=label]]:text-[0.75rem]",
                "[&_[data-slot=field-description]]:text-[0.7rem]",
                "[&_[data-slot=field-error]]:text-[0.7rem]",
                "[&_[data-slot=input]]:h-8 [&_[data-slot=input]]:px-2 [&_[data-slot=input]]:text-[0.75rem] [&_[data-slot=input]]:rounded-md",
                "[&_[data-slot=select-trigger]]:h-8 [&_[data-slot=select-trigger]]:px-2 [&_[data-slot=select-trigger]]:text-[0.75rem] [&_[data-slot=select-trigger]]:rounded-md",
                "[&_[data-slot=textarea]]:p-2 [&_[data-slot=textarea]]:text-[0.75rem] [&_[data-slot=textarea]]:rounded-md",
                "[&_[data-slot=checkbox]]:size-3.5",
                "[&_[data-slot=checkbox-indicator]]:size-3"
            ],
            md: [],
            lg: [
                "gap-3",
                "[&_[data-slot=field-label]]:text-base [&_[data-slot=field-label]]:font-medium",
                "[&_[data-slot=label]]:text-base",
                "[&_[data-slot=field-description]]:text-sm",
                "[&_[data-slot=field-error]]:text-sm",
                "[&_[data-slot=input]]:h-11 [&_[data-slot=input]]:px-4 [&_[data-slot=input]]:text-base [&_[data-slot=input]]:rounded-lg",
                "[&_[data-slot=select-trigger]]:h-11 [&_[data-slot=select-trigger]]:px-4 [&_[data-slot=select-trigger]]:text-base [&_[data-slot=select-trigger]]:rounded-lg",
                "[&_[data-slot=textarea]]:p-4 [&_[data-slot=textarea]]:text-base [&_[data-slot=textarea]]:rounded-lg",
                "[&_[data-slot=checkbox]]:size-5.5",
                "[&_[data-slot=checkbox-indicator]]:size-5"
            ],
        },
    },
    defaultVariants: {
        size: "lg",
    },
});

/**
 * Merged variants combining base and extended variants
 */
const fieldVariants = mergeVariants(baseFieldVariants, extraFieldVariants);
extractVariants(BaseField, fieldVariants);

// ============================================================================
// Types
// ============================================================================

/**
 * Extended Field component props
 * @interface
 */
export interface ExtendedFieldExtraProps extends VariantProps<typeof fieldVariants> {
    /** Error message to display below the component */
    error?: string;

    /** Additional props for future extensibility */
    [key: string]: unknown;
}

/**
 * Base props from the original Field component, excluding conflicting props
 */
type BaseProps = Omit<
    React.ComponentPropsWithoutRef<typeof BaseField>,
    keyof VariantProps<typeof fieldVariants>>;

/**
 * Combined props for the Field component
 */
export type FieldProps = BaseProps & ExtendedFieldExtraProps;

// ============================================================================
// Component
// ============================================================================

/**
 * Field Component
 *
 * @description
 * Enhanced version of the base Field component with additional variants and error handling.
 * This component extends the base component with custom variants while maintaining full compatibility.
 *
 * @example
 * ```tsx
 * <Field error="Something went wrong">
 *   Click me
 * </Field>
 * ```
 *
 * @see {@link ../ui/field.tsx} for base component documentation
 */
export const FieldEX = createExtendedComponent<
    typeof BaseField,
    FieldProps
>({
    baseComponent: BaseField,
    baseVariants: baseFieldVariants,
    extraVariants: extraFieldVariants,
    mergedVariants: fieldVariants,
    render: ({error, className, ...props}, ref) => {
        const hasError = Boolean(error);

        return (
            <>
                <BaseField
                    ref={ref}
                    data-error={hasError}
                    aria-invalid={hasError ? true : undefined}
                    aria-describedby={hasError ? "field-error" : undefined}
                    className={cn(
                        fieldVariants(),
                        hasError && "text-destructive",
                        className
                    )}
                    {...props}
                />
                {hasError && (
                    <p
                        id="field-error"
                        className="text-destructive text-sm mt-1"
                        data-slot="field-error"
                        role="alert"
                        aria-live="polite"
                    >
                        {error}
                    </p>
                )}
            </>
        );
    },
});

// Set display name for debugging
FieldEX.displayName = "FieldEX";

// ============================================================================
// Exports
// ============================================================================

export {
    baseFieldVariants,
    extraFieldVariants,
    fieldVariants
};
