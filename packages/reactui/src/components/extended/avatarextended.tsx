/**
 * @file Avatar Extended Component
 * @description Extended Avatar component with label, info text, and size variants
 * @see {@link ../ui/avatar.tsx} for base component
 */

"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";

// ============================================================================
// Variants
// ============================================================================

/**
 * Avatar wrapper variants for sizing
 */
const avatarExtendedVariants = cva("flex items-center gap-3", {
  variants: {
    size: {
      xs: [
        "[&_[data-slot=avatar]]:size-6",
        "[&_[data-slot=avatar-label]]:text-xs",
        "[&_[data-slot=avatar-info]]:text-[0.65rem]",
        "[&_[data-slot=avatar-fallback]]:text-[0.65rem]",
      ],
      sm: [
        "[&_[data-slot=avatar]]:size-8",
        "[&_[data-slot=avatar-label]]:text-sm",
        "[&_[data-slot=avatar-info]]:text-xs",
        "[&_[data-slot=avatar-fallback]]:text-xs",
      ],
      md: [
        "[&_[data-slot=avatar]]:size-10",
        "[&_[data-slot=avatar-label]]:text-base",
        "[&_[data-slot=avatar-info]]:text-sm",
        "[&_[data-slot=avatar-fallback]]:text-sm",
      ],
      lg: [
        "[&_[data-slot=avatar]]:size-12",
        "[&_[data-slot=avatar-label]]:text-lg",
        "[&_[data-slot=avatar-info]]:text-base",
        "[&_[data-slot=avatar-fallback]]:text-base",
      ],
      xl: [
        "[&_[data-slot=avatar]]:size-16",
        "[&_[data-slot=avatar-label]]:text-xl",
        "[&_[data-slot=avatar-info]]:text-lg",
        "[&_[data-slot=avatar-fallback]]:text-lg",
      ],
      "2xl": [
        "[&_[data-slot=avatar]]:size-20",
        "[&_[data-slot=avatar-label]]:text-2xl",
        "[&_[data-slot=avatar-info]]:text-xl",
        "[&_[data-slot=avatar-fallback]]:text-xl",
      ],
    },
  },
  defaultVariants: {
    size: "md",
  },
});

// ============================================================================
// Types
// ============================================================================

export interface AvatarExtendedProps extends VariantProps<typeof avatarExtendedVariants> {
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
  
  /** Custom class for the wrapper */
  className?: string;
  
  /** Custom shape - defaults to rounded-full */
  shape?: "circle" | "square" | "rounded";
}

// ============================================================================
// Component
// ============================================================================

/**
 * Avatar Extended Component
 *
 * @description
 * Enhanced avatar component with built-in support for labels, info text, and size variants.
 * Wraps the base Avatar, AvatarImage, and AvatarFallback components with additional layout.
 *
 * @example
 * ```tsx
 * <AvatarExtended
 *   src="https://github.com/shadcn.png"
 *   alt="@shadcn"
 *   fallback="CN"
 *   label="Olivia Rhye"
 *   info="olivia@untitledui.com"
 *   size="md"
 * />
 * ```
 *
 * @example Without image (fallback only)
 * ```tsx
 * <AvatarExtended
 *   fallback="OR"
 *   label="Olivia Rhye"
 *   info="olivia@untitledui.com"
 *   size="lg"
 * />
 * ```
 *
 * @example Avatar only (no label)
 * ```tsx
 * <AvatarExtended
 *   src="avatar.jpg"
 *   fallback="OR"
 *   size="xl"
 * />
 * ```
 */
export const AvatarExtended = React.forwardRef<HTMLDivElement, AvatarExtendedProps>(
  (
    {
      src,
      alt,
      fallback,
      label,
      info,
      size = "md",
      className,
      shape = "circle",
      ...props
    },
    ref
  ) => {
    const hasText = label || info;

    const shapeClasses = {
      circle: "rounded-full",
      square: "rounded-none",
      rounded: "rounded-lg",
    };

    // Auto-generate fallback from label if not explicitly provided
    const getFallback = () => {
      if (fallback) return fallback;
      if (label) {
        // Extract first letter of each word (up to 2 words)
        const words = label.trim().split(/\s+/);
        if (words.length >= 2) {
          return (words[0][0] + words[1][0]).toUpperCase();
        }
        return label.substring(0, 2).toUpperCase();
      }
      return "CN"; // Default fallback when no label
    };

    return (
      <div
        ref={ref}
        className={cn(avatarExtendedVariants({ size }), className)}
        {...props}
      >
        <Avatar className={shapeClasses[shape]}>
          {src && <AvatarImage src={src} alt={alt} />}
          <AvatarFallback>{getFallback()}</AvatarFallback>
        </Avatar>

        {hasText && (
          <div className="flex flex-col gap-0.5 min-w-0">
            {label && (
              <div
                data-slot="avatar-label"
                className="font-medium leading-tight truncate"
              >
                {label}
              </div>
            )}
            {info && (
              <div
                data-slot="avatar-info"
                className="text-muted-foreground leading-tight truncate"
              >
                {info}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);

AvatarExtended.displayName = "AvatarExtended";

// ============================================================================
// Exports
// ============================================================================

export { avatarExtendedVariants };
