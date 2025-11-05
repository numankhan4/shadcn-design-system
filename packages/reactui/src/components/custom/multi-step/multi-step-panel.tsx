"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useMultiStepContext } from "./multi-step-context"

// Container for all panels
export interface MultiStepPanelsProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const MultiStepPanels = React.forwardRef<HTMLDivElement, MultiStepPanelsProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("w-full min-h-[200px] sm:min-h-[250px]", className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

MultiStepPanels.displayName = "MultiStepPanels"

// Individual panel for each step
export interface MultiStepPanelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  step: number
  keepMounted?: boolean
}

export const MultiStepPanel = React.forwardRef<HTMLDivElement, MultiStepPanelProps>(
  ({ step, keepMounted = false, className, children, ...props }, ref) => {
    const { activeStep } = useMultiStepContext()
    const isActive = activeStep === step

    if (!isActive && !keepMounted) {
      return null
    }

    return (
      <div
        ref={ref}
        role="tabpanel"
        hidden={!isActive}
        aria-hidden={!isActive}
        className={cn(
          "w-full",
          !isActive && keepMounted && "hidden",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

MultiStepPanel.displayName = "MultiStepPanel"

// Panel specifically for vertical stepper (with expandable content)
export interface MultiStepContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  step: number
  TransitionProps?: {
    unmountOnExit?: boolean
  }
}

export const MultiStepContent = React.forwardRef<HTMLDivElement, MultiStepContentProps>(
  (
    { 
      step, 
      TransitionProps = { unmountOnExit: true },
      className, 
      children, 
      ...props 
    },
    ref
  ) => {
    const { activeStep, orientation } = useMultiStepContext()
    const isActive = activeStep === step
    const keepMounted = !TransitionProps.unmountOnExit

    if (orientation !== "vertical") {
      console.warn("MultiStepContent should only be used with vertical orientation")
    }

    if (!isActive && !keepMounted) {
      return null
    }

    return (
      <div
        ref={ref}
        role="region"
        aria-hidden={!isActive}
        className={cn(
          "pl-12 pb-4 pr-4",
          !isActive && keepMounted && "hidden",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

MultiStepContent.displayName = "MultiStepContent"