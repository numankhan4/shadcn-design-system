/**
 * @file SelectBase Extended Component
 * @description Auto-generated extended component based on Select
 * @generated 2025-11-02
 * @see {@link ../ui/Select.tsx} for base component
 */

"use client";

import * as React from "react";
import {cva, type VariantProps} from "class-variance-authority";

import {Select as BaseSelect} from "../ui/select";
import {createExtendedComponent, extractVariants} from "../../utils/extend-component";
import {cn} from "../../utils/cn";

// ============================================================================
// Variants
// ============================================================================

/**
 * Extended variants for the SelectBase component
 * Add your custom variants here
 *
 * Note: Uses Tailwind 4 auto-generated utilities from design tokens
 * - rounded-sm, rounded-md, rounded-lg (from --radius-sm, --radius-md, --radius-lg)
 * - text-small, text-paragraph (from --font-size-small, --font-size-paragraph)
 */
const selectBaseVariants = cva("w-full", {
    variants: {
        size: {
            sm: [
                "[&_[data-slot=select-trigger]]:h-8",
                "[&_[data-slot=select-trigger]]:px-2",
                "[&_[data-slot=select-trigger]]:text-small",
                "[&_[data-slot=select-trigger]]:rounded-sm",
                "[&_[data-slot=select-trigger]]:gap-1.5",
            ],
            default: [],
            lg: [
                "[&_[data-slot=select-trigger]]:h-11",
                "[&_[data-slot=select-trigger]]:px-4",
                "[&_[data-slot=select-trigger]]:text-paragraph",
                "[&_[data-slot=select-trigger]]:rounded-lg",
                "[&_[data-slot=select-trigger]]:gap-2.5",
            ],
        },
    },
    defaultVariants: {
        size: "default",
    },
});

extractVariants(BaseSelect, selectBaseVariants);

// ============================================================================
// Types
// ============================================================================

/**
 * Extended SelectBase component props
 * @interface
 */
export interface ExtendedSelectBaseExtraProps extends VariantProps<typeof selectBaseVariants> {
    /** Error message to display below the component */
    error?: string;
}

/**
 * Combined props for the SelectBase component
 * Using explicit props to avoid exposing internal Radix types
 */
export interface SelectBaseProps extends ExtendedSelectBaseExtraProps {
    /** The controlled open state of the select */
    open?: boolean;
    /** The open state when initially rendered */
    defaultOpen?: boolean;
    /** Event handler called when the open state changes */
    onOpenChange?: (open: boolean) => void;
    /** The controlled value of the select */
    value?: string;
    /** The value when initially rendered */
    defaultValue?: string;
    /** Event handler called when the value changes */
    onValueChange?: (value: string) => void;
    /** The reading direction */
    dir?: "ltr" | "rtl";
    /** The name of the select for form submission */
    name?: string;
    /** Whether the select is disabled */
    disabled?: boolean;
    /** Whether the select is required */
    required?: boolean;
    /** The autocomplete attribute */
    autoComplete?: string;
    /** The child components */
    children?: React.ReactNode;
}

// ============================================================================
// Component
// ============================================================================

/**
 * SelectBase Component
 *
 * @description
 * Enhanced version of the base Select component with error handling.
 * Note: Select component does not forward refs as it's a wrapper around Radix Select.Root.
 * This component wraps the Select to add error state support.
 *
 * @example
 * ```tsx
 * <SelectBase error="Something went wrong" value="option1">
 *   <SelectTrigger>
 *     <SelectValue placeholder="Select an option" />
 *   </SelectTrigger>
 *   <SelectContent>
 *     <SelectItem value="option1">Option 1</SelectItem>
 *   </SelectContent>
 * </SelectBase>
 * ```
 *
 * @see {@link ../ui/select.tsx} for base component documentation
 */
const SelectBaseInternal = createExtendedComponent<
    typeof BaseSelect,
    ExtendedSelectBaseExtraProps
>({
    baseComponent: BaseSelect,
    mergedVariants: selectBaseVariants,
    render: ({error, size, ...props}, ref) => {
        const hasError = Boolean(error);

        return (
            <div className={cn(selectBaseVariants({size}))}>
                <BaseSelect
                    data-error={hasError}
                    aria-invalid={hasError ? true : undefined}
                    aria-describedby={hasError ? "selectBase-error" : undefined}
                    {...(props as any)}
                />
                {hasError && (
                    <p
                        id="selectBase-error"
                        className="text-destructive text-small mt-1"
                        data-slot="selectBase-error"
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

export const SelectEX = SelectBaseInternal as React.ForwardRefExoticComponent<
    SelectBaseProps & React.RefAttributes<any>
>;

// Set display name for debugging
SelectEX.displayName = "SelectEX";

// ============================================================================
// Exports
// ============================================================================

export {selectBaseVariants};
