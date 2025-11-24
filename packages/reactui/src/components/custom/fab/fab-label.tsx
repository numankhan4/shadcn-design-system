"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useFABContext } from "./fab-context"

export interface FABLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Label text */
  children: React.ReactNode
  /** Label position relative to button - will auto-adjust if no space */
  position?: "left" | "right" | "top" | "bottom" | "auto"
}

export const FABLabel = React.forwardRef<HTMLSpanElement, FABLabelProps>(
  (
    {
      children,
      position = "auto",
      className,
      ...props
    },
    ref
  ) => {
    const { isOpen, menuDirection } = useFABContext()
    const labelRef = React.useRef<HTMLSpanElement>(null)
    const [calculatedPosition, setCalculatedPosition] = React.useState<"left" | "right" | "top" | "bottom">("left")

    // Auto-show on hover for all menu directions when menu is open
    const showOnHover = isOpen

    // Auto-detect best position based on available space
    React.useEffect(() => {
      if (position !== "auto" || !labelRef.current || !isOpen) {
        if (position !== "auto") {
          setCalculatedPosition(position)
        }
        return
      }

      const element = labelRef.current
      const rect = element.getBoundingClientRect()
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight

      // Check available space in each direction
      const spaceLeft = rect.left
      const spaceRight = viewportWidth - rect.right
      const spaceTop = rect.top
      const spaceBottom = viewportHeight - rect.bottom

      // Determine best position based on menu direction and available space
      let bestPosition: "left" | "right" | "top" | "bottom" = "left"

      if (menuDirection === "up" || menuDirection === "down") {
        // For vertical menus, prefer horizontal labels
        if (spaceRight > 200) {
          bestPosition = "right"
        } else if (spaceLeft > 200) {
          bestPosition = "left"
        } else if (spaceRight > spaceLeft) {
          bestPosition = "right"
        } else {
          bestPosition = "left"
        }
      } else {
        // For horizontal menus, prefer vertical labels
        if (spaceBottom > 100) {
          bestPosition = "bottom"
        } else if (spaceTop > 100) {
          bestPosition = "top"
        } else if (spaceBottom > spaceTop) {
          bestPosition = "bottom"
        } else {
          bestPosition = "top"
        }
      }

      setCalculatedPosition(bestPosition)
    }, [isOpen, position, menuDirection])

    const finalPosition = position === "auto" ? calculatedPosition : position

    const positionClasses = {
      left: "right-full mr-3",
      right: "left-full ml-3",
      top: "bottom-full mb-3",
      bottom: "top-full mt-3",
    }

    return (
      <span
        ref={React.useMemo(() => {
          return (node: HTMLSpanElement) => {
            labelRef.current = node
            if (typeof ref === 'function') {
              ref(node)
            } else if (ref) {
              ref.current = node
            }
          }
        }, [ref])}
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
          positionClasses[finalPosition],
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
            [finalPosition === "left" ? "right" : finalPosition === "right" ? "left" : finalPosition === "top" ? "bottom" : "top"]: "-4px",
            [finalPosition === "left" || finalPosition === "right" ? "top" : "left"]: "50%",
            [finalPosition === "left" || finalPosition === "right" ? "marginTop" : "marginLeft"]: "-4px",
          }}
          aria-hidden="true"
        />
      </span>
    )
  }
)

FABLabel.displayName = "FABLabel"