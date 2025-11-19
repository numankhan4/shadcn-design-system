"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useFABContext } from "./fab-context"

export interface FABLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Label text */
  children: React.ReactNode
  /** Label position relative to button */
  position?: "left" | "right" | "top" | "bottom"
}

export const FABLabel = React.forwardRef<HTMLSpanElement, FABLabelProps>(
  (
    {
      children,
      position = "left",
      className,
      ...props
    },
    ref
  ) => {
    const { isOpen, menuDirection } = useFABContext()

    // Auto-show on hover for left/right menu directions, but only when menu is open
    const showOnHover = isOpen && (menuDirection === "left" || menuDirection === "right")

    const positionClasses = {
      left: "right-full mr-3",
      right: "left-full ml-3",
      top: "bottom-full mb-3",
      bottom: "top-full mt-3",
    }

    return (
      <span
        ref={ref}
        className={cn(
          "absolute whitespace-nowrap",
          "px-3 py-1.5 rounded-md",
          "bg-foreground text-background text-sm font-medium",
          "shadow-lg",
          "transition-all duration-200",
          "pointer-events-none",
          showOnHover 
            ? "opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100"
            : isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95",
          positionClasses[position],
          className
        )}
        role="tooltip"
        {...props}
      >
        {children}
        
        {/* Arrow */}
        <span
          className="absolute w-2 h-2 bg-foreground transform rotate-45"
          style={{
            [position === "left" ? "right" : position === "right" ? "left" : position === "top" ? "bottom" : "top"]: "-4px",
            [position === "left" || position === "right" ? "top" : "left"]: "50%",
            [position === "left" || position === "right" ? "marginTop" : "marginLeft"]: "-4px",
          }}
          aria-hidden="true"
        />
      </span>
    )
  }
)

FABLabel.displayName = "FABLabel"