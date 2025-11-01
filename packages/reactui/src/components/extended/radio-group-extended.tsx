/**
 * @file RadioGroup Extended Component
 * @description Extended radio-group component with size variants
 * @see {@link ../ui/radio-group.tsx} for base component
 */

"use client";

import * as React from "react";
import {cva, VariantProps} from "class-variance-authority";
import {createExtendedComponent} from "../../utils/extend-component";
import {RadioGroup as BaseRadioGroup, RadioGroupItem as BaseRadioGroupItem} from "../ui/radio-group";
import {cn} from "../../utils/cn";

// ============================================================================
// RadioGroup Variants
// ============================================================================

/**
 * Extended variants for RadioGroupItem with size support
 */
const radioGroupItemVariants = cva("", {
    variants: {
        size: {
            sm: "size-3",
            md: "size-4",
            lg: "size-6",
        },
    },
    defaultVariants: {
        size: "md",
    },
});

// ============================================================================
// RadioGroup Component
// ============================================================================

/**
 * Extended RadioGroup component - re-exported from base
 */
export const ExtendedRadioGroup = BaseRadioGroup;

// ============================================================================
// RadioGroupItem Component
// ============================================================================

/**
 * Extended RadioGroupItem component props
 */
export interface ExtendedRadioGroupItemProps extends VariantProps<typeof radioGroupItemVariants> {
    /** Additional props for future extensibility */
    [key: string]: unknown;
}

type BaseRadioGroupItemProps = Omit<
    React.ComponentPropsWithoutRef<typeof BaseRadioGroupItem>,
    keyof VariantProps<typeof radioGroupItemVariants>
>;

export type RadioGroupItemProps = BaseRadioGroupItemProps & ExtendedRadioGroupItemProps;

/**
 * Extended RadioGroupItem component with size variants
 */
export const ExtendedRadioGroupItem = createExtendedComponent<typeof BaseRadioGroupItem, ExtendedRadioGroupItemProps>({
    baseComponent: BaseRadioGroupItem,
    extraVariants: radioGroupItemVariants,
    render: ({size, className, style, ...props}, ref) => {
        const getIndicatorSize = () => {
            switch (size) {
                case 'sm':
                    return '0.375rem'; // 6px
                case 'lg':
                    return '0.875rem'; // 14px
                default:
                    return '0.5rem'; // 8px
            }
        };

        const indicatorStyle = {
            '--indicator-size': getIndicatorSize(),
            ...style
        } as React.CSSProperties;

        return (
            <>
                <style>{`
                    [data-slot="radio-group-item"][style*="--indicator-size"] svg {
                        width: var(--indicator-size) !important;
                        height: var(--indicator-size) !important;
                    }
                `}</style>
                <BaseRadioGroupItem
                    ref={ref}
                    className={cn(radioGroupItemVariants({size}), className)}
                    style={indicatorStyle}
                    {...props}
                />
            </>
        );
    },
});

ExtendedRadioGroupItem.displayName = "ExtendedRadioGroupItem";
