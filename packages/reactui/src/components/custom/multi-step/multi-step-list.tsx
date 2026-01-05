"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useMultiStepContext } from "./multi-step-context"

export interface MultiStepListProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const MultiStepList = React.forwardRef<HTMLDivElement, MultiStepListProps>(
  ({ className, children, ...props }, ref) => {
    const { orientation, variant } = useMultiStepContext()

    // For vertical steppers, don't use tablist role since content is nested
    // For horizontal steppers, use tablist for proper keyboard navigation
    const ariaRole = orientation === "vertical" ? undefined : "tablist"

    return (
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "horizontal"
            ? cn(
                // Responsive horizontal layout
                "flex-row items-start",
                // On mobile, allow scrolling for many steps with hidden scrollbar
                "overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
                variant === "alternative-label" 
                  ? "justify-between w-full" 
                  : "gap-1 sm:gap-2"
              )
            : "flex-col gap-0",
          className
        )}
        role={ariaRole}
        aria-orientation={ariaRole ? orientation : undefined}
        {...props}
      >
        {children}
      </div>
    )
  }
)

MultiStepList.displayName = "MultiStepList"