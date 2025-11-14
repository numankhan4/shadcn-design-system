"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { cva, type VariantProps } from "class-variance-authority"
import { Button } from "../../ui/Button"
import { Input } from "../../ui/Input"
import { Pencil, X, Check } from "lucide-react"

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
      variant: {
        primary: "",
        secondary: "",
        destructive: "",
        outline: "",
        ghost: "",
      },
    },
    defaultVariants: {
      size: "base",
      variant: "primary",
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
      variant = "primary",
      className,
      required = false,
      validate,
      maxLength,
      inputProps,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const isControlled = controlledValue !== undefined
    const [internalValue, setInternalValue] = React.useState(defaultValue)
    const [editValue, setEditValue] = React.useState("")
    const [isEditing, setIsEditing] = React.useState(false)
    const [isHovered, setIsHovered] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)
    const inputRef = React.useRef<HTMLInputElement>(null)

    const value = isControlled ? controlledValue : internalValue

    // Focus input when entering edit mode
    React.useEffect(() => {
      if (isEditing && inputRef.current) {
        inputRef.current.focus()
        inputRef.current.select()
      }
    }, [isEditing])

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

      if (!isControlled) {
        setInternalValue(editValue)
      }
      onChange?.(editValue)
      onSave?.(editValue)
      setIsEditing(false)
      setError(null)
    }, [editValue, required, validate, isControlled, onChange, onSave])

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
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value
        if (maxLength && newValue.length > maxLength) return
        setEditValue(newValue)
        if (error) setError(null)
      },
      [maxLength, error]
    )

  const displayValue = value || placeholder
  const isEmpty = !value

    // Preview mode (not editing)
    if (!isEditing) {
      return (
        <div
          ref={ref}
          className={cn(
            inlineEditVariants({ size, variant }),
            // Hover border with rounded-xl, pencil inline (no absolute)
            "group cursor-pointer border border-transparent hover:border-input rounded-xl transition-colors pr-2",
            disabled && "opacity-50 cursor-not-allowed",
            className
          )}
          onClick={handleEditStart}
          onMouseEnter={() => !disabled && setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label={ariaLabel || "Edit value"}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !disabled) {
              e.preventDefault()
              handleEditStart()
            }
          }}
          {...props}
        >
          <span
            className={cn(
              "flex-1 px-3 py-1.5",
              isEmpty && "text-muted-foreground"
            )}
          >
            {displayValue}
          </span>
          {isHovered && !disabled && (
            <Pencil
              className={cn(
                "text-muted-foreground/80 group-hover:text-foreground transition-colors",
                size === "xs" && "size-3",
                size === "sm" && "size-3.5",
                size === "base" && "size-4",
                size === "lg" && "size-5",
                size === "xl" && "size-6"
              )}
            />
          )}
        </div>
      )
    }

    // Tailwind v4 compliant editing layout (no absolute positioning for action bar)
    const buttonBase = "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive rounded-xl"
    const cancelClasses = cn(
      buttonBase,
      "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 py-2 px-4"
    )
    const saveClasses = cn(
      buttonBase,
      variant === "destructive"
        ? "bg-destructive text-destructive-foreground hover:bg-destructive/90 py-2 px-4"
        : "bg-primary text-primary-foreground hover:bg-primary/90 py-2 px-4"
    )

    const iconButtonBase = cn(
      buttonBase,
      "size-9 p-0 border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50"
    )
    const iconSaveClasses = cn(
      buttonBase,
      "size-9 p-0",
      variant === "destructive"
        ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
        : "bg-primary text-primary-foreground hover:bg-primary/90"
    )

    return (
      <div
        ref={ref}
        className={cn("inline-flex flex-col items-end w-full", className)}
        {...props}
      >
        {/* Input field (top section) */}
        <input
          ref={inputRef}
          value={editValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={disabled || loading}
          placeholder={placeholder}
          aria-label={ariaLabel || "Edit value"}
          aria-invalid={!!error}
          maxLength={maxLength}
          {...inputProps}
          className={cn(
            // Reference classes from Tailwind v4 snippet
            "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input w-full min-w-0 border bg-transparent shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive flex-1 focus-visible:ring-[2px] rounded-tl-lg rounded-tr-lg rounded-bl-lg relative z-[3]",
            // Size adjustments mapped from existing variant system
            size === "xs" && "h-6 px-2 py-0.5 text-xs",
            size === "sm" && "h-8 px-2.5 py-1 text-sm",
            size === "base" && "h-9 px-3 py-2 text-base md:text-sm",
            size === "lg" && "h-10 px-3.5 py-2 text-lg",
            size === "xl" && "h-12 px-4 py-2.5 text-xl",
            error && "border-destructive",
            className
          )}
        />
        {/* Action bar (bottom section) */}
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
                aria-label="Cancel"
                className={iconButtonBase}
              >
                <X className="size-4" />
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={loading}
                aria-label="Save"
                className={iconSaveClasses}
              >
                <Check className="size-4" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                aria-label="Cancel"
                className={cancelClasses}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={loading}
                aria-label="Save"
                className={saveClasses}
              >
                Save
              </button>
            </>
          )}
        </div>
        {error && (
          <p className="mt-2 text-sm text-destructive" role="alert">
            {error}
          </p>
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
