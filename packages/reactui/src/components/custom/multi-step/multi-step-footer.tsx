"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useMultiStepContext } from "./multi-step-context"
import { Button } from "../../ui/Button"

export interface MultiStepFooterProps
  extends React.HTMLAttributes<HTMLDivElement> {
  showBack?: boolean
  showNext?: boolean
  showSkip?: boolean
  backLabel?: string
  nextLabel?: string
  skipLabel?: string
  finishLabel?: string
  onBack?: () => void
  onNext?: () => void
  onSkip?: () => void
  onFinish?: () => void
  nextDisabled?: boolean
  backDisabled?: boolean
}

export const MultiStepFooter = React.forwardRef<HTMLDivElement, MultiStepFooterProps>(
  (
    {
      showBack = true,
      showNext = true,
      showSkip = false,
      backLabel = "Back",
      nextLabel = "Next",
      skipLabel = "Skip",
      finishLabel = "Finish",
      onBack,
      onNext,
      onSkip,
      onFinish,
      nextDisabled = false,
      backDisabled = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const {
      activeStep,
      totalSteps,
      goToPrevious,
      goToNext,
      completeStep,
      steps,
    } = useMultiStepContext()

    const isFirstStep = activeStep === 0
    const isLastStep = activeStep === totalSteps - 1
    const currentStepConfig = steps.get(activeStep)
    const isOptional = currentStepConfig?.optional ?? false

    const handleBack = () => {
      if (onBack) {
        onBack()
      } else {
        goToPrevious()
      }
    }

    const handleNext = () => {
      if (onNext) {
        onNext()
      } else {
        completeStep(activeStep)
        goToNext()
      }
    }

    const handleSkip = () => {
      if (onSkip) {
        onSkip()
      } else {
        goToNext()
      }
    }

    const handleFinish = () => {
      if (onFinish) {
        onFinish()
      } else {
        completeStep(activeStep)
      }
    }

    // Custom children override default buttons
    if (children) {
      return (
        <div
          ref={ref}
          className={cn("flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-2 pt-4", className)}
          {...props}
        >
          {children}
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={cn("flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-2 pt-4", className)}
        {...props}
      >
        <div className="flex gap-2 order-2 sm:order-1">
          {showBack && !isFirstStep && (
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={backDisabled}
              className="flex-1 sm:flex-none"
            >
              {backLabel}
            </Button>
          )}
        </div>

        <div className="flex gap-2 order-1 sm:order-2">
          {showSkip && isOptional && !isLastStep && (
            <Button
              type="button"
              variant="ghost"
              onClick={handleSkip}
              className="flex-1 sm:flex-none"
            >
              {skipLabel}
            </Button>
          )}

          {showNext && !isLastStep && (
            <Button
              type="button"
              onClick={handleNext}
              disabled={nextDisabled}
              className="flex-1 sm:flex-none"
            >
              {nextLabel}
            </Button>
          )}

          {showNext && isLastStep && (
            <Button
              type="button"
              onClick={handleFinish}
              disabled={nextDisabled}
              className="flex-1 sm:flex-none"
            >
              {finishLabel}
            </Button>
          )}
        </div>
      </div>
    )
  }
)

MultiStepFooter.displayName = "MultiStepFooter"