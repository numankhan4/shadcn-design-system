"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useFABContext, FABItemConfig } from "./fab-context"
import { Button } from "../../ui/Button"
import { Plus } from "lucide-react"
import { loadIcon } from "./icon-cache"

export interface FABItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Unique identifier */
  id: string
  /** Item label */
  label: string
  /** Icon name from lucide-react (e.g., "Edit", "Share2", "Heart") or custom React element. Defaults to "Plus" */
  icon?: string | React.ReactNode
  /** Icon size class (e.g., "w-5 h-5") */
  iconSize?: string
  /** Click handler */
  onClick?: () => void
  /** Link href (renders as anchor) */
  href?: string
  /** Open link in new tab */
  target?: string
  /** Custom variant */
  variant?: "primary" | "secondary" | "success" | "warning" | "destructive"
  /** Children (e.g., FABLabel) */
  children?: React.ReactNode
}

export const FABItem = React.forwardRef<HTMLButtonElement, FABItemProps>(
  (
    {
      id,
      label,
      icon,
      iconSize,
      onClick,
      href,
      target,
      variant,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const { registerItem, unregisterItem, onItemClick, size, shape } = useFABContext()

    // Resolve icon - support both string names and React elements with cached dynamic import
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
      if (!icon) return <Plus className={iconSize || "w-5 h-5"} />
      if (typeof icon === "string") {
        return IconComponent ? <IconComponent className={iconSize || "w-5 h-5"} /> : <Plus className={iconSize || "w-5 h-5"} />
      }
      return icon as React.ReactNode
    }, [icon, IconComponent, iconSize])

    // Register item on mount
    React.useEffect(() => {
      const itemConfig: FABItemConfig = {
        id,
        label,
        icon,
        onClick,
        disabled,
        variant,
        href,
      }
      registerItem(itemConfig)

      return () => {
        unregisterItem(id)
      }
    }, [id, label, icon, onClick, disabled, variant, href, registerItem, unregisterItem])

    const handleClick = React.useCallback(() => {
      if (!disabled && onClick) {
        const itemConfig: FABItemConfig = {
          id,
          label,
          icon,
          onClick,
          disabled,
          variant,
          href,
        }
        onItemClick?.(itemConfig)
      }
    }, [disabled, onClick, id, label, icon, variant, href, onItemClick])

    const sizeClasses = {
      sm: "h-10 w-10",
      md: "h-12 w-12",
      lg: "h-14 w-14",
      xl: "h-16 w-16",
    }

    const variantClasses = {
      primary: "bg-primary text-primary-foreground hover:bg-primary/90",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      success: "bg-green-600 text-white hover:bg-green-700",
      warning: "bg-amber-600 text-white hover:bg-amber-700",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
    }

    const shapeClasses = {
      circle: "rounded-full",
      square: "rounded-lg",
      pill: "rounded-full",
    }

    const baseClasses = cn(
      "relative inline-flex items-center justify-center",
      "font-medium shadow-sm hover:shadow-lg",
      "transition-all duration-200 active:scale-95",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      sizeClasses[size],
      shapeClasses[shape],
      variant ? variantClasses[variant] : "bg-background dark:bg-background hover:bg-accent dark:hover:bg-accent border border-border dark:border-border text-primary hover:text-primary/70",
      className
    )

    // Handle keyboard activation
    const handleKeyDown = React.useCallback((e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        handleClick()
      }
    }, [handleClick])

    // Render as link if href provided
    if (href) {
      return (
        <div className="overflow-visible">
          <Button
            asChild
            size="icon"
            variant="outline"
            className={baseClasses}
            role="menuitem"
            aria-label={label}
            tabIndex={0}
          >
            <a 
              href={href} 
              target={target} 
              onClick={handleClick}
              onKeyDown={handleKeyDown}
            >
              {iconElement}
            </a>
          </Button>
          {children}
        </div>
      )
    }

    // Render as button
    return (
      <div className="relative inline-flex items-center group overflow-visible">
        <Button
          ref={ref}
          type="button"
          size="icon"
          variant="outline"
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className={baseClasses}
          role="menuitem"
          aria-label={label}
          aria-disabled={disabled}
          tabIndex={0}
          {...props}
        >
          {iconElement}
        </Button>
        {children}
      </div>
    )
  }
)

FABItem.displayName = "FABItem"

// Memoize FABItem to prevent unnecessary re-renders
export const MemoizedFABItem = React.memo(FABItem, (prevProps, nextProps) => {
  // Custom comparison for better performance
  return (
    prevProps.id === nextProps.id &&
    prevProps.label === nextProps.label &&
    prevProps.icon === nextProps.icon &&
    prevProps.disabled === nextProps.disabled &&
    prevProps.variant === nextProps.variant &&
    prevProps.onClick === nextProps.onClick &&
    prevProps.className === nextProps.className
  )
})