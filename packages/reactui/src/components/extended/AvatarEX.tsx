/**
 * @file Avatar Extended Component
 * @description Auto-generated extended component based on Avatar
 * @generated 2025-11-03
 * @see {@link ../ui/Avatar.tsx} for base component
 */

"use client";

import * as React from "react";
import {cva, type VariantProps} from "class-variance-authority";
import {cn} from "../../utils/cn";
import {Avatar as BaseAvatar, AvatarFallback, AvatarImage} from "../ui/avatar";
import {createExtendedComponent, extractVariants} from "../../utils/extend-component";


// ============================================================================
// Variants
// ============================================================================

/**
 * Avatar size variants - applied directly to avatar element
 */
const avatarSizeVariants = cva("", {
    variants: {
        size: {
            xs: "size-6",
            sm: "size-8",
            md: "size-10",
            lg: "size-12",
            xl: "size-16",
            "2xl": "size-20",
        },
    },
    defaultVariants: {
        size: "md",
    },
});

/**
 * Avatar shape variants
 */
const avatarShapeVariants = cva("", {
    variants: {
        variant: {
            default: "rounded-full",
            square: "rounded-none",
            rounded: "rounded-lg"
        }
    },
    defaultVariants: {
        variant: "default"
    },
});

/**
 * Label text size variants
 */
const labelSizeVariants = cva("font-medium leading-tight truncate", {
    variants: {
        size: {
            xs: "text-xs",
            sm: "text-sm",
            md: "text-base",
            lg: "text-lg",
            xl: "text-xl",
            "2xl": "text-2xl",
        },
    },
    defaultVariants: {
        size: "md",
    },
});

/**
 * Info text size variants
 */
const infoSizeVariants = cva("text-muted-foreground leading-tight truncate", {
    variants: {
        size: {
            xs: "text-[0.65rem]",
            sm: "text-xs",
            md: "text-sm",
            lg: "text-base",
            xl: "text-lg",
            "2xl": "text-xl",
        },
    },
    defaultVariants: {
        size: "md",
    },
});

/**
 * Fallback text size variants
 */
const fallbackSizeVariants = cva("", {
    variants: {
        size: {
            xs: "text-[0.65rem]",
            sm: "text-xs",
            md: "text-sm",
            lg: "text-base",
            xl: "text-lg",
            "2xl": "text-xl",
        },
    },
    defaultVariants: {
        size: "md",
    },
});

/**
 * Combined wrapper variants for backward compatibility
 */
const avatarVariants = cva("", {
    variants: {
        size: {
            xs: "",
            sm: "",
            md: "",
            lg: "",
            xl: "",
            "2xl": "",
        },
        variant: {
            default: "",
            square: "",
            rounded: ""
        }
    },
    defaultVariants: {
        size: "md",
        variant: "default"
    },
});

extractVariants(BaseAvatar, avatarVariants);

// ============================================================================
// Types
// ============================================================================

/**
 * Extended Avatar component props
 * @interface
 */
export interface ExtendedAvatarExtraProps extends VariantProps<typeof avatarVariants> {
    /** Error message to display below the component */
    error?: string;

    /** Image source URL */
    src?: string;

    /** Alt text for the image */
    alt?: string;

    /** Fallback text (usually initials) */
    fallback?: string;

    /** Label text displayed next to avatar (usually name) */
    label?: string;

    /** Info text displayed below label (usually email or subtitle) */
    info?: string;
}

/**
 * Base props from the original Avatar component, excluding conflicting props
 */
type BaseProps = Omit<React.ComponentPropsWithoutRef<typeof BaseAvatar>, keyof VariantProps<typeof avatarVariants>>;

/**
 * Combined props for the Avatar component
 */
export type AvatarProps = BaseProps & ExtendedAvatarExtraProps;

// ============================================================================
// Component
// ============================================================================

/**
 * Avatar Component
 *
 * @description
 * Enhanced version of the base Avatar component with variants and error handling.
 *
 * @example
 * ```tsx
 * <Avatar error="Something went wrong">
 *   Content
 * </Avatar>
 * ```
 *
 * @see {@link ../ui/avatar.tsx} for base component documentation
 */
export const AvatarEX = createExtendedComponent<
    typeof BaseAvatar,
    AvatarProps
>({
    baseComponent: BaseAvatar,
    mergedVariants: avatarVariants,
    render: ({
                 error,
                 className,
                 src,
                 alt,
                 fallback,
                 label,
                 info,
                 size,
                 variant,
                 ...props
             }, ref) => {
        const hasError = Boolean(error);
        const hasText = Boolean(label || info);

        const getFallback = () => {
            if (fallback) return fallback;

            if (label) {
                const words = label.trim().split(" ");
                const initials = words
                    .slice(0, 2)
                    .map(word => word.charAt(0).toUpperCase())
                    .join("");
                return initials || "?";
            }

            return (
                <span
                    aria-hidden="true"
                    className="text-muted-foreground"
                >
                    CN
                </span>
            );
        };


        return (
            <div className="flex w-full gap-3 items-center min-w-0">
                <BaseAvatar
                    ref={ref}
                    data-error={hasError}
                    aria-invalid={hasError ? true : undefined}
                    aria-describedby={hasError ? "avatar-error" : undefined}
                    className={cn(
                        avatarSizeVariants({size}),
                        avatarShapeVariants({variant}),
                        hasError && "border border-destructive",
                        className
                    )}
                    {...props}
                >
                    {src ? (
                        <AvatarImage src={src} alt={alt}/>
                    ) : (
                        <AvatarFallback className={cn(fallbackSizeVariants({size}))}>
                            {getFallback()}
                        </AvatarFallback>
                    )}
                </BaseAvatar>

                {hasText && (
                    <div className="flex flex-col gap-0.5 min-w-0">
                        {label && (
                            <div
                                data-slot="avatar-label"
                                className={cn(labelSizeVariants({size}))}
                            >
                                {label}
                            </div>
                        )}
                        {info && (
                            <div
                                data-slot="avatar-info"
                                className={cn(infoSizeVariants({size}))}
                            >
                                {info}
                            </div>
                        )}
                    </div>
                )}

                {hasError && (
                    <p
                        id="avatar-error"
                        className="text-destructive text-sm mt-1"
                        data-slot="avatar-error"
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
AvatarEX.displayName = "AvatarEX";

// ============================================================================
// Exports
// ============================================================================

export {avatarVariants};
