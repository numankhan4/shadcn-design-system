/**
 * @file RadioGroup Extended Component
 * @description Auto-generated extended component based on RadioGroup
 * @generated 2025-11-03
 * @see {@link ../ui/RadioGroup.tsx} for base component
 */

"use client";

import * as React from "react";
import {cva, type VariantProps} from "class-variance-authority";

import {RadioGroup as BaseRadioGroup} from "../ui/radio-group";
import {createExtendedComponent, extractVariants} from "../../utils/extend-component";
import {cn} from "../../utils/cn";

// ============================================================================
// Variants
// ============================================================================

/**
 * Extended variants for the RadioGroup component
 * Add your custom variants here
 */
const radioGroupVariants = cva("flex flex-col", {
    variants: {
        size: {
            sm: [
                "[&_[data-slot=radio-group-item]]:size-4",
                "[&_[data-slot=label]]:text-sm",
                "gap-1.5"
            ],
            default: [],
            lg: [
                "[&_[data-slot=radio-group-item]]:size-8",
                "[&_[data-slot=label]]:text-lg",
                "gap-3"
            ],
        },
        orientation: {
            horizontal: [
                "flex-row",
                "items-center",
                "space-x-4",
            ],
            vertical: [
                "flex-col",
                "items-start",
                "space-y-2",
            ],
        }
    },
    defaultVariants: {
        size: 'default',
        orientation: "vertical",
    },
});

extractVariants(BaseRadioGroup, radioGroupVariants);

// ============================================================================
// Types
// ============================================================================

/**
 * Extended RadioGroup component props
 * @interface
 */
export interface ExtendedRadioGroupExtraProps extends VariantProps<typeof radioGroupVariants> {
    /** Error message to display below the component */
    error?: string;
}

/**
 * Base props from the original RadioGroup component, excluding conflicting props
 */
type BaseProps = Omit<React.ComponentPropsWithoutRef<typeof BaseRadioGroup>, keyof VariantProps<typeof radioGroupVariants>>;

/**
 * Combined props for the RadioGroup component
 */
export type RadioGroupProps = BaseProps & ExtendedRadioGroupExtraProps;

// ============================================================================
// Component
// ============================================================================

/**
 * RadioGroup Component
 *
 * @description
 * Enhanced version of the base RadioGroup component with variants and error handling.
 *
 * @example
 * ```tsx
 * <RadioGroup error="Something went wrong">
 *   Content
 * </RadioGroup>
 * ```
 *
 * @see {@link ../ui/radio-group.tsx} for base component documentation
 */
export const RadioGroupEX = createExtendedComponent<
    typeof BaseRadioGroup,
    RadioGroupProps
>({
    baseComponent: BaseRadioGroup,
    mergedVariants: radioGroupVariants,
    render: ({error, size, orientation, className, ...props}, ref) => {
        const hasError = Boolean(error);

        return (
            <div className="w-full">
                <BaseRadioGroup
                    ref={ref}
                    data-error={hasError}
                    aria-invalid={hasError ? true : undefined}
                    aria-describedby={hasError ? "radioGroup-error" : undefined}
                    className={cn(
                        radioGroupVariants({size, orientation}),
                        hasError && "border-destructive",
                        className
                    )}
                    {...props}
                />
                {hasError && (
                    <p
                        id="radioGroup-error"
                        className="text-destructive text-sm mt-1"
                        data-slot="radioGroup-error"
                        role="alert"
                        aria-live="polite"
                    >
                        {error}
                    </p>
                )}
            </div>
        );
    },
});

// Set display name for debugging
RadioGroupEX.displayName = "RadioGroupEX";

// ============================================================================
// Exports
// ============================================================================

export {radioGroupVariants};
