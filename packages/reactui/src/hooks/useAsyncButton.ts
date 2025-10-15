import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Hook for managing async button states
 * Provides a clean API for handling loading, success, and error states
 */

export interface UseAsyncButtonOptions {
  /**
   * Success message duration (ms)
   */
  successDuration?: number
  /**
   * Error message duration (ms)
   */
  errorDuration?: number
  /**
   * Timeout for async operations (ms)
   */
  timeout?: number
  /**
   * Callback for successful operations
   */
  onSuccess?: () => void
  /**
   * Callback for failed operations
   */
  onError?: (error: Error) => void
}

export type AsyncButtonState = 'idle' | 'loading' | 'success' | 'error'

export interface UseAsyncButtonReturn {
  /**
   * Current button state
   */
  state: AsyncButtonState
  /**
   * Whether button is currently loading
   */
  isLoading: boolean
  /**
   * Whether button is in success state
   */
  isSuccess: boolean
  /**
   * Whether button is in error state
   */
  isError: boolean
  /**
   * Current error message (if any)
   */
  error: string | null
  /**
   * Execute an async function with automatic state management
   */
  execute: (asyncFn: () => Promise<void>) => Promise<void>
  /**
   * Reset state to idle
   */
  reset: () => void
  /**
   * Set success state manually
   */
  setSuccess: () => void
  /**
   * Set error state manually
   */
  setError: (message: string) => void
}

export function useAsyncButton(options: UseAsyncButtonOptions = {}): UseAsyncButtonReturn {
  const {
    successDuration = 2000,
    errorDuration = 3000,
    timeout = 30000,
    onSuccess,
    onError,
  } = options

  const [state, setState] = useState<AsyncButtonState>('idle')
  const [error, setErrorMessage] = useState<string | null>(null)
  
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const successTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)
  const errorTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  // Cleanup timeouts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if (successTimeoutRef.current) clearTimeout(successTimeoutRef.current)
      if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current)
    }
  }, [])

  const reset = useCallback(() => {
    setState('idle')
    setErrorMessage(null)
    // Clear any pending timeouts
    if (successTimeoutRef.current) clearTimeout(successTimeoutRef.current)
    if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current)
  }, [])

  const setSuccess = useCallback(() => {
    setState('success')
    setErrorMessage(null)
    onSuccess?.()

    // Auto-reset after duration
    successTimeoutRef.current = setTimeout(() => {
      setState('idle')
    }, successDuration)
  }, [onSuccess, successDuration])

  const setError = useCallback((message: string) => {
    setState('error')
    setErrorMessage(message)
    
    const errorObj = new Error(message)
    onError?.(errorObj)

    // Auto-reset after duration
    errorTimeoutRef.current = setTimeout(() => {
      setState('idle')
      setErrorMessage(null)
    }, errorDuration)
  }, [onError, errorDuration])

  const execute = useCallback(async (asyncFn: () => Promise<void>) => {
    if (state === 'loading') return

    setState('loading')
    setErrorMessage(null)

    try {
      // Set up timeout
      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutRef.current = setTimeout(() => {
          reject(new Error(`Operation timed out after ${timeout}ms`))
        }, timeout)
      })

      // Race between the async operation and timeout
      await Promise.race([asyncFn(), timeoutPromise])

      // Success
      setSuccess()
    } catch (err) {
      // Error
      const errorMessage = err instanceof Error ? err.message : 'An error occurred'
      setError(errorMessage)
    } finally {
      // Clear timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [state, timeout, setSuccess, setError])

  return {
    state,
    isLoading: state === 'loading',
    isSuccess: state === 'success',
    isError: state === 'error',
    error,
    execute,
    reset,
    setSuccess,
    setError,
  }
}