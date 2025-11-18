import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../../utils/cn";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { Button } from "../../ui/Button";
import { Input } from "../../ui/Input";
import { Label } from "../../ui/label";
import {
  ColorPicker,
  type ColorPickerProps,
} from ".";

const triggerVariants = cva(
  "sb-unstyled inline-flex items-center gap-2 rounded-md border border-[color:var(--color-picker-border,var(--border))] bg-background text-sm font-medium text-foreground shadow-sm transition-[color,background-color,border-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      size: {
        xs: "h-8 px-3 text-xs",
        sm: "h-9 px-3",
        base: "h-10 px-4",
        lg: "h-11 px-4 text-base",
        xl: "h-12 px-4 text-base",
      },
      variant: {
        primary:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "hover:bg-muted/40",
        ghost:
          "border-transparent bg-transparent hover:bg-muted/50",
      },
      loading: {
        true: "cursor-progress",
        false: "",
      },
    },
    defaultVariants: {
      size: "base",
      variant: "outline",
      loading: false,
    },
  }
);

const swatchVariants = cva(
  "pointer-events-none rounded-md border border-[color:var(--color-picker-border,var(--border))] shadow-xs",
  {
    variants: {
      size: {
        xs: "h-3.5 w-3.5",
        sm: "h-4 w-4",
        base: "h-4.5 w-4.5",
        lg: "h-5 w-5",
        xl: "h-6 w-6",
      },
    },
    defaultVariants: {
      size: "base",
    },
  }
);

const helperTextVariants = cva("text-xs", {
  variants: {
    state: {
      default: "text-muted-foreground",
      error: "text-destructive",
    },
  },
  defaultVariants: {
    state: "default",
  },
});

type TriggerVariants = VariantProps<typeof triggerVariants>;

type PickerOverrides = Partial<
  Omit<ColorPickerProps, "value" | "onChange" | "defaultValue">
>;

type FieldMode = "button" | "input";

export interface ColorPickerFieldProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">,
    Pick<TriggerVariants, "size" | "variant"> {
  /** Current color value in HEX format */
  value?: string;
  /** Default color value */
  defaultValue?: string;
  /** Callback when color changes */
  onChange?: (value: string) => void;
  /** Hidden input name for form integration */
  name?: string;
  /** Label rendered above the trigger */
  label?: string;
  /** Optional supporting text */
  helperText?: string;
  /** Optional error message */
  errorText?: string;
  /** Display mode for the trigger */
  mode?: FieldMode;
  /** Disable interactions */
  disabled?: boolean;
  /** Show loading visuals and block interaction */
  loading?: boolean;
  /** Popover placement side */
  popoverSide?: "top" | "right" | "bottom" | "left";
  /** Popover alignment */
  popoverAlign?: "start" | "center" | "end";
  /** Additional className for PopoverContent */
  popoverClassName?: string;
  /** Additional props forwarded to ColorPicker */
  colorPickerProps?: PickerOverrides;
  /** Called when popover open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Focused state outline variant */
  status?: "default" | "error";
  /** Optional id for the input element */
  id?: string;
}

type ColorPickerFieldElement = HTMLButtonElement | HTMLInputElement;

interface TriggerCommonProps {
  value: string;
  swatchColor: string;
  size: NonNullable<TriggerVariants["size"]>;
  disabled?: boolean;
  loading?: boolean;
  "aria-haspopup"?: React.AriaAttributes["aria-haspopup"];
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
  "aria-describedby"?: string;
  id?: string;
  onClick?: React.MouseEventHandler<ColorPickerFieldElement>;
  onKeyDown?: React.KeyboardEventHandler<ColorPickerFieldElement>;
  onFocus?: React.FocusEventHandler<ColorPickerFieldElement>;
  onBlur?: React.FocusEventHandler<ColorPickerFieldElement>;
}

const ColorPickerButtonTrigger = React.forwardRef<
  HTMLButtonElement,
  TriggerCommonProps & {
    variant: NonNullable<TriggerVariants["variant"]>;
    helperText?: string;
    errorText?: string;
  }
>(({ value, swatchColor, size, variant, disabled, loading, ...props }, ref) => {
  return (
    <Button
      ref={ref}
      type="button"
      variant="outline"
      disabled={disabled || loading}
      className={cn(
        triggerVariants({ size, variant, loading }),
        "justify-between"
      )}
      {...props}
    >
      <span className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(swatchVariants({ size }))}
          style={{ backgroundColor: swatchColor }}
        />
        <span className="font-mono tracking-tight">{value}</span>
      </span>
      {loading ? (
        <span
          aria-hidden="true"
          className="inline-flex size-4 items-center justify-center"
        >
          <span className="size-3 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
        </span>
      ) : (
        <span className="text-xs text-muted-foreground">Edit</span>
      )}
    </Button>
  );
});
ColorPickerButtonTrigger.displayName = "ColorPickerButtonTrigger";

const INPUT_SIZE_CONFIG: Record<
  NonNullable<TriggerVariants["size"]>,
  { input: string; swatch: string; spinner: string }
> = {
  xs: {
    input: "h-8 pl-9 text-xs",
    swatch: "left-3 h-3.5 w-3.5",
    spinner: "right-3 size-3",
  },
  sm: {
    input: "h-9 pl-10 text-sm",
    swatch: "left-3.5 h-4 w-4",
    spinner: "right-3.5 size-3.5",
  },
  base: {
    input: "h-10 pl-11 text-sm",
    swatch: "left-3.5 h-4.5 w-4.5",
    spinner: "right-4 size-4",
  },
  lg: {
    input: "h-11 pl-[52px] text-base",
    swatch: "left-4 h-5 w-5",
    spinner: "right-4 size-4",
  },
  xl: {
    input: "h-12 pl-[56px] text-base",
    swatch: "left-4 h-6 w-6",
    spinner: "right-4 size-4",
  },
};

const ColorPickerInputTrigger = React.forwardRef<
  HTMLInputElement,
  TriggerCommonProps & { status: "default" | "error" }
>(({ value, swatchColor, size, disabled, loading, status, ...props }, ref) => {
  const config = INPUT_SIZE_CONFIG[size];
  return (
    <div className="sb-unstyled relative w-full">
      <Input
        ref={ref}
        value={value}
        readOnly
        disabled={disabled || loading}
        className={cn(
          "font-mono tracking-tight",
          config.input,
          status === "error" && "border-destructive focus-visible:ring-destructive/30"
        )}
        {...props}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-md border border-[color:var(--color-picker-border,var(--border))] shadow-xs",
          config.swatch
        )}
        style={{ backgroundColor: swatchColor }}
      />
      {loading && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2",
            config.spinner
          )}
        >
          <span className="size-full animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
        </span>
      )}
    </div>
  );
});
ColorPickerInputTrigger.displayName = "ColorPickerInputTrigger";

export const ColorPickerField = React.forwardRef<
  ColorPickerFieldElement,
  ColorPickerFieldProps
>((props, forwardedRef) => {
  const {
    value,
    defaultValue = "#522424",
    onChange,
    name,
    label,
    helperText,
    errorText,
    mode = "button",
    size = "base",
    variant = "outline",
    disabled = false,
    loading = false,
    popoverSide = "bottom",
    popoverAlign = "start",
    popoverClassName,
    colorPickerProps,
    onOpenChange,
    status = "default",
    id,
    className,
    style,
    ...rest
  } = props;

  const generatedId = React.useId();
  const inputId = id ?? `${generatedId}-color-picker`;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = errorText ? `${inputId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  const [open, setOpen] = React.useState(false);

  const resolvedSize = (size ?? "base") as NonNullable<TriggerVariants["size"]>;
  const resolvedVariant = (variant ?? "outline") as NonNullable<TriggerVariants["variant"]>;

  const [currentValue, setCurrentValue] = useControllableColor({
    value,
    defaultValue,
    onChange,
  });

  const handleColorChange = React.useCallback(
    (hex: string) => {
      if (disabled || loading) return;
      setCurrentValue(hex);
    },
    [disabled, loading, setCurrentValue]
  );

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      if (disabled || loading) return;
      setOpen(next);
      onOpenChange?.(next);
    },
    [disabled, loading, onOpenChange]
  );

  const swatchColor = currentValue;

  const triggerAria = {
    "aria-haspopup": "dialog" as const,
    "aria-expanded": open,
    "aria-controls": `${inputId}-popover`,
    "aria-describedby": describedBy,
  };

  const mergedTriggerRef = useMergedRef(forwardedRef);

  const closeOnEscape = React.useCallback(
    (event: React.KeyboardEvent<ColorPickerFieldElement>) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleOpenChange(false);
      }
    },
    [handleOpenChange]
  );

  const openOnEnter = React.useCallback(
    (event: React.KeyboardEvent<ColorPickerFieldElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleOpenChange(true);
      }
    },
    [handleOpenChange]
  );

  const {
    size: overriddenPickerSize,
    className: overriddenPickerClassName,
    ...pickerRest
  } = colorPickerProps ?? {};

  const pickerSize = overriddenPickerSize ?? mapFieldSizeToPicker(resolvedSize);
  const pickerClassName = cn("w-[320px] max-w-full", overriddenPickerClassName);

  const combinedStyle = React.useMemo<React.CSSProperties>(() => {
    const base = {
      "--color-picker-border": "var(--theme-border,var(--border))",
    } as React.CSSProperties;
    return style ? { ...base, ...style } : base;
  }, [style]);

  const triggerElement =    
    mode === "input" ? (
      <ColorPickerInputTrigger
        ref={mergedTriggerRef as React.Ref<HTMLInputElement>}
        id={inputId}
        value={currentValue}
        swatchColor={swatchColor}
        size={resolvedSize}
        disabled={disabled}
        loading={loading}
        status={status}
        onFocus={() => handleOpenChange(true)}
        onClick={() => handleOpenChange(true)}
        onKeyDown={(event) => {
          if (event.key === "Tab") return;
          openOnEnter(event);
          closeOnEscape(event);
        }}
        {...triggerAria}
      />
    ) : (
      <ColorPickerButtonTrigger
        ref={mergedTriggerRef as React.Ref<HTMLButtonElement>}
        value={currentValue}
        swatchColor={swatchColor}
        size={resolvedSize}
        variant={resolvedVariant}
        disabled={disabled}
        loading={loading}
        onClick={() => handleOpenChange(!open)}
        onKeyDown={(event) => {
          openOnEnter(event);
          closeOnEscape(event);
        }}
        {...triggerAria}
      />
    );

  return (
    <div
      className={cn("sb-unstyled flex w-full flex-col gap-2", className)}
      style={combinedStyle}
      {...rest}
    >
      {label ? (
        <Label htmlFor={mode === "input" ? inputId : undefined}>{label}</Label>
      ) : null}
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild disabled={disabled || loading}>
          {triggerElement}
        </PopoverTrigger>
        <PopoverContent
          id={`${inputId}-popover`}
          side={popoverSide}
          align={popoverAlign}
          className={cn(
            "sb-unstyled w-[320px] max-w-[min(90vw,360px)] border border-[color:var(--color-picker-border,var(--border))] bg-popover p-0 shadow-[var(--shadow-md-1,_0_4px_6px_-1px_rgba(0,0,0,0.1)),_var(--shadow-md-2,_0_2px_4px_-2px_rgba(0,0,0,0.1))]",
            popoverClassName
          )}
          sideOffset={8}
        >
          <ColorPicker
            value={currentValue}
            onChange={handleColorChange}
            size={pickerSize}
            className={pickerClassName}
            disabled={disabled || loading}
            {...pickerRest}
          />
        </PopoverContent>
      </Popover>
      {helperText ? (
        <p id={helperId} className={helperTextVariants({ state: "default" })}>
          {helperText}
        </p>
      ) : null}
      {errorText ? (
        <p id={errorId} className={helperTextVariants({ state: "error" })}>
          {errorText}
        </p>
      ) : null}
      {name ? (
        <input type="hidden" name={name} value={currentValue} />
      ) : null}
    </div>
  );
});
ColorPickerField.displayName = "ColorPickerField";

function mapFieldSizeToPicker(size: NonNullable<TriggerVariants["size"]>) {
  switch (size) {
    case "xs":
    case "sm":
      return "sm" satisfies ColorPickerProps["size"];
    case "lg":
    case "xl":
      return "lg" satisfies ColorPickerProps["size"];
    default:
      return "md" satisfies ColorPickerProps["size"];
  }
}

interface UseControllableColorProps {
  value?: string;
  defaultValue: string;
  onChange?: (value: string) => void;
}

function useControllableColor({
  value,
  defaultValue,
  onChange,
}: UseControllableColorProps) {
  const normalizedDefault = React.useMemo(() => normalizeHex(defaultValue), [defaultValue]);
  const [internalValue, setInternalValue] = React.useState<string>(normalizedDefault);
  const isControlled = value !== undefined;

  const current = React.useMemo(() => {
    if (isControlled) {
      return normalizeHex(value ?? normalizedDefault, normalizedDefault);
    }
    return normalizeHex(internalValue, normalizedDefault);
  }, [isControlled, value, internalValue, normalizedDefault]);

  const setValue = React.useCallback(
    (next: string) => {
      const normalized = normalizeHex(next, normalizedDefault);
      if (!isControlled) {
        setInternalValue(normalized);
      }
      onChange?.(normalized);
    },
    [isControlled, onChange, normalizedDefault]
  );

  React.useEffect(() => {
    if (!isControlled) {
      setInternalValue(normalizedDefault);
    }
  }, [normalizedDefault, isControlled]);

  return [current, setValue] as const;
}

const HEX_PATTERN = /^#?[0-9a-fA-F]{6}$/;

function normalizeHex(value: string | undefined, fallback = "#522424") {
  if (typeof value !== "string") {
    return fallback;
  }
  const trimmed = value.trim();
  if (HEX_PATTERN.test(trimmed)) {
    const prefixed = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
    return prefixed.toUpperCase();
  }
  return fallback;
}

function useMergedRef<T>(forwardedRef: React.Ref<T>) {
  return React.useCallback(
    (node: T) => {
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef && typeof forwardedRef === "object") {
        (forwardedRef as unknown as { current: T | null }).current = node;
      }
    },
    [forwardedRef]
  );
}

export type { ColorPickerFieldElement };
