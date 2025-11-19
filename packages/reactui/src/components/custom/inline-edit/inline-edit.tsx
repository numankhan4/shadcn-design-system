"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { cva, type VariantProps } from "class-variance-authority"
import { Button } from "../../ui/Button"
import { Input } from "../../ui/Input"
import { PenLine, X, Check } from "lucide-react"

const inlineEditVariants = cva(
  "inline-flex items-center transition-all outline-none",
  {
    variants: {
      size: {
        xs: "text-xs min-h-6 gap-1",
        sm: "text-sm min-h-8 gap-1.5",
        base: "text-base min-h-9 gap-2",
        lg: "text-lg min-h-10 gap-2",
        xl: "text-xl min-h-12 gap-2.5",
      },
    },
    defaultVariants: {
      size: "base",
    },
  }
)

const inputVariants = cva(
  "flex-1",
  {
    variants: {
      size: {
        xs: "h-6 px-2 py-0.5 text-xs",
        sm: "h-8 px-2.5 py-1 text-sm",
        base: "h-9 px-3 py-1 text-base md:text-sm",
        lg: "h-10 px-3.5 py-1.5 text-lg",
        xl: "h-12 px-4 py-2 text-xl",
      },
    },
    defaultVariants: {
      size: "base",
    },
  }
)

const buttonSizeMap = {
  xs: "icon-sm" as const,
  sm: "icon-sm" as const,
  base: "icon" as const,
  lg: "icon-lg" as const,
  xl: "icon-lg" as const,
}

export interface InlineEditProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
    VariantProps<typeof inlineEditVariants> {
  /** The current value of the inline edit field */
  value?: string
  /** Default value for uncontrolled component */
  defaultValue?: string
  /** Callback fired when the value changes */
  onChange?: (value: string) => void
  /** Callback fired when edit mode is activated */
  onEditStart?: () => void
  /** Callback fired when edit is saved */
  onSave?: (value: string) => void
  /** Callback fired when edit is cancelled */
  onCancel?: () => void
  /** Placeholder text when value is empty */
  placeholder?: string
  /** Whether the component is disabled */
  disabled?: boolean
  /** Whether the component is in a loading state */
  loading?: boolean
  /** Whether to show icon buttons (tick/cross) instead of text buttons */
  iconMode?: boolean
  /** Custom aria-label for accessibility */
  "aria-label"?: string
  /** Prevent scroll when auto-focusing (useful for startWithEditViewOpen) */
  preventScrollOnFocus?: boolean
  /** Whether to require confirmation before saving */
  requireConfirmation?: boolean
  /** Input props to pass to the input element */
  inputProps?: React.ComponentProps<"input">
  /** Whether the value is required (shows error if empty on save) */
  required?: boolean
  /** Custom validation function */
  validate?: (value: string) => boolean | string
  /** Maximum length of the input */
  maxLength?: number
  /** Accessible label for the field (advanced API) */
  label?: string
  /** Label shown in read view trigger (advanced API) */
  editButtonLabel?: React.ReactNode
  /** Render prop for custom edit view (receives field props & ref) */
  editView?: (
    fieldProps: {
      value: string
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
      onBlur?: (e: React.FocusEvent<any>) => void
      onKeyDown: (e: React.KeyboardEvent<any>) => void
      disabled: boolean
      isInvalid?: boolean
      placeholder?: string
      autoFocus?: boolean
      errorMessage?: string | null
    },
    ref: React.Ref<any>
  ) => React.ReactNode
  /** Render prop for custom read view */
  readView?: () => React.ReactNode
  /** Callback when value confirmed (advanced API) */
  onConfirm?: (value: string) => void
  /** Keep edit view open on blur (advanced API) */
  keepEditViewOpenOnBlur?: boolean
  /** Make read view fit container width (advanced API) */
  readViewFitContainerWidth?: boolean
  /** Hide action buttons (advanced API) */
  hideActionButtons?: boolean
  /** Start with edit view open (advanced API) */
  startWithEditViewOpen?: boolean
  /** Disable automatic focus/select when entering edit mode */
  autoFocusOnEdit?: boolean
  /** Custom label for the save button */
  saveButtonLabel?: React.ReactNode
  /** Custom label for the cancel button */
  cancelButtonLabel?: React.ReactNode
  /** Extra class names for the save button */
  saveButtonClassName?: string
  /** Extra class names for the cancel button */
  cancelButtonClassName?: string
  /** Props spread onto the save button */
  saveButtonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>
  /** Props spread onto the cancel button */
  cancelButtonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>
  /** Size for save button (independent of field size) */
  saveButtonSize?: "sm" | "md" | "lg"
  /** Size for cancel button (independent of field size) */
  cancelButtonSize?: "sm" | "md" | "lg"
}

export const InlineEdit = React.forwardRef<HTMLDivElement, InlineEditProps>(
  (
    {
      value: controlledValue,
      defaultValue = "",
      onChange,
      onEditStart,
      onSave,
      onCancel,
      placeholder = "Click to edit",
      disabled = false,
      loading = false,
      iconMode = false,
      size = "base",
      className,
      required = false,
      validate,
      maxLength,
      inputProps,
      "aria-label": ariaLabel,
      label,
      editButtonLabel,
      editView,
      readView,
      onConfirm,
      keepEditViewOpenOnBlur,
      readViewFitContainerWidth,
      hideActionButtons,
      startWithEditViewOpen,
      preventScrollOnFocus = false,
      autoFocusOnEdit = true,
      saveButtonLabel,
      cancelButtonLabel,
      saveButtonClassName,
      cancelButtonClassName,
      saveButtonProps,
      cancelButtonProps,
      saveButtonSize = "md",
      cancelButtonSize = "md",
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined
    const [internalValue, setInternalValue] = React.useState(defaultValue)
    const [editValue, setEditValue] = React.useState("")
    const [isEditing, setIsEditing] = React.useState(startWithEditViewOpen || false)
    const [isHovered, setIsHovered] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)
    const inputRef = React.useRef<any>(null)

    const value = isControlled ? controlledValue : internalValue

    // Focus input when entering edit mode
    React.useEffect(() => {
      if (isEditing && autoFocusOnEdit && inputRef.current) {
        if (preventScrollOnFocus) {
          inputRef.current.focus({ preventScroll: true })
        } else {
          inputRef.current.focus()
        }
        inputRef.current.select()
      }
    }, [isEditing, preventScrollOnFocus, autoFocusOnEdit])

    // Explicitly blur on mount if edit view starts open but auto focus is disabled.
    // This covers environments (e.g., Storybook / browser heuristics) that may
    // still place focus into the first text input automatically.
    React.useEffect(() => {
      if (startWithEditViewOpen && !autoFocusOnEdit && inputRef.current) {
        // If the input somehow received focus, remove it.
        if (document.activeElement === inputRef.current) {
          inputRef.current.blur()
        }
      }
    }, [startWithEditViewOpen, autoFocusOnEdit])

    const handleEditStart = React.useCallback(() => {
      if (disabled || loading) return
      setEditValue(value || "")
      setIsEditing(true)
      setError(null)
      onEditStart?.()
    }, [disabled, loading, value, onEditStart])

    const handleSave = React.useCallback(() => {
      // Validate required
      if (required && !editValue.trim()) {
        setError("This field is required")
        return
      }

      // Custom validation
      if (validate) {
        const validationResult = validate(editValue)
        if (validationResult !== true) {
          setError(typeof validationResult === "string" ? validationResult : "Invalid value")
          return
        }
      }

      // Update internal value for uncontrolled mode
      if (!isControlled) {
        setInternalValue(editValue)
      }
      
      // Call callbacks
      onChange?.(editValue)
      onSave?.(editValue) // Legacy API
      onConfirm?.(editValue) // Advanced API
      
      // Exit edit mode
      setIsEditing(false)
      setError(null)
    }, [editValue, required, validate, isControlled, onChange, onSave, onConfirm])

    const handleCancel = React.useCallback(() => {
      setEditValue(value || "")
      setIsEditing(false)
      setError(null)
      onCancel?.()
    }, [value, onCancel])

    const handleKeyDown = React.useCallback(
      (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault()
          handleSave()
        } else if (e.key === "Escape") {
          e.preventDefault()
          handleCancel()
        }
      },
      [handleSave, handleCancel]
    )

    const handleInputChange = React.useCallback(
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const newValue = e.target.value
        if (maxLength && newValue.length > maxLength) return
        setEditValue(newValue)
        if (error) setError(null)
      },
      [maxLength, error]
    )

  const displayValue = value || placeholder
  const isEmpty = !value

    // READ VIEW (not editing) – advanced render prop support
    if (!isEditing) {
      const readContent = readView
        ? readView()
        : (
            <span
              className={cn(
                "flex-1 px-3 py-1.5",
                isEmpty && "text-muted-foreground"
              )}
            >
              {editButtonLabel || displayValue}
            </span>
          )
      return (
        <div
          ref={ref}
          className={cn(
            inlineEditVariants({ size }),
            // ensure vertical centering even if some global style injects flex-start
            "group cursor-pointer border border-transparent hover:border-input rounded-xl transition-colors items-start",
            readViewFitContainerWidth && "w-full",
            disabled && "opacity-50 cursor-not-allowed",
            className
          )}
          onClick={handleEditStart}
          onMouseEnter={() => !disabled && setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label={ariaLabel || label || "Edit value"}
          aria-disabled={disabled}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !disabled) {
              e.preventDefault()
              handleEditStart()
            }
          }}
          {...props}
        >
          {readContent}
            {isHovered && !disabled && (
                <PenLine
                    className={cn(
                        "mr-2 text-muted-foreground/80 group-hover:text-foreground transition-colors pointer-events-none shrink-0",
                        size === "xs" && "mt-1 size-3",
                        size === "sm" && "mt-2 size-3.5",
                        size === "base" && "mt-3 size-4",
                        size === "lg" && "mt-3 size-5",
                        size === "xl" && "mt-3 size-6"
                    )}
                    aria-hidden="true"
                />
            )}
        </div>
      )
    }

    // EDIT VIEW – advanced render prop support with fieldProps
    const fieldProps = {
      value: editValue,
      onChange: handleInputChange,
      // Only auto-save on blur when action buttons are hidden.
      // When action buttons are visible we avoid cancelling on blur so the click on Save works after focus leaves the input.
      onBlur: keepEditViewOpenOnBlur
        ? undefined
        : hideActionButtons
          ? (e: React.FocusEvent<any>) => handleSave()
          : undefined,
      onKeyDown: handleKeyDown,
      disabled: disabled || loading,
      placeholder,
      autoFocus: true,
      isInvalid: !!error,
      errorMessage: error || undefined,
    }

    const editContent = editView
      ? editView(fieldProps, inputRef)
      : (
          <input
            ref={inputRef}
            {...fieldProps}
            aria-label={ariaLabel || label || "Edit value"}
            aria-invalid={!!error}
            maxLength={maxLength}
            {...inputProps}
            className={cn(
              "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input w-full min-w-0 border bg-transparent shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex-1 focus-visible:ring-[2px]",
              hideActionButtons ? "rounded-none rounded-t-lg rounded-bl-lg" : "rounded-none rounded-t-lg rounded-bl-lg relative z-[3]",
              size === "xs" && "h-6 px-2 py-0.5 text-xs",
              size === "sm" && "h-8 px-2.5 py-1 text-sm",
              size === "base" && "h-9 px-3 py-2 text-base md:text-sm",
              size === "lg" && "h-10 px-3.5 py-2 text-lg",
              size === "xl" && "h-12 px-4 py-2.5 text-xl",
              error && "border-destructive",
              className
            )}
          />
        )

    // Tailwind v4 compliant action bar styles
    const buttonBase = "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive rounded-xl"
    const actionSizeMap: Record<"sm"|"md"|"lg", string> = {
      sm: "px-3 py-1 text-xs",
      md: "px-4 py-2 text-sm",
      lg: "px-5 py-3 text-base",
    }
    const cancelClasses = cn(
      buttonBase,
      "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
      actionSizeMap[cancelButtonSize],
      cancelButtonClassName
    )
    const saveClasses = cn(
      buttonBase,
      "bg-primary text-primary-foreground hover:bg-primary/90",
      actionSizeMap[saveButtonSize],
      saveButtonClassName
    )

    const iconButtonBase = cn(
      buttonBase,
      "size-9 p-0 border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50"
    )
    const iconSaveClasses = cn(
      buttonBase,
      "size-9 p-0 bg-primary text-primary-foreground hover:bg-primary/90"
    )

    return (
      <div
        ref={ref}
        className={cn("inline-flex flex-col items-end w-full", className)}
        {...props}
      >
        {/* Edit field */}
        {editContent}
        
        {/* Action bar (conditionally shown) */}
        {!hideActionButtons && (
        <div
          className={cn(
            "inline-flex items-center gap-2 border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 px-2 py-1 shadow-sm ring-1 ring-border/50 -mt-px rounded-bl-lg rounded-br-lg text-right justify-end",
            disabled && "opacity-50"
          )}
        >
          {iconMode ? (
            <>
              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                aria-label="Cancel editing"
                aria-disabled={loading}
                className={iconButtonBase}
              >
                <X className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={loading}
                aria-label="Save changes"
                aria-disabled={loading}
                className={iconSaveClasses}
              >
                <Check className="size-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                aria-label="Cancel editing"
                aria-disabled={loading}
                className={cancelClasses}
                {...cancelButtonProps}
              >
                {cancelButtonLabel ?? "Cancel"}
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={loading}
                aria-label="Save changes"
                aria-disabled={loading}
                className={saveClasses}
                {...saveButtonProps}
              >
                {saveButtonLabel ?? "Save"}
              </button>
            </>
          )}
          </div>
        )}

        {maxLength && (
          <p className="mt-1 text-xs text-muted-foreground self-end">
            {editValue.length}/{maxLength}
          </p>
        )}
      </div>
    )
  }
)

InlineEdit.displayName = "InlineEdit"
