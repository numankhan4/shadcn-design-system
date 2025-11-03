"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useMultiStepContext } from "./multi-step-context"

export interface MultiStepListProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const MultiStepList = React.forwardRef<HTMLDivElement, MultiStepListProps>(
  ({ className, children, ...props }, ref) => {
    const { orientation, variant } = useMultiStepContext()

    return (
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "horizontal"
            ? cn(
                // Responsive horizontal layout
                "flex-row items-center",
                // On mobile, allow scrolling for many steps with hidden scrollbar
                "overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
                variant === "alternative-label" 
                  ? "justify-between w-full" 
                  : "gap-1 sm:gap-2"
              )
            : "flex-col gap-0",
          className
        )}
        role="tablist"
        aria-orientation={orientation}
        {...props}
      >
        {children}
      </div>
    )
  }
)

MultiStepList.displayName = "MultiStepList"