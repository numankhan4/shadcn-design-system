"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { MultiStepContextProvider, StepConfig, StepState } from "./multi-step-context"

export interface MultiStepRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  totalSteps: number
  activeStep?: number
  defaultActiveStep?: number
  onStepChange?: (step: number) => void
  orientation?: "horizontal" | "vertical"
  variant?: "default" | "alternative-label"
  linear?: boolean
  color?: "default" | "primary" | "secondary" | "success" | "destructive"
  size?: "sm" | "md" | "lg"
  activeStyle?: "outlined" | "filled"
  iconOnly?: boolean
  hideConnector?: boolean
}

export const MultiStepRoot = React.forwardRef<HTMLDivElement, MultiStepRootProps>(
  (
    {
      totalSteps,
      activeStep: controlledStep,
      defaultActiveStep = 0,
      onStepChange,
      orientation = "horizontal",
      variant = "default",
      linear = true,
      color = "primary",
      size = "md",
      activeStyle = "filled",
      iconOnly = false,
      hideConnector = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledStep !== undefined
    const [internalStep, setInternalStep] = React.useState(defaultActiveStep)
    const [completedSteps, setCompletedSteps] = React.useState<Set<number>>(new Set())
    const [steps, setSteps] = React.useState<Map<number, StepConfig>>(new Map())

    const activeStep = isControlled ? controlledStep : internalStep

    const handleStepChange = React.useCallback((step: number) => {
      // When navigating to a previous step, clear completion for current and future steps
      if (step < activeStep) {
        setCompletedSteps(prev => {
          const newSet = new Set(prev)
          // Remove the target step and all steps after it from completed
          for (let i = step; i < totalSteps; i++) {
            newSet.delete(i)
          }
          return newSet
        })
      }
      
      if (!isControlled) {
        setInternalStep(step)
      }
      onStepChange?.(step)
    }, [isControlled, onStepChange, activeStep, totalSteps])

    const completeStep = React.useCallback((step: number) => {
      setCompletedSteps(prev => new Set(prev).add(step))
    }, [])

    const resetStep = React.useCallback((step: number) => {
      setCompletedSteps(prev => {
        const newSet = new Set(prev)
        newSet.delete(step)
        return newSet
      })
    }, [])

    const goToNext = React.useCallback(() => {
      if (activeStep < totalSteps - 1) {
        handleStepChange(activeStep + 1)
      }
    }, [activeStep, totalSteps, handleStepChange])

    const goToPrevious = React.useCallback(() => {
      if (activeStep > 0) {
        // Reset completion state for current and future steps when going back
        setCompletedSteps(prev => {
          const newSet = new Set(prev)
          // Remove current step and all steps after it from completed
          for (let i = activeStep; i < totalSteps; i++) {
            newSet.delete(i)
          }
          return newSet
        })
        handleStepChange(activeStep - 1)
      }
    }, [activeStep, totalSteps, handleStepChange])

    const setStepConfig = React.useCallback((step: number, config: Partial<StepConfig>) => {
      setSteps(prev => {
        const newMap = new Map(prev)
        const existing = newMap.get(step) || {}
        newMap.set(step, { ...existing, ...config })
        return newMap
      })
    }, [])

    const getStepState = React.useCallback((step: number): StepState => {
      const stepConfig = steps.get(step)
      if (stepConfig?.error) return "error"
      // Active step takes priority over completed state
      if (step === activeStep) return "active"
      if (completedSteps.has(step)) return "complete"
      return "incomplete"
    }, [activeStep, completedSteps, steps])

    const canNavigateToStep = React.useCallback((step: number): boolean => {
      if (!linear) return true
      if (step <= activeStep) return true
      
      // In linear mode, can only go to next uncompleted step
      for (let i = 0; i < step; i++) {
        const stepConfig = steps.get(i)
        if (!stepConfig?.optional && !completedSteps.has(i)) {
          return false
        }
      }
      return true
    }, [linear, activeStep, completedSteps, steps])

    const value = React.useMemo(
      () => ({
        totalSteps,
        activeStep,
        completedSteps,
        setActiveStep: handleStepChange,
        completeStep,
        resetStep,
        goToNext,
        goToPrevious,
        orientation,
        variant,
        linear,
        color,
        size,
        activeStyle,
        iconOnly,
        hideConnector,
        steps,
        setStepConfig,
        getStepState,
        canNavigateToStep,
      }),
      [
        totalSteps,
        activeStep,
        completedSteps,
        handleStepChange,
        completeStep,
        resetStep,
        goToNext,
        goToPrevious,
        orientation,
        variant,
        linear,
        color,
        size,
        activeStyle,
        iconOnly,
        hideConnector,
        steps,
        setStepConfig,
        getStepState,
        canNavigateToStep,
      ]
    )

    return (
      <MultiStepContextProvider value={value}>
        <div
          ref={ref}
          className={cn(
            "flex w-full",
            orientation === "vertical" ? "flex-row gap-2 sm:gap-4" : "flex-col gap-3 sm:gap-4",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </MultiStepContextProvider>
    )
  }
)
MultiStepRoot.displayName = "MultiStepRoot"