"use client";

import * as React from "react";

import {cva, VariantProps} from "class-variance-authority";


import {Field as BaseField, fieldVariants as coreFieldVariants} from "../ui/field";
import {createExtendedComponent, extractVariants, mergeVariants} from "../../utils/extend-component";
import {cn} from "../../utils/cn";

/**
 * The fieldVariants are now automatically exported from core ui/field.tsx
 * using the export-variants script (npm run export-variants)
 *
 * Benefits:
 * 1. No manual copying needed ✓
 * 2. Always in sync with core ✓
 * 3. All variant properties accessible (orientation, etc.) ✓
 * 4. Can extend with new variants (size, etc.) ✓
 */
const baseFieldVariants = coreFieldVariants;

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
                "[&_[data-slot=checkbox-indicator]]:size-3",
                "[&_[data-slot=button]]:px-2 [&_[data-slot=button]]:py-1 [&_[data-slot=button]]:text-[0.75rem] [&_[data-slot=button]]:rounded-md",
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
                "[&_[data-slot=checkbox-indicator]]:size-5",
                "[&_[data-slot=button]]:px-4 [&_[data-slot=button]]:py-2 [&_[data-slot=button]]:text-base [&_[data-slot=button]]:rounded-lg",
            ],
        },
    },
    defaultVariants: {
        size: "md",
    },
});

// Merge both
const fieldVariants = mergeVariants(baseFieldVariants, extraFieldVariants);

// Reattach merged one for reuse
extractVariants(BaseField, fieldVariants);

export interface ExtendedFieldExtraProps
    extends VariantProps<typeof fieldVariants> {
    error?: string;

    [key: string]: unknown;
}

type BaseProps = Omit<
    React.ComponentPropsWithoutRef<typeof BaseField>,
    "size"
>;

export const Field = createExtendedComponent<
    typeof BaseField,
    BaseProps & ExtendedFieldExtraProps
>({
    baseComponent: BaseField,
    baseVariants: baseFieldVariants,
    extraVariants: extraFieldVariants,
    mergedVariants: fieldVariants,
    render: ({error, className, size, orientation, ...props}, ref) => {
        return (
            <>
                <BaseField
                    ref={ref}
                    data-size={size}
                    data-orientation={orientation}
                    aria-invalid={!!error}
                    className={cn(
                        fieldVariants({size, orientation}),
                        error && "text-destructive",
                        className
                    )}
                    {...props}
                />
                {error && <p className="text-destructive text-sm mt-1" data-slot="field-error">{error}</p>}
            </>
        );
    },
});

Field.displayName = "Field";

export {baseFieldVariants, extraFieldVariants, fieldVariants};
