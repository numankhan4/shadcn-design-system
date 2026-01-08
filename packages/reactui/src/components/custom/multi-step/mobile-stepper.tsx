"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { Button } from "../../ui/Button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Progress } from "../../ui/progress"

export interface MobileStepperProps
  extends React.HTMLAttributes<HTMLDivElement> {
  steps: number
  activeStep: number
  variant?: "text" | "dots" | "progress"
  position?: "top" | "bottom" | "static"
  onBack?: () => void
  onNext?: () => void
  backButtonDisabled?: boolean
  nextButtonDisabled?: boolean
  showBackButton?: boolean
  showNextButton?: boolean
  backButton?: React.ReactNode
  nextButton?: React.ReactNode
}

export const MobileStepper = React.forwardRef<HTMLDivElement, MobileStepperProps>(
  (
    {
      steps,
      activeStep,
      variant = "dots",
      position = "bottom",
      onBack,
      onNext,
      backButtonDisabled = false,
      nextButtonDisabled = false,
      showBackButton = true,
      showNextButton = true,
      backButton,
      nextButton,
      className,
      ...props
    },
    ref
  ) => {
    const renderProgress = () => {
      switch (variant) {
        case "text":
          return (
            <div className="text-sm font-medium">
              Step {activeStep + 1} of {steps}
            </div>
          )

        case "dots":
          return (
            <div className="flex gap-2">
              {Array.from({ length: steps }).map((_, index) => (
                <div
                  key={index}
                  className={cn(
                    "h-2 w-2 rounded-full transition-all",
                    index === activeStep
                      ? "bg-primary w-4"
                      : "bg-muted"
                  )}
                  aria-current={index === activeStep ? "step" : undefined}
                />
              ))}
            </div>
          )

        case "progress":
          return (
            <div className="flex-1 mx-4">
              <Progress 
                value={((activeStep + 1) / steps) * 100} 
                className="h-1"
                aria-label={`Step ${activeStep + 1} of ${steps}`}
              />
            </div>
          )
      }
    }

    const positionClasses = {
      top: "fixed top-0 left-0 right-0 z-50",
      bottom: "fixed bottom-0 left-0 right-0 z-50",
      static: "relative"
    }

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-between gap-4 px-4 py-3 bg-background dark:bg-transparent border-t",
          positionClasses[position],
          className
        )}
        role="navigation"
        aria-label="Mobile stepper"
        {...props}
      >
        {showBackButton && (
          backButton || (
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              disabled={backButtonDisabled || activeStep === 0}
              aria-label="Back"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          )
        )}

        {renderProgress()}

        {showNextButton && (
          nextButton || (
            <Button
              variant="ghost"
              size="icon"
              onClick={onNext}
              disabled={nextButtonDisabled || activeStep === steps - 1}
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          )
        )}
      </div>
    )
  }
)

MobileStepper.displayName = "MobileStepper"