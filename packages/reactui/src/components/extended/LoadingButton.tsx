import * as React from "react"
import { ExtendedButton, ExtendedButtonProps } from "./ExtendedButton"

/**
 * LoadingButton - A specialized button for async operations
 * Simplifies the most common use case of loading states
 */

export interface LoadingButtonProps extends Omit<ExtendedButtonProps, 'loading'> {
  /**
   * Loading state - automatically handled
   */
  loading?: boolean
  /**
   * Function to call when button is clicked
   * Can return a promise for automatic loading state management
   */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>
  /**
   * Text to show during loading
   */
  loadingText?: string
  /**
   * Auto-manage loading state based on async onClick
   */
  autoLoading?: boolean
}

export const LoadingButton = React.forwardRef<HTMLButtonElement, LoadingButtonProps>(
  ({ 
    loading: externalLoading = false,
    onClick,
    autoLoading = true,
    loadingText = "Loading...",
    children,
    ...props 
  }, ref) => {
    const [internalLoading, setInternalLoading] = React.useState(false)
    
    // Use external loading state if provided, otherwise use internal
    const isLoading = externalLoading || internalLoading

    const handleClick = React.useCallback(async (event: React.MouseEvent<HTMLButtonElement>) => {
      if (!onClick || isLoading) return
      
      try {
        if (autoLoading) {
          setInternalLoading(true)
        }
        
        const result = onClick(event)
        
        // If onClick returns a promise, wait for it
        if (result && typeof result.then === 'function') {
          await result
        }
      } catch (error) {
        // Handle error if needed
        console.error('LoadingButton onClick error:', error)
      } finally {
        if (autoLoading) {
          setInternalLoading(false)
        }
      }
    }, [onClick, isLoading, autoLoading])

    return (
      <ExtendedButton
        ref={ref}
        loading={isLoading}
        loadingText={loadingText}
        onClick={handleClick}
        {...props}
      >
        {children}
      </ExtendedButton>
    )
  }
)

LoadingButton.displayName = "LoadingButton"

export default LoadingButton