"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useMultiStepContext } from "./multi-step-context"
import { Check, AlertCircle } from "lucide-react"

export interface MultiStepItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick"> {
  step: number
  label?: string
  description?: string
  optional?: boolean
  icon?: React.ReactNode
  completed?: boolean
  error?: boolean
  disabled?: boolean
  onClick?: (step: number) => void
  "data-is-last"?: boolean
}

export const MultiStepItem = React.forwardRef<HTMLDivElement, MultiStepItemProps>(
  (
    {
      step,
      label,
      description,
      optional,
      icon,
      completed: completedProp,
      error: errorProp,
      disabled,
      onClick,
      className,
      "data-is-last": isLast,
      children,
      ...props
    },
    ref
  ) => {
    const {
      activeStep,
      setActiveStep,
      completedSteps,
      color,
      size,
      variant,
      orientation,
      linear,
      activeStyle,
      iconOnly,
      hideConnector,
      canNavigateToStep,
      setStepConfig,
      getStepState,
    } = useMultiStepContext()

    // Register step configuration
    React.useEffect(() => {
      setStepConfig(step, { label, description, optional, error: errorProp })
    }, [step, label, description, optional, errorProp, setStepConfig])

    const stepState = getStepState(step)
    const isActive = activeStep === step
    // If step is active, it's not completed (even if in completedSteps set)
    const isCompleted = completedProp ?? (completedSteps.has(step) && !isActive)
    const hasError = errorProp ?? stepState === "error"
    const isDisabled = disabled ?? (linear && !canNavigateToStep(step))
    const isClickable = !isDisabled && !isActive

    const handleClick = () => {
      if (isClickable) {
        onClick?.(step)
        setActiveStep(step)
      }
    }

    // Size classes - responsive sizing
    const iconSizeClasses = iconOnly ? {
      sm: "w-5 h-5 sm:w-6 sm:h-6",
      md: "w-6 h-6 sm:w-7 sm:h-7",
      lg: "w-7 h-7 sm:w-8 sm:h-8"
    } : {
      sm: "w-7 h-7 sm:w-8 sm:h-8 text-xs",
      md: "w-9 h-9 sm:w-10 sm:h-10 text-sm sm:text-base",
      lg: "w-10 h-10 sm:w-12 sm:h-12 text-base sm:text-lg"
    }

    // Color classes - using standard Tailwind colors
    const getColorClasses = () => {
      if (iconOnly) {
        // Icon-only mode: no borders or backgrounds, just colored icons
        if (hasError) {
          return "text-destructive"
        }
        if (isCompleted) {
          const colorMap = {
            default: "text-muted-foreground",
            primary: "text-primary",
            secondary: "text-secondary",
            success: "text-green-600",
            destructive: "text-destructive"
          }
          return colorMap[color]
        }
        if (isActive) {
          const colorMap = {
            default: "text-muted-foreground",
            primary: "text-primary",
            secondary: "text-secondary",
            success: "text-green-600",
            destructive: "text-destructive"
          }
          return colorMap[color]
        }
        return "text-muted-foreground"
      }
      
      // Standard mode with borders and backgrounds
      if (hasError) {
        return "border-destructive bg-destructive text-destructive-alt"
      }
      if (isCompleted) {
        const colorMap = {
          default: "border-muted-foreground bg-muted-foreground text-white",
          primary: "border-primary bg-primary text-primary-foreground",
          secondary: "border-secondary bg-secondary text-secondary-foreground",
          success: "border-green-600 bg-green-600 text-white",
          destructive: "border-destructive bg-destructive text-destructive-foreground"
        }
        return colorMap[color]
      }
      if (isActive) {
        if (activeStyle === "outlined") {
          const colorMap = {
            default: "border-muted-foreground text-muted-foreground bg-white dark:bg-gray-950",
            primary: "border-primary text-primary bg-white dark:bg-gray-950",
            secondary: "border-secondary text-secondary bg-white dark:bg-gray-950",
            success: "border-green-600 text-green-600 bg-white dark:bg-gray-950",
            destructive: "border-destructive text-destructive bg-white dark:bg-gray-950"
          }
          return colorMap[color]
        } else {
          // filled style
          const colorMap = {
            default: "border-muted-foreground bg-muted-foreground text-white",
            primary: "border-primary bg-primary text-primary-foreground",
            secondary: "border-secondary bg-secondary text-secondary-foreground",
            success: "border-green-600 bg-green-600 text-white",
            destructive: "border-destructive bg-destructive text-destructive-foreground"
          }
          return colorMap[color]
        }
      }
      return "border-muted text-muted-foreground bg-background"
    }
    const getConnectorColor = (completed: boolean) => {
      if (!completed) return "bg-muted"

      const connectorColorMap = {
        default: "bg-muted-foreground",
        primary: "bg-primary",
        secondary: "bg-secondary",
        success: "bg-green-600",
        destructive: "bg-destructive",
      }

      return connectorColorMap[color]
    }


    const renderIcon = () => {
      if (hasError) return <AlertCircle className={iconOnly ? "w-full h-full" : "w-4 h-4"} />
      if (isCompleted) return <Check className={iconOnly ? "w-full h-full" : "w-4 h-4"} />
      if (icon) return iconOnly ? <div className="w-full h-full flex items-center justify-center">{icon}</div> : icon
      return iconOnly ? null : step + 1
    }

    const renderConnector = () => {
      if (orientation === "vertical") {
        return (
          <div
            className={cn(
              "w-1 flex-1 min-h-8 sm:min-h-10",
              isCompleted ? "bg-primary" : "bg-muted"
            )}
          />
        )
      }
      return (
        <div
          className={cn(
            "h-1 flex-1 min-w-4 sm:min-w-8",
            isCompleted ? "bg-primary" : "bg-muted"
          )}
        />
      )
    }

    // Vertical stepper layout
    if (orientation === "vertical") {
      return (
        <div ref={ref} className={cn("flex", className)} {...props}>
          {/* Left side: Icon and connector */}
          <div className="flex flex-col items-center mr-3 sm:mr-4">
            <div
              className={cn(
                "flex items-center justify-center transition-all duration-200 shrink-0",
                !iconOnly && "border-2 rounded-full",
                iconSizeClasses[size],
                getColorClasses(),
                isClickable && "cursor-pointer hover:opacity-80",
                isDisabled && "opacity-50 cursor-not-allowed"
              )}
              onClick={handleClick}
              aria-label={label}
              aria-current={isActive ? "step" : undefined}
              aria-disabled={isDisabled}
            >
              {renderIcon()}
            </div>
            {!isLast && !hideConnector && renderConnector()}
          </div>

          {/* Right side: Label and content */}
          <div className="flex-1 pb-6 sm:pb-8">
            <div
              className={cn("cursor-pointer", isClickable && "hover:opacity-80")}
              onClick={handleClick}
            >
              <h3 className={cn(
                "text-sm sm:text-base font-medium mb-1",
                isActive && "text-primary-alt",
                hasError && "text-destructive-alt",
                isDisabled && "text-muted-foreground"
              )}>
                {label}
              </h3>
              {description && !isActive && (
                <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
              )}
              {optional && !isCompleted && !hasError && (
                <span className="text-xs text-muted-foreground">Optional</span>
              )}
            </div>

            {/* Content area - children for vertical */}
            {children}
          </div>
        </div>
      )
    }

    // Horizontal layouts (default and alternative-label)
    return (
      <div
        ref={ref}
        className={cn(
          "flex",
          variant === "alternative-label" ? "flex-col items-center flex-1" : "flex-1 items-center flex-row gap-2",
          className
        )}
        {...props}
      >
        {/* Alternative Label Layout */}
        {variant === "alternative-label" ? (
          <>
            <div className="relative w-full flex items-center justify-center min-w-[60px] sm:min-w-[80px]">
              {/* Connector line - left side */}
              {!hideConnector && step > 0 && (
                <div
                  className={cn(
                    "absolute right-1/2 left-0 h-1 top-1/2 -translate-y-1/2",
                    completedSteps.has(step - 1) ? "bg-primary" : "bg-muted"
                  )}
                />
              )}

              {/* Step Icon */}
              <div
                className={cn(
                  "flex items-center justify-center transition-all duration-200 shrink-0 relative z-10",
                  !iconOnly && "border-2 rounded-full bg-background",
                  iconSizeClasses[size],
                  getColorClasses(),
                  isClickable && "cursor-pointer hover:opacity-80",
                  isDisabled && "opacity-50 cursor-not-allowed"
                )}
                onClick={handleClick}
                role="tab"
                aria-selected={isActive}
                aria-disabled={isDisabled}
                tabIndex={isDisabled ? -1 : 0}
              >
                {renderIcon()}
              </div>

              {/* Connector line - right side */}
              {!hideConnector && !isLast && (
                <div
                  className={cn(
                    "absolute left-1/2 right-0 h-1 top-1/2 -translate-y-1/2",
                    completedSteps.has(step) ? "bg-primary" : "bg-muted"
                  )}
                />
              )}
            </div>

            {/* Step Label - responsive text */}
            {label && (
              <div className="flex flex-col items-center text-center mt-1.5 sm:mt-2 px-1">
                <span
                  className={cn(
                    "text-xs sm:text-sm transition-colors line-clamp-2",
                    isActive && "font-semibold",
                    hasError && "text-destructive",
                    isDisabled && "text-muted-foreground"
                  )}
                >
                  {label}
                </span>
                {description && (
                  <span className="hidden sm:block text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {description}
                  </span>
                )}
                {optional && !isCompleted && !hasError && (
                  <span className="hidden sm:block text-xs text-muted-foreground mt-0.5">
                    Optional
                  </span>
                )}
              </div>
            )}
          </>
        ) : (
          /* Default Horizontal Layout */
          <>
            <div
              className="flex items-center gap-1.5 sm:gap-2 shrink-0"
              onClick={handleClick}
              role="tab"
              aria-selected={isActive}
              aria-disabled={isDisabled}
              tabIndex={isDisabled ? -1 : 0}
            >
              {/* Step Icon */}
              <div
                className={cn(
                  "flex items-center justify-center transition-all duration-200 shrink-0",
                  !iconOnly && "border-2 rounded-full",
                  iconSizeClasses[size],
                  getColorClasses(),
                  isClickable && "cursor-pointer hover:opacity-80",
                  isDisabled && "opacity-50 cursor-not-allowed"
                )}
              >
                {renderIcon()}
              </div>

              {/* Step Label - hide on very small screens if many steps */}
              {label && (
                <div className="flex flex-col max-w-[120px] sm:max-w-none">
                  <span
                    className={cn(
                      "text-xs sm:text-sm transition-colors truncate",
                      isActive && "font-semibold",
                      hasError && "text-destructive",
                      isDisabled && "text-muted-foreground"
                    )}
                  >
                    {label}
                  </span>
                  {description && (
                    <span className="hidden md:block text-xs text-muted-foreground mt-0.5 truncate">
                      {description}
                    </span>
                  )}
                  {optional && !isCompleted && !hasError && (
                    <span className="hidden md:block text-xs text-muted-foreground mt-0.5">
                      Optional
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Connector */}
            {!hideConnector && renderConnector()}
          </>
        )}
      </div>
    )
  }
)

MultiStepItem.displayName = "MultiStepItem"