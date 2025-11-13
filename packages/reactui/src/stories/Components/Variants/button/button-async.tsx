import * as React from 'react';
import { useState, useCallback } from 'react';
import { Button } from '../../../../components/ui/Button';
import { Loader2, Check, X } from '@c4/shad-icons';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export type ButtonState = "idle" | "loading" | "success" | "error";

export interface ButtonAsyncProps 
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onError'> {
  /** Async onClick handler - returns Promise */
  onClickAsync?: (event: React.MouseEvent<HTMLButtonElement>) => Promise<void>;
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
  /** Reset to idle state after error (duration in ms) */
  errorResetDuration?: number;
  /** Button variant */
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  /** Button size */
  size?: 'default' | 'sm' | 'lg' | 'icon';
  children?: React.ReactNode;
}

export const ButtonAsync: React.FC<ButtonAsyncProps> = (props) => {
  const {
    onClickAsync,
    onSuccess,
    onError,
    loadingText = "Loading...",
    successText,
    error,
    successDuration = 2000,
    errorResetDuration = 3000,
    variant = 'default',
    size = 'default',
    disabled,
    children,
    className,
    ...restProps
  } = props;
  const [state, setState] = useState<ButtonState>("idle");
  const [localError, setLocalError] = useState<string | null>(null);

  const handleClick = useCallback(async (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!onClickAsync || state === "loading") return;

    try {
      setState("loading");
      setLocalError(null);
      
      await onClickAsync(event);
      
      setState("success");
      onSuccess?.();
      
      if (successDuration > 0) {
        setTimeout(() => setState("idle"), successDuration);
      }
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err));
      setState("error");
      setLocalError(errorObj.message);
      onError?.(errorObj);
      
      if (errorResetDuration > 0) {
        setTimeout(() => {
          setState("idle");
          setLocalError(null);
        }, errorResetDuration);
      }
    }
  }, [onClickAsync, state, onSuccess, onError, successDuration, errorResetDuration]);

  const getContent = () => {
    switch (state) {
      case "loading":
        return (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {loadingText}
          </>
        );
      case "success":
        return (
          <>
            <Check className="mr-2 h-4 w-4" />
            {successText || children}
          </>
        );
      case "error":
        return (
          <>
            <X className="mr-2 h-4 w-4" />
            {children}
          </>
        );
      default:
        return children;
    }
  };

  const currentError = error || localError;
  const hasError = Boolean(currentError);

  return (
    <div className="space-y-2">
      <Button
        variant={state === "error" ? "destructive" : variant}
        size={size}
        disabled={disabled || state === "loading"}
        onClick={handleClick}
        data-state={state}
        aria-invalid={hasError}
        aria-describedby={hasError ? "button-async-error" : undefined}
        className={cn(
          state === "success" && "bg-green-600 hover:bg-green-700 border-green-600",
          className
        )}
        {...restProps}
      >
        {getContent()}
      </Button>
      
      {hasError && (
        <p
          id="button-async-error"
          className="text-destructive text-sm"
          role="alert"
          aria-live="polite"
        >
          {currentError}
        </p>
      )}
    </div>
  );
};

// Usage Examples:
// <ButtonAsync 
//   onClickAsync={async () => { await saveData(); }}
//   loadingText="Saving..."
//   successText="Saved!"
// >
//   Save Changes
// </ButtonAsync>