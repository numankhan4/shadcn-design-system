"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useFABContext } from "./fab-context"
import { Badge } from "../../ui/badge"
import type { VariantProps } from "class-variance-authority"

// Get Badge variant types
type BadgeVariant = "default" | "secondary" | "destructive" | "outline"

export interface FABBadgeProps extends Omit<React.ComponentProps<typeof Badge>, "variant"> {
  /** Badge count */
  count?: number | null
  /** Show badge even when count is 0 or null */
  showBadge?: boolean
  /** Max count to display (shows "99+" if exceeded) */
  maxCount?: number
  /** Show dot instead of count */
  dot?: boolean
  /** Badge variant (from Shadcn Badge component) */
  variant?: BadgeVariant
  /** Custom badge color (overrides variant) */
  color?: string
  /** Badge position offset */
  offset?: { x?: number; y?: number }
}

export const FABBadge = React.forwardRef<HTMLSpanElement, FABBadgeProps>(
  (
    {
      count = null,
      showBadge = true,
      maxCount = 99,
      dot = false,
      variant = "destructive",
      color,
      offset = { x: 0, y: 0 },
      className,
      ...props
    },
    ref
  ) => {
    const { size } = useFABContext()
    
    const shouldShow = showBadge && (count !== null || dot)

    if (!shouldShow) {
      return null
    }

    const displayCount = React.useMemo(() => {
      if (dot || count === null) return null
      if (count > maxCount) return `${maxCount}+`
      return count.toString()
    }, [count, maxCount, dot])

    // ARIA label for screen readers
    const ariaLabel = React.useMemo(() => {
      if (dot) return "Notification indicator"
      if (count === null) return undefined
      if (count === 0) return "No notifications"
      if (count === 1) return "1 notification"
      if (count > maxCount) return `More than ${maxCount} notifications`
      return `${count} notifications`
    }, [count, dot, maxCount])

    const sizeClasses = {
      sm: dot ? "w-2 h-2" : "min-w-[18px] h-[18px] text-[10px]",
      md: dot ? "w-2.5 h-2.5" : "min-w-[20px] h-[20px] text-xs",
      lg: dot ? "w-3 h-3" : "min-w-[22px] h-[22px] text-xs",
      xl: dot ? "w-3.5 h-3.5" : "min-w-[24px] h-[24px] text-sm",
    }

    return (
      <Badge
        ref={ref}
        variant={variant}
        className={cn(
          "absolute rounded-full flex items-center justify-center font-bold",
          "ring-2 ring-background",
          "transition-transform duration-200",
          dot ? "p-0" : "px-0.5",
          sizeClasses[size],
          className
        )}
        style={{
          backgroundColor: color || undefined,
          top: offset.y !== undefined ? `${offset.y}px` : "-4px",
          right: offset.x !== undefined ? `${offset.x}px` : "-4px",
        }}
        aria-label={ariaLabel}
        role="status"
        aria-live="polite"
        {...props}
      >
        {!dot && displayCount}
      </Badge>
    )
  }
)

FABBadge.displayName = "FABBadge"