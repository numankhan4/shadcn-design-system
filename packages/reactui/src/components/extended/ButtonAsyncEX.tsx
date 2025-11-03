/**
 * @file ButtonAsync Extended Component
 * @description Async button component with loading states, error handling, and accessibility
 * @generated 2025-10-22
 * @see {@link ../ui/Button.tsx} for base component
 *
 * Features:
 * - Automatic loading state management
 * - Success/Error state feedback
 * - Async onClick handler with Promise support
 * - Accessible loading indicators
 * - Configurable timeout and debounce
 * - Keyboard navigation support
 */

"use client";

import * as React from "react";
import {cva, type VariantProps} from "class-variance-authority";
import {extractVariants, mergeVariants} from "../../utils/extend-component";
import {cn} from "../../utils/cn";
import {Button as BaseButton, buttonVariants as coreButtonVariants} from "../ui/Button";

// ============================================================================
// Variants
// ============================================================================

/**
 * Base variants inherited from the core Button component
 */
const baseButtonAsyncVariants = coreButtonVariants;

/**
 * Extended variants for additional customization
 * Add your custom variants here
 */
const extraButtonAsyncVariants = cva("", {
    variants: {},
    defaultVariants: {},
});

/**
 * Merged variants combining base and extended variants
 */
const buttonAsyncVariants = mergeVariants(baseButtonAsyncVariants, extraButtonAsyncVariants);
extractVariants(BaseButton, buttonAsyncVariants);

// ============================================================================
// Types
// ============================================================================

/**
 * Button state for visual feedback
 */
export type ButtonState = "idle" | "loading" | "success" | "error";

/**
 * Async operation result
 */
export interface AsyncResult<T = unknown> {
    success: boolean;
    data?: T;
    error?: Error;
}

/**
 * Extended ButtonAsync component props
 * @interface
 */
export interface ExtendedButtonAsyncExtraProps extends VariantProps<typeof buttonAsyncVariants> {
    /** Async onClick handler - returns Promise */
    onClickAsync?: (event: React.MouseEvent<HTMLButtonElement>) => Promise<void> | Promise<AsyncResult>;

    /** Callback when async operation succeeds */
    onSuccess?: (data?: unknown) => void;

    /** Callback when async operation fails */
    onError?: (error: Error) => void;

    /** Loading state text (default: "Loading...") */
    loadingText?: React.ReactNode;

    /** Success state text */
    successText?: React.ReactNode;

    /** Error message to display below the button */
    error?: string;

    /** Show success state after completion (duration in ms, default: 2000) */
    successDuration?: number;

    /** Custom loader component */
    loader?: React.ReactNode;

    /** Disable button during loading */
    disableOnLoading?: boolean;

    /** Reset to idle state after error (duration in ms) */
    errorResetDuration?: number;

    /** External loading state control */
    isLoading?: boolean;

    /** Debounce delay in milliseconds */
    debounceMs?: number;
}

/**
 * Base props from the original Button component, excluding conflicting props
 */
type BaseProps = Omit<
    React.ComponentPropsWithoutRef<typeof BaseButton>,
    keyof VariantProps<typeof buttonAsyncVariants> | "onClick" | "onError"
>;

/**
 * Combined props for the ButtonAsync component
 */
export type ButtonAsyncProps = BaseProps & ExtendedButtonAsyncExtraProps;

// ============================================================================
// Helpers
// ============================================================================

/**
 * Default loader component
 */
const DefaultLoader: React.FC<{ size?: "sm" | "default" | "lg" }> = ({size = "default"}) => {
    const sizeClass = {
        sm: "size-3",
        default: "size-4",
        lg: "size-5",
    }[size];

    return (
        <svg
            className={cn("animate-spin", sizeClass)}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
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
    );
};

/**
 * Success icon component
 */
const SuccessIcon: React.FC = () => (
    <svg
        className="size-4"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <polyline points="20 6 9 17 4 12"/>
    </svg>
);

/**
 * Error icon component
 */
const ErrorIcon: React.FC = () => (
    <svg
        className="size-4"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <circle cx="12" cy="12" r="10"/>
        <line x1="15" y1="9" x2="9" y2="15"/>
        <line x1="9" y1="9" x2="15" y2="15"/>
    </svg>
);

// ============================================================================
// Component
// ============================================================================

/**
 * ButtonAsync Component
 *
 * @description
 * Async button with automatic loading state management, success/error feedback,
 * and full accessibility support. Handles Promise-based onClick handlers.
 *
 * @example
 * ```tsx
 * // Basic async operation
 * <ButtonAsync
 *   onClickAsync={async () => {
 *     await api.saveData();
 *   }}
 * >
 *   Save
 * </ButtonAsync>
 *
 * // With success/error callbacks
 * <ButtonAsync
 *   onClickAsync={async () => {
 *     const result = await api.submit();
 *     return { success: true, data: result };
 *   }}
 *   onSuccess={(data) => toast.success("Saved!")}
 *   onError={(error) => toast.error(error.message)}
 *   loadingText="Saving..."
 *   successText="Saved!"
 *   successDuration={3000}
 * >
 *   Submit
 * </ButtonAsync>
 *
 * // Custom loader
 * <ButtonAsync
 *   onClickAsync={handleSubmit}
 *   loader={<Spinner />}
 *   disableOnLoading
 * >
 *   Process
 * </ButtonAsync>
 * ```
 *
 * @see {@link ../ui/button.tsx} for base component documentation
 */
export const ButtonAsyncEX = React.forwardRef<HTMLButtonElement, ButtonAsyncProps>(
    (
        {
            error,
            variant,
            size,
            className,
            children,
            onClickAsync,
            onSuccess,
            onError,
            loadingText = "Loading...",
            successText,
            loader,
            disableOnLoading = true,
            successDuration = 2000,
            errorResetDuration = 3000,
            isLoading: externalLoading,
            debounceMs = 0,
            disabled,
            ...props
        },
        ref
    ) => {
        // State management
        const [buttonState, setButtonState] = React.useState<ButtonState>("idle");
        const [internalError, setInternalError] = React.useState<string | undefined>();

        // Determine actual loading state
        const isLoading = externalLoading ?? buttonState === "loading";
        const isSuccess = buttonState === "success";
        const isError = buttonState === "error";
        const hasError = Boolean(error || internalError);
        const errorMessage = error || internalError;

        // Auto-reset success state after duration (using useEffect - best practice)
        React.useEffect(() => {
            if (isSuccess && successDuration > 0) {
                const timer = setTimeout(() => {
                    setButtonState("idle");
                }, successDuration);

                // Cleanup function - best practice
                return () => clearTimeout(timer);
            }
        }, [isSuccess, successDuration]);

        // Auto-reset error state after duration (using useEffect - best practice)
        React.useEffect(() => {
            if (isError && errorResetDuration > 0) {
                const timer = setTimeout(() => {
                    setButtonState("idle");
                    setInternalError(undefined);
                }, errorResetDuration);

                // Cleanup function - best practice
                return () => clearTimeout(timer);
            }
        }, [isError, errorResetDuration]);

        /**
         * Handle async click with proper state management
         */
        const handleAsyncClick = React.useCallback(
            async (event: React.MouseEvent<HTMLButtonElement>) => {
                // Prevent default if we have an async handler
                if (onClickAsync) {
                    event.preventDefault();
                }

                // Set loading state
                setButtonState("loading");
                setInternalError(undefined);

                try {
                    // Execute async operation
                    const result = await onClickAsync?.(event);

                    // Check if result indicates success/failure
                    if (result && typeof result === "object" && "success" in result) {
                        if (result.success) {
                            setButtonState("success");
                            onSuccess?.(result.data);
                            // useEffect will handle auto-reset
                        } else {
                            setButtonState("error");
                            const errorObj = result.error || new Error("Operation failed");
                            setInternalError(errorObj.message);
                            onError?.(errorObj);
                            // useEffect will handle auto-reset
                        }
                    } else {
                        // No result or void result - assume success
                        setButtonState("success");
                        onSuccess?.(result);
                        // useEffect will handle auto-reset
                    }
                } catch (err) {
                    const error = err instanceof Error ? err : new Error(String(err));
                    setButtonState("error");
                    setInternalError(error.message);
                    onError?.(error);
                    // useEffect will handle auto-reset
                }
            },
            [onClickAsync, onSuccess, onError]
        );

        /**
         * Debounced click handler using useRef for debounce timer
         * This is a best practice for debouncing in React
         */
        const debounceTimerRef = React.useRef<NodeJS.Timeout | undefined>(undefined);

        const handleClick = React.useCallback(
            (event: React.MouseEvent<HTMLButtonElement>) => {
                if (debounceMs > 0) {
                    // Clear previous timer
                    if (debounceTimerRef.current) {
                        clearTimeout(debounceTimerRef.current);
                    }

                    // Set new timer
                    debounceTimerRef.current = setTimeout(() => {
                        handleAsyncClick(event);
                    }, debounceMs);
                } else {
                    // No debounce, execute immediately
                    handleAsyncClick(event);
                }
            },
            [handleAsyncClick, debounceMs]
        );

        // Cleanup debounce timer on unmount - best practice
        React.useEffect(() => {
            return () => {
                if (debounceTimerRef.current) {
                    clearTimeout(debounceTimerRef.current);
                }
            };
        }, []);

        /**
         * Get button content based on state
         */
        const getButtonContent = () => {
            // Normalize size for loader
            const loaderSize: "sm" | "default" | "lg" =
                size === "icon" || size === "icon-sm" || size === "icon-lg" || !size
                    ? "default"
                    : size;

            if (isLoading) {
                return (
                    <>
                        {loader || <DefaultLoader size={loaderSize}/>}
                        {loadingText && <span>{loadingText}</span>}
                    </>
                );
            }

            if (isSuccess && successText) {
                return (
                    <>
                        <SuccessIcon/>
                        <span>{successText}</span>
                    </>
                );
            }

            if (isError && errorMessage && !error) {
                return (
                    <>
                        <ErrorIcon/>
                        <span>{children}</span>
                    </>
                );
            }

            return children;
        };

        /**
         * Determine if button should be disabled
         */
        const isDisabled = disabled || (isLoading && disableOnLoading);

        /**
         * Get aria-live value based on state
         */
        const getAriaLive = (): "polite" | "off" => {
            if (isLoading || isSuccess || isError) return "polite";
            return "off";
        };

        return (
            <div className="inline-flex flex-col gap-1">
                <BaseButton
                    ref={ref}
                    variant={variant}
                    size={size}
                    disabled={isDisabled}
                    onClick={onClickAsync ? handleClick : undefined}
                    data-state={buttonState}
                    data-error={hasError}
                    aria-busy={isLoading}
                    aria-live={getAriaLive()}
                    aria-invalid={hasError ? true : undefined}
                    aria-describedby={hasError ? "buttonAsync-error" : undefined}
                    className={cn(
                        "relative transition-all",
                        isLoading && "cursor-wait",
                        isSuccess && "bg-green-600 hover:bg-green-600 dark:bg-green-700",
                        isError && hasError && "border-destructive",
                        className
                    )}
                    {...props}
                >
                    {getButtonContent()}
                </BaseButton>

                {/* Error message display */}
                {hasError && errorMessage && (
                    <p
                        id="buttonAsync-error"
                        className="text-destructive text-xs px-1"
                        data-slot="buttonAsync-error"
                        role="alert"
                        aria-live="assertive"
                    >
                        {errorMessage}
                    </p>
                )}
            </div>
        );
    }
);

// Set display name for debugging
ButtonAsyncEX.displayName = "ButtonAsync";

// ============================================================================
// Exports
// ============================================================================

export {
    baseButtonAsyncVariants,
    extraButtonAsyncVariants,
    buttonAsyncVariants
};
