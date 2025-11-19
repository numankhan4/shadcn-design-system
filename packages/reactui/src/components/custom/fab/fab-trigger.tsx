"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useFABContext } from "./fab-context"
import { PopoverTrigger } from "../../ui/popover"
import { Button } from "../../ui/Button"
import { cva, type VariantProps } from "class-variance-authority"
import { Plus } from "lucide-react"
import { loadIcon } from "./icon-cache"

const fabTriggerVariants = cva(
  "relative inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 shadow-lg hover:shadow-xl active:scale-95",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        success: "bg-green-600 text-white hover:bg-green-700",
        warning: "bg-amber-600 text-white hover:bg-amber-700",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border-2 border-primary text-primary bg-background hover:bg-primary/10",
        ghost: "bg-gray-800/50 text-white hover:bg-gray-800/70 backdrop-blur-sm",
      },
      size: {
        sm: "h-12 w-12 text-sm",
        md: "h-14 w-14 text-base",
        lg: "h-16 w-16 text-lg",
        xl: "h-20 w-20 text-xl",
      },
      shape: {
        circle: "rounded-full",
        square: "rounded-lg",
        pill: "rounded-full px-6", // Wider for text
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "sm",
      shape: "circle",
    },
  }
)

export interface FABTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof fabTriggerVariants> {
  /** Icon name from lucide-react (e.g., "Plus", "X", "Menu") or custom React element */
  icon?: string | React.ReactNode
  /** Icon size class (e.g., "w-5 h-5") */
  iconSize?: string
  /** Label text - displays with icon or standalone based on shape */
  label?: string
  /** ARIA label for accessibility */
  ariaLabel?: string
  /** Rotate icon when open */
  rotateOnOpen?: boolean
  /** Rotation angle */
  rotationAngle?: number
  /** Children (e.g., FABBadge) */
  children?: React.ReactNode
}

export const FABTrigger = React.forwardRef<HTMLButtonElement, FABTriggerProps>(
  (
    {
      icon,
      iconSize,
      label,
      ariaLabel,
      variant: variantProp,
      size: sizeProp,
      shape: shapeProp,
      rotateOnOpen = true,
      rotationAngle = 45,
      className,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const { 
      toggle, 
      isOpen, 
      variant: contextVariant, 
      size: contextSize, 
      shape: contextShape,
      disabled,
      items
    } = useFABContext()

    const variant = variantProp || contextVariant
    const size = sizeProp || contextSize
    const shape = shapeProp || contextShape

    // Resolve icon: if string, use cached dynamic import; otherwise use as-is
    const [IconComponent, setIconComponent] = React.useState<React.ComponentType<any> | null>(null)
    
    React.useEffect(() => {
      if (!icon || typeof icon !== "string") {
        setIconComponent(null)
        return
      }

      // Use cached icon loader for better performance
      loadIcon(icon)
        .then((Icon) => {
          setIconComponent(() => Icon)
        })
        .catch(() => {
          setIconComponent(() => Plus)
        })
    }, [icon])

    const iconElement = React.useMemo(() => {
      if (!icon) return null
      if (typeof icon === "string") {
        return IconComponent ? <IconComponent className={iconSize || "w-5 h-5"} /> : <Plus className={iconSize || "w-5 h-5"} />
      }
      return icon as React.ReactNode
    }, [icon, IconComponent, iconSize])

    const handleClick = React.useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
      if (!disabled) {
        onClick?.(e)
        toggle()
      }
    }, [disabled, onClick, toggle])

    const hasMenu = items && items.length > 0
    const hasIcon = !!icon
    const hasLabel = !!label

    return (
      <PopoverTrigger asChild>
        <Button
          ref={ref}
          type="button"
          onClick={handleClick}
          disabled={disabled}
          data-fab-button
          className={cn(
            fabTriggerVariants({ variant, size, shape }),
            disabled && "opacity-50 cursor-not-allowed",
            "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary",
            // Auto-adjust width for text content
            hasLabel && !hasIcon && shape !== "pill" && "w-auto px-6",
            hasLabel && hasIcon && shape !== "pill" && "w-auto px-4",
            className
          )}
          aria-label={ariaLabel || label || "Floating action button"}
          aria-expanded={hasMenu ? isOpen : undefined}
          aria-haspopup={hasMenu ? "menu" : undefined}
          aria-controls={hasMenu && isOpen ? "fab-menu" : undefined}
          aria-disabled={disabled}
          tabIndex={disabled ? -1 : 0}
          {...props}
        >
          {/* Icon */}
          {iconElement && (
            <span
              className={cn(
                "transition-transform duration-300 will-change-transform",
                rotateOnOpen && isOpen && `rotate-[${rotationAngle}deg]`,
                hasLabel && "mr-2"
              )}
              style={{
                transform: rotateOnOpen && isOpen ? `rotate(${rotationAngle}deg)` : undefined,
              }}
              aria-hidden="true"
            >
              {iconElement}
            </span>
          )}

          {/* Label */}
          {label && (
            <span className="font-semibold whitespace-nowrap">
              {label}
            </span>
          )}
          {children}
        </Button>
      </PopoverTrigger>
    )
  }
)

FABTrigger.displayName = "FABTrigger"