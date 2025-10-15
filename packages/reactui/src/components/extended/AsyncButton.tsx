import * as React from "react"
import { ExtendedButton, ExtendedButtonProps } from "./ExtendedButton"

/**
 * AsyncButton - Advanced button for complex async operations
 * Includes success states, error handling, and timeout management
 */

export interface AsyncButtonProps extends Omit<ExtendedButtonProps, 'loading' | 'success' | 'onError'> {
  /**
   * Async function to execute
   */
  onAsyncClick?: () => Promise<void>
  /**
   * Success message/text to show briefly
   */
  successText?: string
  /**
   * How long to show success state (ms)
   */
  successDuration?: number
  /**
   * Error message to show on failure
   */
  errorText?: string
  /**
   * How long to show error state (ms)
   */
  errorDuration?: number
  /**
   * Timeout for the async operation (ms)
   */
  timeout?: number
  /**
   * Callback for success
   */
  onSuccess?: () => void
  /**
   * Callback for error
   */
  onError?: (error: Error) => void
}

type ButtonState = 'idle' | 'loading' | 'success' | 'error'

export const AsyncButton = React.forwardRef<HTMLButtonElement, AsyncButtonProps>(
  ({
    onAsyncClick,
    successText = "Success!",
    successDuration = 2000,
    errorText = "Error!",
    errorDuration = 3000,
    timeout = 30000,
    onSuccess,
    onError,
    children,
    ...props
  }, ref) => {
    const [state, setState] = React.useState<ButtonState>('idle')
    const [errorMessage, setErrorMessage] = React.useState<string>('')
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const successTimeoutRef = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const errorTimeoutRef = React.useRef<ReturnType<typeof setTimeout>>(undefined)

    // Cleanup timeouts on unmount
    React.useEffect(() => {
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        if (successTimeoutRef.current) clearTimeout(successTimeoutRef.current)
        if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current)
      }
    }, [])

    const handleClick = React.useCallback(async () => {
      if (!onAsyncClick || state === 'loading') return

      setState('loading')
      setErrorMessage('')

      try {
        // Set up timeout
        const timeoutPromise = new Promise<never>((_, reject) => {
          timeoutRef.current = setTimeout(() => {
            reject(new Error(`Operation timed out after ${timeout}ms`))
          }, timeout)
        })

        // Race between the async operation and timeout
        await Promise.race([onAsyncClick(), timeoutPromise])

        // Success
        setState('success')
        onSuccess?.()

        // Reset to idle after success duration
        successTimeoutRef.current = setTimeout(() => {
          setState('idle')
        }, successDuration)

      } catch (error) {
        // Error
        const errorMsg = error instanceof Error ? error.message : errorText
        setErrorMessage(errorMsg)
        setState('error')
        onError?.(error instanceof Error ? error : new Error(String(error)))

        // Reset to idle after error duration
        errorTimeoutRef.current = setTimeout(() => {
          setState('idle')
          setErrorMessage('')
        }, errorDuration)
      } finally {
        // Clear timeout
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
      }
    }, [onAsyncClick, state, timeout, successDuration, errorDuration, onSuccess, onError, errorText])

    // Determine display properties based on state
    const getDisplayProps = () => {
      switch (state) {
        case 'loading':
          return { 
            loading: true, 
            loadingText: 'Loading...',
            children: children
          }
        case 'success':
          return { 
            success: true,
            children: successText
          }
        case 'error':
          return { 
            className: 'bg-red-600 hover:bg-red-700',
            children: errorMessage || errorText
          }
        default:
          return { children }
      }
    }

    const displayProps = getDisplayProps()

    return (
      <ExtendedButton
        ref={ref}
        onClick={handleClick}
        disabled={state === 'loading'}
        {...props}
        {...displayProps}
      />
    )
  }
)

AsyncButton.displayName = "AsyncButton"

export default AsyncButton