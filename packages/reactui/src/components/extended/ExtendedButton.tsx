import * as React from "react"
import { cn } from "../../utils/cn"
import { Button } from "../ui/Button"
import { VariantProps } from "class-variance-authority"

// Compatible ButtonProps type for shadcn Button
export type ButtonProps = React.ComponentProps<"button"> & VariantProps<any> & { asChild?: boolean };

/**
 * Extended Button component with loading state and enhanced functionality
 * Built on top of shadcn Button to maintain compatibility and updatability
 */

export interface ExtendedButtonProps extends ButtonProps {
  /**
   * Loading state - shows spinner and disables button
   */
  loading?: boolean
  /**
   * Loading text to show instead of children when loading
   */
  loadingText?: string
  /**
   * Custom loading icon/spinner component
   */
  loadingIcon?: React.ReactNode
  /**
   * Position of the loading icon
   */
  loadingIconPosition?: "left" | "right"
  /**
   * Success state - briefly shows success state
   */
  success?: boolean
  /**
   * Success icon to show
   */
  successIcon?: React.ReactNode
  /**
   * Icon to show before/after text
   */
  icon?: React.ReactNode
  /**
   * Icon position
   */
  iconPosition?: "left" | "right"
}

// Default loading spinner component
const DefaultSpinner = ({ className }: { className?: string }) => (
  <svg
  className={cn("animate-spin size-4", className)}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
)

// Default success icon
const DefaultSuccessIcon = ({ className }: { className?: string }) => (
  <svg
    className={cn("h-4 w-4", className)}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

export const ExtendedButton = React.forwardRef<HTMLButtonElement, ExtendedButtonProps>(
  ({
    children,
    loading = false,
    loadingText,
    loadingIcon,
    loadingIconPosition = "left",
    success = false,
    successIcon,
    icon,
    iconPosition = "left",
    disabled,
    className,
    ...props
  }, ref) => {
    
    // Determine the current state
    const isDisabled = disabled || loading
    const displayText = loading && loadingText ? loadingText : children
    
    // Choose the appropriate icon
    let currentIcon: React.ReactNode = null
    
    if (success && !loading) {
      currentIcon = successIcon || <DefaultSuccessIcon />
    } else if (loading) {
      currentIcon = loadingIcon || <DefaultSpinner />
    } else if (icon) {
      currentIcon = icon
    }
    
    // Determine icon position
    const showIconLeft = currentIcon && (
      (loading && loadingIconPosition === "left") ||
      (!loading && iconPosition === "left")
    )
    const showIconRight = currentIcon && (
      (loading && loadingIconPosition === "right") ||
      (!loading && iconPosition === "right")
    )

    return (
      <Button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          success && "bg-green-600 hover:bg-green-700",
          className
        )}
        {...props}
      >
        {showIconLeft && (
          <span className={cn("flex items-center", displayText && "mr-2")}>
            {currentIcon}
          </span>
        )}
        
        {displayText}
        
        {showIconRight && (
          <span className={cn("flex items-center", displayText && "ml-2")}>
            {currentIcon}
          </span>
        )}
      </Button>
    )
  }
)

ExtendedButton.displayName = "ExtendedButton"

export default ExtendedButton