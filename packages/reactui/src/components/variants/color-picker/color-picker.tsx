/**
 * @file color-picker.tsx
 * @description Interactive color selection component for React applications
 * Built with shadcn/ui principles, Tailwind CSS, and accessibility support
 * Features: Saturation area, Hue/Alpha sliders, Format inputs, EyeDropper
 */

"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../utils/cn";
import { Input } from "../../ui/Input";
import { Button } from "../../ui/Button";
import { Label } from "../../ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { DropletIcon, CopyIcon, CheckIcon } from "@c4/shad-icons";
import {
  rgbToHex,
  rgbToHsl,
  rgbToHsv,
  hslToRgb,
  hsvToRgb,
  hslToHsv,
  hsvToHsl,
  parseColor,
  clamp,
  round,
  isValidHex,
  rgbToString,
  hslToString,
  type RGB,
  type HSV,
} from "./color-utils";

// ============================================================================
// Context
// ============================================================================

type ColorFormat = "hex" | "rgb" | "hsl";

interface ColorPickerContextValue {
  hue: number;
  saturation: number;
  lightness: number;
  alpha: number;
  format: ColorFormat;
  setHue: (hue: number) => void;
  setSaturation: (saturation: number) => void;
  setLightness: (lightness: number) => void;
  setAlpha: (alpha: number) => void;
  setFormat: (format: ColorFormat) => void;
}

const ColorPickerContext = React.createContext<ColorPickerContextValue | undefined>(
  undefined
);

const useColorPickerContext = () => {
  const context = React.useContext(ColorPickerContext);
  if (!context) {
    throw new Error("ColorPicker components must be used within ColorPicker");
  }
  return context;
};

// ============================================================================
// CVA Variants
// ============================================================================

const colorPickerVariants = cva(
  "flex flex-col p-4",
  {
    variants: {
      size: {
        sm: "w-[240px]",
        md: "w-[280px] gap-4",
        lg: "w-[320px] gap-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

// ============================================================================
// Types
// ============================================================================

export interface ColorPickerProps extends VariantProps<typeof colorPickerVariants> {
  /** Current color value in HEX format */
  value?: string;
  /** Callback when color changes */
  onChange?: (color: string) => void;
  /** Default color value */
  defaultValue?: string;
  /** Show alpha slider */
  showAlpha?: boolean;
  /** Show EyeDropper tool */
  showEyeDropper?: boolean;
  /** Show format switcher */
  showFormatSwitch?: boolean;
  /** Show copy button */
  showCopyButton?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Predefined color swatches */
  swatches?: string[];
  /** Custom className */
  className?: string;
  /** ARIA label */
  "aria-label"?: string;
}

export interface ColorAreaProps {
  hue: number;
  saturation: number;
  value: number;
  onChange: (saturation: number, value: number) => void;
  className?: string;
}

export interface ColorSliderProps {
  type: "hue" | "alpha" | "r" | "g" | "b";
  value: number;
  onChange: (value: number) => void;
  color?: RGB;
  alpha?: number;
  className?: string;
}

// ============================================================================
// Hooks
// ============================================================================

function useControllableState<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void
): [T, (value: T) => void] {
  const [internalValue, setInternalValue] = React.useState<T>(defaultValue);
  const isControlled = value !== undefined;

  const currentValue = isControlled ? value : internalValue;

  const setValue = React.useCallback(
    (newValue: T) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
    },
    [isControlled, onChange]
  );

  return [currentValue, setValue];
}

function useCopyToClipboard(timeout = 2000) {
  const [copied, setCopied] = React.useState(false);

  const copy = React.useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), timeout);
      } catch (error) {
        console.error("Failed to copy:", error);
      }
    },
    [timeout]
  );

  return { copied, copy };
}

// ============================================================================
// Shadcn-Style Composable Components
// ============================================================================

/**
 * ColorPickerRoot - Main container with context provider
 */
export interface ColorPickerRootProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export const ColorPickerRoot = React.forwardRef<HTMLDivElement, ColorPickerRootProps>(
  ({ value, defaultValue = "#000000", onChange, className, children, ...props }, ref) => {
    // Parse initial color
    const initialColor = React.useMemo(() => {
      const color = parseColor(value || defaultValue);
      if (!color) return { h: 0, s: 100, l: 50, a: 1 };
      const hsl = rgbToHsl(color.rgb);
      return { h: hsl.h, s: hsl.s, l: hsl.l, a: 1 };
    }, [value, defaultValue]);

    const [hue, setHue] = React.useState(initialColor.h);
    const [saturation, setSaturation] = React.useState(initialColor.s);
    const [lightness, setLightness] = React.useState(initialColor.l);
    const [alpha, setAlpha] = React.useState(initialColor.a * 100);
    const [format, setFormat] = React.useState<ColorFormat>("hex");

    // Update color when controlled value changes
    React.useEffect(() => {
      if (value) {
        const color = parseColor(value);
        if (color) {
          const hsl = rgbToHsl(color.rgb);
          setHue(hsl.h);
          setSaturation(hsl.s);
          setLightness(hsl.l);
          setAlpha(100);
        }
      }
    }, [value]);

    // Notify parent of changes
    React.useEffect(() => {
      if (onChange) {
        const rgb = hslToRgb({ h: hue, s: saturation, l: lightness });
        const hex = rgbToHex(rgb);
        onChange(hex);
      }
    }, [hue, saturation, lightness, alpha, onChange]);

    const contextValue = React.useMemo(
      () => ({
        hue,
        saturation,
        lightness,
        alpha,
        format,
        setHue,
        setSaturation,
        setLightness,
        setAlpha,
        setFormat,
      }),
      [hue, saturation, lightness, alpha, format]
    );

    return (
      <ColorPickerContext.Provider value={contextValue}>
  <div ref={ref} className={cn("flex w-full flex-col gap-4", className)} {...props}>
          {children}
        </div>
      </ColorPickerContext.Provider>
    );
  }
);
ColorPickerRoot.displayName = "ColorPickerRoot";

/**
 * ColorPickerSelection - 2D Saturation/Lightness area
 */
export interface ColorPickerSelectionProps extends React.HTMLAttributes<HTMLDivElement> {}

export const ColorPickerSelection = React.memo(
  React.forwardRef<HTMLDivElement, ColorPickerSelectionProps>(({
    className,
    ...props
  }, ref) => {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);
    const [position, setPosition] = React.useState({ x: 0, y: 0 });

    // Use HSV from main ColorPicker logic
    const { hue, saturation, lightness, setSaturation, setLightness } = useColorPickerContext();
    // Convert HSL to HSV for pointer position
    const hsv = React.useMemo(() => {
      // hslToHsv expects h,s,l in [0-360,0-100,0-100]
      return hslToHsv({ h: hue, s: saturation, l: lightness });
    }, [hue, saturation, lightness]);

    // Pointer position: x = saturation (0-100), y = value (0-100)
    React.useEffect(() => {
      if (isDragging) return;
      setPosition({ x: hsv.s / 100, y: 1 - hsv.v / 100 });
    }, [hsv.s, hsv.v, isDragging]);

    const handlePointerMove = React.useCallback((event: PointerEvent) => {
      if (!(isDragging && containerRef.current)) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      setPosition({ x, y });
      // Convert x/y to HSV
      const newS = x * 100;
      const newV = 100 - y * 100;
      // Convert HSV to HSL for context setters
      const hsl = hsvToHsl({ h: hue, s: newS, v: newV });
      setSaturation(hsl.s);
      setLightness(hsl.l);
    }, [isDragging, setSaturation, setLightness, hue]);

    React.useEffect(() => {
      const handlePointerUp = () => setIsDragging(false);
      if (isDragging) {
        globalThis.addEventListener("pointermove", handlePointerMove);
        globalThis.addEventListener("pointerup", handlePointerUp);
      }
      return () => {
        globalThis.removeEventListener("pointermove", handlePointerMove);
        globalThis.removeEventListener("pointerup", handlePointerUp);
      };
    }, [isDragging, handlePointerMove]);

    // Use HSV for background
    const backgroundColor = React.useMemo(() => {
      const rgb = hsvToRgb({ h: hue, s: 100, v: 100 });
      return rgbToHex(rgb);
    }, [hue]);

    // Detect dark mode using a CSS class on body or via window.matchMedia
    const isDark = globalThis.window !== undefined &&
      (document.body.classList.contains('dark') ||
        globalThis.window.matchMedia('(prefers-color-scheme: dark)').matches);

    // Vibrant gradient for dark mode (matches reference)
    const darkBg = `linear-gradient(to top, rgba(40,40,60,0.8), transparent), linear-gradient(to right, #fff, ${backgroundColor})`;
    const lightBg = `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${backgroundColor})`;

    // Add a subtle box shadow for depth in dark mode
    const extraStyle = isDark ? {
      boxShadow: '0 2px 16px 0 rgba(0,0,0,0.6), 0 0 0 1px #222',
      border: '1px solid #333',
    } : {};

    return (
      <div
        ref={node => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("relative cursor-crosshair rounded", className)}
        onPointerDown={e => {
          e.preventDefault();
          setIsDragging(true);
          handlePointerMove(e.nativeEvent);
        }}
        style={{
          background: isDark ? darkBg : lightBg,
          ...extraStyle
        }}
        {...props}
      >
        <div
          className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white"
          style={{
            left: `${position.x * 100}%`,
            top: `${position.y * 100}%`,
            boxShadow: isDark ? "0 0 0 2px #222, 0 0 0 4px #fff2" : "0 0 0 1px rgba(0,0,0,0.5)"
          }}
        />
      </div>
    );
  })
);
ColorPickerSelection.displayName = "ColorPickerSelection";

/**
 * ColorPickerHue - Hue slider
 */
export interface ColorPickerHueProps extends React.HTMLAttributes<HTMLDivElement> {}

export const ColorPickerHue = React.forwardRef<HTMLDivElement, ColorPickerHueProps>(
  ({ className, ...props }, ref) => {
    const sliderRef = React.useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);
    const { hue, setHue } = useColorPickerContext();

    const handleMove = React.useCallback(
      (clientX: number) => {
        if (!sliderRef.current) return;
        const rect = sliderRef.current.getBoundingClientRect();
        const x = clamp(clientX - rect.left, 0, rect.width);
        const newHue = round((x / rect.width) * 360);
        setHue(newHue);
      },
      [setHue]
    );

    const handlePointerDown = React.useCallback(
      (e: React.PointerEvent) => {
        setIsDragging(true);
        handleMove(e.clientX);
      },
      [handleMove]
    );

    React.useEffect(() => {
      if (!isDragging) return;

      const handlePointerMove = (e: PointerEvent) => handleMove(e.clientX);
      const handlePointerUp = () => setIsDragging(false);

      globalThis.window.addEventListener("pointermove", handlePointerMove);
      globalThis.window.addEventListener("pointerup", handlePointerUp);

      return () => {
        globalThis.window.removeEventListener("pointermove", handlePointerMove);
        globalThis.window.removeEventListener("pointerup", handlePointerUp);
      };
    }, [isDragging, handleMove]);

    return (
      <div ref={ref} className={cn("relative flex h-4 w-full touch-none", className)} {...props}>
        <div
          ref={sliderRef}
          className="relative my-0.5 h-3 w-full grow rounded-full bg-[linear-gradient(90deg,#FF0000,#FFFF00,#00FF00,#00FFFF,#0000FF,#FF00FF,#FF0000)]"
          onPointerDown={handlePointerDown}
        >
          <div
            className="absolute block h-4 w-4 -translate-x-1/2 -translate-y-[2px] rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            style={{ left: `calc(${(hue / 360) * 98}% + 2%)` }}
          />
        </div>
      </div>
    );
  }
);
ColorPickerHue.displayName = "ColorPickerHue";

/**
 * ColorPickerAlpha - Alpha/Opacity slider
 */
export interface ColorPickerAlphaProps extends React.HTMLAttributes<HTMLDivElement> {}

export const ColorPickerAlpha = React.forwardRef<HTMLDivElement, ColorPickerAlphaProps>(
  ({ className, ...props }, ref) => {
    const sliderRef = React.useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);
    const { alpha, setAlpha, hue, saturation, lightness } = useColorPickerContext();

    const color = React.useMemo(() => {
      return hslToRgb({ h: hue, s: saturation, l: lightness });
    }, [hue, saturation, lightness]);

    const handleMove = React.useCallback(
      (clientX: number) => {
        if (!sliderRef.current) return;
        const rect = sliderRef.current.getBoundingClientRect();
        const x = clamp(clientX - rect.left, 0, rect.width);
        const newAlpha = round((x / rect.width) * 100);
        setAlpha(newAlpha);
      },
      [setAlpha]
    );

    const handlePointerDown = React.useCallback(
      (e: React.PointerEvent) => {
        setIsDragging(true);
        handleMove(e.clientX);
      },
      [handleMove]
    );

    React.useEffect(() => {
      if (!isDragging) return;

      const handlePointerMove = (e: PointerEvent) => handleMove(e.clientX);
      const handlePointerUp = () => setIsDragging(false);

      globalThis.window.addEventListener("pointermove", handlePointerMove);
      globalThis.window.addEventListener("pointerup", handlePointerUp);

      return () => {
        globalThis.window.removeEventListener("pointermove", handlePointerMove);
        globalThis.window.removeEventListener("pointerup", handlePointerUp);
      };
    }, [isDragging, handleMove]);

    return (
      <div ref={ref} className={cn("relative flex h-4 w-full touch-none", className)} {...props}>
        <div
          ref={sliderRef}
          className="relative my-0.5 h-3 w-full grow rounded-full"
          style={{
            background: `url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkYGAQYcAP3uCTZhw1gGGYhAGBZIA/nYDCgBDAm9BGDWAAJyRCgLaBCAAgXwixzAS0pgAAAABJRU5ErkJggg==") left center`,
          }}
          onPointerDown={handlePointerDown}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: `linear-gradient(to right, transparent, rgb(${color.r}, ${color.g}, ${color.b}))`,
            }}
          />
          <div
            className="absolute block h-4 w-4 -translate-x-1/2 -translate-y-[2px] rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            style={{ left: `${alpha}%` }}
          />
        </div>
      </div>
    );
  }
);
ColorPickerAlpha.displayName = "ColorPickerAlpha";

/**
 * ColorPickerEyeDropper - EyeDropper tool button
 */
export interface ColorPickerEyeDropperProps extends React.ComponentProps<typeof Button> {}

export const ColorPickerEyeDropper = React.forwardRef<HTMLButtonElement, ColorPickerEyeDropperProps>(
  ({ className, ...props }, ref) => {
    const { setHue, setSaturation, setLightness, setAlpha } = useColorPickerContext();

    const handleEyeDropper = async () => {
      try {
        // @ts-expect-error - EyeDropper API is experimental
        const eyeDropper = new globalThis.window.EyeDropper();
        const result = await eyeDropper.open();
        const color = parseColor(result.sRGBHex);
        if (color) {
          const hsl = rgbToHsl(color.rgb);
          setHue(hsl.h);
          setSaturation(hsl.s);
          setLightness(hsl.l);
          setAlpha(100);
        }
      } catch (error) {
        console.error("EyeDropper failed:", error);
      }
    };

    return (
      <Button
        ref={ref}
        className={cn("shrink-0 text-muted-foreground", className)}
        onClick={handleEyeDropper}
        size="icon"
        variant="outline"
        type="button"
        {...props}
      >
        <DropletIcon className="h-4 w-4" />
      </Button>
    );
  }
);
ColorPickerEyeDropper.displayName = "ColorPickerEyeDropper";

/**
 * ColorPickerOutput - Format selector dropdown
 */
export interface ColorPickerOutputProps extends React.ComponentProps<typeof SelectTrigger> {}

const formats = ["hex", "rgb", "hsl"] as const;

export const ColorPickerOutput = React.forwardRef<HTMLButtonElement, ColorPickerOutputProps>(
  ({ className, ...props }, ref) => {
    const { format, setFormat } = useColorPickerContext();

    return (
      <Select onValueChange={(v) => setFormat(v as typeof format)} value={format}>
        <SelectTrigger ref={ref} className={cn("h-8 w-20 shrink-0 text-xs", className)} {...props}>
          <SelectValue placeholder="Mode" />
        </SelectTrigger>
        <SelectContent>
          {formats.map((fmt) => (
            <SelectItem className="text-xs" key={fmt} value={fmt}>
              {fmt.toUpperCase()}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }
);
ColorPickerOutput.displayName = "ColorPickerOutput";

/**
 * ColorPickerFormat - Color value display/input based on selected format
 */
export interface ColorPickerFormatProps extends React.HTMLAttributes<HTMLDivElement> {}

const PercentageInput = ({ className, ...props }: React.ComponentProps<typeof Input>) => {
  return (
    <div className="relative">
      <Input
        readOnly
        type="text"
        {...props}
        className={cn(
          "h-8 w-[3.25rem] rounded-l-none   px-2 text-xs shadow-none",
          className
        )}
      />
      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
        %
      </span>
    </div>
  );
};

export const ColorPickerFormat = React.forwardRef<HTMLDivElement, ColorPickerFormatProps>(
  ({ className, ...props }, ref) => {
    const { hue, saturation, lightness, alpha, format } = useColorPickerContext();

    const color = React.useMemo(() => {
      return hslToRgb({ h: hue, s: saturation, l: lightness });
    }, [hue, saturation, lightness]);

    if (format === "hex") {
      const hex = rgbToHex(color);
      return (
        <div
          ref={ref}
          className={cn(
            "relative -space-x-px flex w-full items-center rounded-md shadow-sm",
            className
          )}
          {...props}
        >
          <Input
            className="h-8 rounded-r-none   px-2 text-xs shadow-none"
            readOnly
            type="text"
            value={hex}
          />
          <PercentageInput value={round(alpha)} />
        </div>
      );
    }

    if (format === "rgb") {
      const rgb = [color.r, color.g, color.b].map((value) => Math.round(value));
      return (
        <div
          ref={ref}
          className={cn("-space-x-px flex items-center rounded-md shadow-sm", className)}
          {...props}
        >
          {rgb.map((value, index) => (
            <Input
              className={cn(
                "h-8 rounded-r-none   px-2 text-xs shadow-none",
                index && "rounded-l-none"
              )}
              key={`rgb-${index}-${value}`}
              readOnly
              type="text"
              value={value}
            />
          ))}
          <PercentageInput value={round(alpha)} />
        </div>
      );
    }

    if (format === "hsl") {
      const hsl = [hue, saturation, lightness].map((value) => Math.round(value));
      return (
        <div
          ref={ref}
          className={cn("-space-x-px flex items-center rounded-md shadow-sm", className)}
          {...props}
        >
          {hsl.map((value, index) => (
            <Input
              className={cn(
                "h-8 rounded-r-none   px-2 text-xs shadow-none",
                index && "rounded-l-none"
              )}
              key={`hsl-${index}-${value}`}
              readOnly
              type="text"
              value={value}
            />
          ))}
          <PercentageInput value={round(alpha)} />
        </div>
      );
    }

    return null;
  }
);
ColorPickerFormat.displayName = "ColorPickerFormat";

/**
 * ColorPickerSwatches - Predefined color palette
 */
export interface ColorPickerSwatchesProps extends React.HTMLAttributes<HTMLDivElement> {
  colors: string[];
  columns?: number;
}

export const ColorPickerSwatches = React.forwardRef<HTMLDivElement, ColorPickerSwatchesProps>(
  ({ colors, columns = 8, className, ...props }, ref) => {
    const context = useColorPickerContext();
    
    // Get current color in hex format
    const currentHex = React.useMemo(() => {
      const rgb = hslToRgb({ h: context.hue, s: context.saturation, l: context.lightness });
      return rgbToHex(rgb);
    }, [context.hue, context.saturation, context.lightness]);

    const handleSwatchClick = (color: string) => {
      const parsed = parseColor(color);
      if (parsed) {
        const hsl = rgbToHsl(parsed.rgb);
        context.setHue(hsl.h);
        context.setSaturation(hsl.s);
        context.setLightness(hsl.l);
        context.setAlpha(100);
      }
    };

    return (
      <div ref={ref} className={cn("space-y-2", className)} {...props}>
        <div 
          className="grid gap-2" 
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {colors.map((color) => {
            const isSelected = currentHex.toLowerCase() === color.toLowerCase();
            return (
              <button
                key={color}
                type="button"
                onClick={() => handleSwatchClick(color)}
                className={cn(
                  "aspect-square w-full rounded-md border-2 transition-all hover:scale-110",
                  isSelected
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-transparent hover:border-border"
                )}
                style={{ backgroundColor: color }}
                aria-label={`Select color ${color}`}
                title={color}
              />
            );
          })}
        </div>
      </div>
    );
  }
);
ColorPickerSwatches.displayName = "ColorPickerSwatches";

// ============================================================================
// ColorArea Component (Saturation/Value Selector)
// ============================================================================

const ColorArea = React.forwardRef<HTMLDivElement, ColorAreaProps>(
  ({ hue, saturation, value, onChange, className }, ref) => {
    const areaRef = React.useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);

    const backgroundColor = React.useMemo(() => {
      const rgb = hsvToRgb({ h: hue, s: 100, v: 100 });
      return rgbToHex(rgb);
    }, [hue]);

    const handleMove = React.useCallback(
      (clientX: number, clientY: number) => {
        if (!areaRef.current) return;

        const rect = areaRef.current.getBoundingClientRect();
        const x = clamp(clientX - rect.left, 0, rect.width);
        const y = clamp(clientY - rect.top, 0, rect.height);

        const newSaturation = (x / rect.width) * 100;
        const newValue = 100 - (y / rect.height) * 100;

        onChange(round(newSaturation), round(newValue));
      },
      [onChange]
    );

    const handleMouseDown = React.useCallback(
      (e: React.MouseEvent) => {
        setIsDragging(true);
        handleMove(e.clientX, e.clientY);
      },
      [handleMove]
    );

    React.useEffect(() => {
      if (!isDragging) return;

      const handleMouseMove = (e: MouseEvent) => {
        handleMove(e.clientX, e.clientY);
      };

      const handleMouseUp = () => {
        setIsDragging(false);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }, [isDragging, handleMove]);

    const pointerPosition = {
      left: `${saturation}%`,
      top: `${100 - value}%`,
    };

    return (
      // eslint-disable-next-line jsx-a11y/prefer-tag-over-role -- Custom 2D color area requires custom implementation
      <div
        ref={ref}
        className={cn("relative h-40 rounded-md cursor-crosshair overflow-hidden", className)}
        onMouseDown={handleMouseDown}
        role="slider"
        aria-label="Color saturation and brightness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={saturation}
        tabIndex={0}
      >
        <div
          ref={areaRef}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, #000, transparent),
                        linear-gradient(to right, #fff, ${backgroundColor})`,
          }}
        />
        <div
          className="absolute w-4 h-4 -ml-2 -mt-2 border-2 border-white rounded-full shadow-lg pointer-events-none"
          style={pointerPosition}
        >
          <div className="absolute inset-0.5 rounded-full border border-black/20" />
        </div>
      </div>
    );
  }
);
ColorArea.displayName = "ColorArea";




const ColorAreaforsmall = React.forwardRef<HTMLDivElement, ColorAreaProps>(
  ({ hue, saturation, value, onChange, className }, ref) => {
    const areaRef = React.useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);

    const backgroundColor = React.useMemo(() => {
      const rgb = hsvToRgb({ h: hue, s: 100, v: 100 });
      return rgbToHex(rgb);
    }, [hue]);

    const handleMove = React.useCallback(
      (clientX: number, clientY: number) => {
        if (!areaRef.current) return;

        const rect = areaRef.current.getBoundingClientRect();
        const x = clamp(clientX - rect.left, 0, rect.width);
        const y = clamp(clientY - rect.top, 0, rect.height);

        const newSaturation = (x / rect.width) * 100;
        const newValue = 100 - (y / rect.height) * 100;

        onChange(round(newSaturation), round(newValue));
      },
      [onChange]
    );

    const handleMouseDown = React.useCallback(
      (e: React.MouseEvent) => {
        setIsDragging(true);
        handleMove(e.clientX, e.clientY);
      },
      [handleMove]
    );

    React.useEffect(() => {
      if (!isDragging) return;

      const handleMouseMove = (e: MouseEvent) => {
        handleMove(e.clientX, e.clientY);
      };

      const handleMouseUp = () => {
        setIsDragging(false);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }, [isDragging, handleMove]);

    const pointerPosition = {
      left: `${saturation}%`,
      top: `${100 - value}%`,
    };

    return (
      // eslint-disable-next-line jsx-a11y/prefer-tag-over-role -- Custom 2D color area requires custom implementation
      <div
        ref={ref}
        className={cn("relative h-40 rounded-t-lg cursor-crosshair overflow-hidden", className)}
        onMouseDown={handleMouseDown}
        role="slider"
        aria-label="Color saturation and brightness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={saturation}
        tabIndex={0}
      >
        <div
          ref={areaRef}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, #000, transparent),
                        linear-gradient(to right, #fff, ${backgroundColor})`,
                        borderRadius: '0.5rem 0.5rem 0 0',
          }}
        />
        <div
          className="absolute w-4 h-4 -ml-2 -mt-2 border-2 border-white rounded-full shadow-lg pointer-events-none"
          style={pointerPosition}
        >
          <div className="absolute inset-0.5 rounded-full border border-black/20" />
        </div>
      </div>
    );
  }
);
ColorAreaforsmall.displayName = "ColorAreaforsmall";

// ============================================================================
// ColorSlider Component
// ============================================================================

// Shared utility functions for ColorSlider components
const getSliderPointerPosition = (type: string, value: number): number => {
  if (type === "hue") return (value / 360) * 100;
  if (type === "alpha") return value * 100;
  return (value / 255) * 100;
};

const getSliderLabel = (type: string): string => {
  const labels = {
    hue: "Hue",
    alpha: "Alpha",
    r: "Red",
    g: "Green",
    b: "Blue",
  };
  return labels[type as keyof typeof labels] || "";
};

const getSliderAriaValueMax = (type: string): number => {
  if (type === "hue") return 360;
  if (type === "alpha") return 100;
  return 255;
};

const ColorSlider = React.forwardRef<HTMLDivElement, ColorSliderProps>(
  ({ type, value, onChange, color, alpha = 1, className}, ref) => {
    const sliderRef = React.useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);

    const getBackground = React.useCallback(() => {
      if (type === "hue") {
        return "linear-gradient(90deg, #FF0000, #FFFF00, #00FF00, #00FFFF, #0000FF, #FF00FF, #FF0000)";
      }

      if (type === "alpha" && color) {
        const rgb = rgbToString(color);
        return `url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkYGAQYcAP3uCTZhw1gGGYhAGBZIA/nYDCgBDAm9BGDWAAJyRCgLaBCAAgXwixzAS0pgAAAABJRU5ErkJggg==") left center, linear-gradient(to right, transparent, ${rgb})`;
      }

      if (color) {
        if (type === "r") {
          return `linear-gradient(to right, rgb(0, ${color.g}, ${color.b}), rgb(255, ${color.g}, ${color.b}))`;
        }
        if (type === "g") {
          return `linear-gradient(to right, rgb(${color.r}, 0, ${color.b}), rgb(${color.r}, 255, ${color.b}))`;
        }
        if (type === "b") {
          return `linear-gradient(to right, rgb(${color.r}, ${color.g}, 0), rgb(${color.r}, ${color.g}, 255))`;
        }
      }

      return "#ccc";
    }, [type, color, alpha]);

    const handleMove = React.useCallback(
      (clientX: number) => {
        if (!sliderRef.current) return;

        const rect = sliderRef.current.getBoundingClientRect();
        const x = clamp(clientX - rect.left, 0, rect.width);
        const percentage = x / rect.width;

        let newValue: number;
        if (type === "hue") {
          newValue = round(percentage * 360);
        } else if (type === "alpha") {
          newValue = round(percentage, 2);
        } else {
          newValue = round(percentage * 255);
        }

        onChange(newValue);
      },
      [type, onChange]
    );

    const handleMouseDown = React.useCallback(
      (e: React.MouseEvent) => {
        setIsDragging(true);
        handleMove(e.clientX);
      },
      [handleMove]
    );

    React.useEffect(() => {
      if (!isDragging) return;

      const handleMouseMove = (e: MouseEvent) => {
        handleMove(e.clientX);
      };

      const handleMouseUp = () => {
        setIsDragging(false);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }, [isDragging, handleMove]);

    const getPointerPosition = (): number => {
      return getSliderPointerPosition(type, value);
    };

    const getLabel = (): string => {
      return getSliderLabel(type);
    };

    // Helper function for max value calculation
    const getAriaValueMax = () => {
      return getSliderAriaValueMax(type);
    };

    return (
      <div ref={ref} className={cn("flex flex-col gap-2", className)}>
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">{getLabel()}</Label>
            <span className="text-xs text-muted-foreground font-mono">
              {type === "alpha" ? round(value * 100) : value}
              {type === "alpha" ? "%" : ""}
            </span>
          </div>
        {/* eslint-disable-next-line jsx-a11y/prefer-tag-over-role -- Custom styled slider for color selection */}
        <div
          ref={sliderRef}
          className="relative h-4 rounded-full cursor-pointer touch-none"
          style={{ background: getBackground() }}
          onMouseDown={handleMouseDown}
          role="slider"
          aria-label={getLabel()}
          aria-valuemin={0}
          aria-valuemax={getAriaValueMax()}
          aria-valuenow={type === "alpha" ? round(value * 100) : value}
          tabIndex={0}
        >
          <div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 -ml-2 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring pointer-events-none"
            style={{ left: `${getPointerPosition()}%` }}
          />
        </div>
      </div>
    );
  }
);
ColorSlider.displayName = "ColorSlider";



const ColorSliderWithoutText = React.forwardRef<HTMLDivElement, ColorSliderProps>(
  ({ type, value, onChange, color, alpha = 1, className }, ref) => {
    const sliderRef = React.useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);

    const getBackground = React.useCallback(() => {
      if (type === "hue") {
        return "linear-gradient(90deg, #FF0000, #FFFF00, #00FF00, #00FFFF, #0000FF, #FF00FF, #FF0000)";
      }

      if (type === "alpha" && color) {
        const rgb = rgbToString(color);
        return `url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkYGAQYcAP3uCTZhw1gGGYhAGBZIA/nYDCgBDAm9BGDWAAJyRCgLaBCAAgXwixzAS0pgAAAABJRU5ErkJggg==") left center, linear-gradient(to right, transparent, ${rgb})`;
      }

      if (color) {
        if (type === "r") {
          return `linear-gradient(to right, rgb(0, ${color.g}, ${color.b}), rgb(255, ${color.g}, ${color.b}))`;
        }
        if (type === "g") {
          return `linear-gradient(to right, rgb(${color.r}, 0, ${color.b}), rgb(${color.r}, 255, ${color.b}))`;
        }
        if (type === "b") {
          return `linear-gradient(to right, rgb(${color.r}, ${color.g}, 0), rgb(${color.r}, ${color.g}, 255))`;
        }
      }

      return "#ccc";
    }, [type, color, alpha]);

    const handleMove = React.useCallback(
      (clientX: number) => {
        if (!sliderRef.current) return;

        const rect = sliderRef.current.getBoundingClientRect();
        const x = clamp(clientX - rect.left, 0, rect.width);
        const percentage = x / rect.width;

        let newValue: number;
        if (type === "hue") {
          newValue = round(percentage * 360);
        } else if (type === "alpha") {
          newValue = round(percentage, 2);
        } else {
          newValue = round(percentage * 255);
        }

        onChange(newValue);
      },
      [type, onChange]
    );

    const handleMouseDown = React.useCallback(
      (e: React.MouseEvent) => {
        setIsDragging(true);
        handleMove(e.clientX);
      },
      [handleMove]
    );

    React.useEffect(() => {
      if (!isDragging) return;

      const handleMouseMove = (e: MouseEvent) => {
        handleMove(e.clientX);
      };

      const handleMouseUp = () => {
        setIsDragging(false);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }, [isDragging, handleMove]);

    const getPointerPosition = (): number => {
      return getSliderPointerPosition(type, value);
    };

    const getLabel = (): string => {
      return getSliderLabel(type);
    };

    // Helper function for max value calculation
    const getAriaValueMax = () => {
      return getSliderAriaValueMax(type);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col",
          className
        )}
        style={{
          width: '100%',
          height: 24,
          padding: 0,
          gap: 0,
        }}
      >
       
        {/* eslint-disable-next-line jsx-a11y/prefer-tag-over-role -- Custom styled slider for color selection */}
        <div
          ref={sliderRef}
          className="relative cursor-pointer touch-none"
          style={{
            background: getBackground(),
            height: 20,
            width: '100%',
            padding: 0,
            gap: 0,
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            borderBottomLeftRadius: 6,
            borderBottomRightRadius: 6,
            opacity: 1,
          }}
          onMouseDown={handleMouseDown}
          role="slider"
          aria-label={getLabel()}
          aria-valuemin={0}
          aria-valuemax={getAriaValueMax()}
          aria-valuenow={type === "alpha" ? round(value * 100) : value}
          tabIndex={0}
        >
          <div
            className="absolute top-1/2 -translate-y-1/2 w-5 h-5 -ml-2 rounded-full border border-primary/50 bg-background transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring pointer-events-none"
            style={{ left: `${getPointerPosition()}%` }}
          />
        </div>
      </div>
    );
  }
);
ColorSlider.displayName = "ColorSliderWithoutText";

// ============================================================================
// ColorPicker Component
// ============================================================================

export const ColorPickerForSmall = React.forwardRef<HTMLDivElement, ColorPickerProps>(
  (
    {
      value,
      onChange,
      defaultValue = "#3B82F6",
      showAlpha = true,
      showEyeDropper = true,
      showFormatSwitch = true,
      showCopyButton = true,
      disabled = false,
      swatches,
      size = "md",
      className,
      "aria-label": ariaLabel,
    },
    ref
  ) => {
    const [hexValue, setHexValue] = useControllableState(value, defaultValue, onChange);
    const [alpha, setAlpha] = React.useState(1);
    const [format, setFormat] = React.useState<"hex" | "rgb" | "hsl">("hex");
    const { copied, copy } = useCopyToClipboard();

    // Parse current color to all formats
    const colorValue = React.useMemo(() => {
      const parsed = parseColor(hexValue, alpha);
      return parsed || parseColor(defaultValue, 1);
    }, [hexValue, alpha, defaultValue]);

    const rgb = colorValue?.rgb || { r: 59, g: 130, b: 246 };
    const hsl = colorValue?.hsl || { h: 217, s: 91, l: 60 };
    const hsv = React.useMemo(() => rgbToHsv(rgb), [rgb]);

    // Update color from HSV
    const updateColorFromHSV = React.useCallback(
      (newHsv: HSV) => {
        const newRgb = hsvToRgb(newHsv);
        const newHex = rgbToHex(newRgb);
        setHexValue(newHex);
      },
      [setHexValue]
    );

    // EyeDropper API support
    const supportsEyeDropper = React.useMemo(
      () => globalThis.window !== undefined && "EyeDropper" in globalThis.window,
      []
    );

    const handleEyeDropper = React.useCallback(async () => {
      if (!supportsEyeDropper) return;

      try {
        // @ts-expect-error - EyeDropper API is not in TypeScript definitions yet
        const eyeDropper = new globalThis.window.EyeDropper();
        const result = await eyeDropper.open();
        setHexValue(result.sRGBHex);
      } catch (error) {
        console.error("EyeDropper failed:", error);
      }
    }, [supportsEyeDropper, setHexValue]);

    // Format output strings
    const outputStrings = React.useMemo(
      () => ({
        hex: hexValue,
        rgb: rgbToString(rgb, alpha < 1 ? alpha : undefined),
        hsl: hslToString(hsl, alpha < 1 ? alpha : undefined),
      }),
      [hexValue, rgb, hsl, alpha]
    );

    // Use CSS variable for border/input color in dark mode
    // No inline style, rely on --colors-neutral-100
    return (
      <div
        ref={ref}
        className={cn(
          colorPickerVariants({ size }),
          className,
          globalThis.window !== undefined &&
            (document.body.classList.contains('dark') ||
              globalThis.window.matchMedia('(prefers-color-scheme: dark)').matches)
            ? 'border-[var(--colors-neutral-100)]'
            : ''
        )}
        aria-label={ariaLabel || "Color picker"}
        aria-disabled={disabled}
      >
        {/* Color Preview */}
        <div className="flex items-center ">

          {showCopyButton && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => copy(outputStrings[format])}
              aria-label="Copy color value"
            >
              {copied ? (
                <CheckIcon className="h-4 w-4" />
              ) : (
                <CopyIcon className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>

        {/* Saturation/Value Area */}
        <ColorAreaforsmall
          hue={hsv.h}
          saturation={hsv.s}
          value={hsv.v}
          onChange={(s, v) => updateColorFromHSV({ h: hsv.h, s, v })}
        />

        {/* Hue Slider */}
        <ColorSliderWithoutText
          type="hue"
          value={hsv.h}
          onChange={(h) => updateColorFromHSV({ ...hsv, h })}
        />
          <div className="flex-1 mt-2">
            <Input
              value={outputStrings[format]}
              readOnly
              className="font-mono text-sm border   bg-background"
              onClick={(e) => e.currentTarget.select()}
            />
          </div>

        {/* Alpha Slider */}
        {showAlpha && (
          <ColorSlider
            type="alpha"
            value={alpha}
            onChange={setAlpha}
            color={rgb}
          />
        )}

        {/* Format Tabs */}
        {showFormatSwitch && (
          <Tabs value={format} onValueChange={(v) => setFormat(v as typeof format)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="hex">HEX</TabsTrigger>
              <TabsTrigger value="rgb">RGB</TabsTrigger>
              <TabsTrigger value="hsl">HSL</TabsTrigger>
            </TabsList>

            <TabsContent value="hex" className="mt-3 space-y-2">
              <div>
                <Label htmlFor="hex-input" className="text-xs">
                  HEX
                </Label>
                <Input
                  id="hex-input"
                  value={hexValue}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    if (isValidHex(newValue)) {
                      setHexValue(newValue);
                    }
                  }}
                  className="font-mono border   bg-background"
                  placeholder="#3B82F6"
                />
              </div>
            </TabsContent>

            <TabsContent value="rgb" className="mt-3 grid grid-cols-3 gap-2">
              {(["r", "g", "b"] as const).map((channel) => (
                <div key={channel}>
                  <Label htmlFor={`rgb-${channel}`} className="text-xs uppercase">
                    {channel}
                  </Label>
                  <Input
                    id={`rgb-${channel}`}
                    type="number"
                    min={0}
                    max={255}
                    value={rgb[channel]}
                    onChange={(e) => {
                      const newValue = clamp(Number.parseInt(e.target.value, 10) || 0, 0, 255);
                      const newRgb = { ...rgb, [channel]: newValue };
                      setHexValue(rgbToHex(newRgb));
                    }}
                    className="font-mono border   bg-background"
                  />
                </div>
              ))}
            </TabsContent>

            <TabsContent value="hsl" className="mt-3 grid grid-cols-3 gap-2">
              <div>
                <Label htmlFor="hsl-h" className="text-xs">
                  H
                </Label>
                <Input
                  id="hsl-h"
                  type="number"
                  min={0}
                  max={360}
                  value={hsl.h}
                  onChange={(e) => {
                    const newH = clamp(Number.parseInt(e.target.value, 10) || 0, 0, 360);
                    const newRgb = hslToRgb({ ...hsl, h: newH });
                    setHexValue(rgbToHex(newRgb));
                  }}
                  className="font-mono border   bg-background"
                />
              </div>
              <div>
                <Label htmlFor="hsl-s" className="text-xs">
                  S
                </Label>
                <Input
                  id="hsl-s"
                  type="number"
                  min={0}
                  max={100}
                  value={hsl.s}
                  onChange={(e) => {
                    const newS = clamp(Number.parseInt(e.target.value, 10) || 0, 0, 100);
                    const newRgb = hslToRgb({ ...hsl, s: newS });
                    setHexValue(rgbToHex(newRgb));
                  }}
                  className="font-mono border   bg-background"
                />
              </div>
              <div>
                <Label htmlFor="hsl-l" className="text-xs">
                  L
                </Label>
                <Input
                  id="hsl-l"
                  type="number"
                  min={0}
                  max={100}
                  value={hsl.l}
                  onChange={(e) => {
                    const newL = clamp(Number.parseInt(e.target.value, 10) || 0, 0, 100);
                    const newRgb = hslToRgb({ ...hsl, l: newL });
                    setHexValue(rgbToHex(newRgb));
                  }}
                  className="font-mono border   bg-background"
                />
              </div>
            </TabsContent>
          </Tabs>
        )}

        {/* EyeDropper Tool */}
        {showEyeDropper && supportsEyeDropper && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleEyeDropper}
            className="w-full"
            aria-label="Pick color from screen"
          >
            <DropletIcon className="h-4 w-4 mr-2" />
            Pick from Screen
          </Button>
        )}

        {/* Color Swatches */}
        {swatches && swatches.length > 0 && (
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Swatches</Label>
            <div className="grid grid-cols-8 gap-2">
              {swatches.map((swatch) => {
                const isSelected = hexValue.toLowerCase() === swatch.toLowerCase();
                return (
                  <button
                    key={swatch}
                    type="button"
                    onClick={() => {
                      if (isValidHex(swatch)) {
                        setHexValue(swatch);
                      }
                    }}
                    className={cn(
                      "w-full aspect-square rounded-md border-2 transition-all hover:scale-110",
                      isSelected
                        ? "border-primary ring-2 ring-primary/20"
                        : "border-transparent hover:border-border"
                    )}
                    style={{ backgroundColor: swatch }}
                    aria-label={`Select color ${swatch}`}
                    title={swatch}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }
);
ColorPickerForSmall.displayName = "ColorPickerForSmall";



export const ColorPicker = React.forwardRef<HTMLDivElement, ColorPickerProps>(
  (
    {
      value,
      onChange,
      defaultValue = "#3B82F6",
      showAlpha = true,
      showEyeDropper = true,
      showFormatSwitch = true,
      showCopyButton = true,
      disabled = false,
      swatches,
      size = "md",
      className,
      "aria-label": ariaLabel,
    },
    ref
  ) => {
    const [hexValue, setHexValue] = useControllableState(value, defaultValue, onChange);
    const [alpha, setAlpha] = React.useState(1);
    const [format, setFormat] = React.useState<"hex" | "rgb" | "hsl">("hex");
    const { copied, copy } = useCopyToClipboard();

    // Parse current color to all formats
    const colorValue = React.useMemo(() => {
      const parsed = parseColor(hexValue, alpha);
      return parsed || parseColor(defaultValue, 1);
    }, [hexValue, alpha, defaultValue]);

    const rgb = colorValue?.rgb || { r: 59, g: 130, b: 246 };
    const hsl = colorValue?.hsl || { h: 217, s: 91, l: 60 };
    const hsv = React.useMemo(() => rgbToHsv(rgb), [rgb]);

    // Update color from HSV
    const updateColorFromHSV = React.useCallback(
      (newHsv: HSV) => {
        const newRgb = hsvToRgb(newHsv);
        const newHex = rgbToHex(newRgb);
        setHexValue(newHex);
      },
      [setHexValue]
    );

    // EyeDropper API support
    const supportsEyeDropper = React.useMemo(
      () => globalThis.window !== undefined && "EyeDropper" in globalThis.window,
      []
    );

    const handleEyeDropper = React.useCallback(async () => {
      if (!supportsEyeDropper) return;

      try {
        // @ts-expect-error - EyeDropper API is not in TypeScript definitions yet
        const eyeDropper = new globalThis.window.EyeDropper();
        const result = await eyeDropper.open();
        setHexValue(result.sRGBHex);
      } catch (error) {
        console.error("EyeDropper failed:", error);
      }
    }, [supportsEyeDropper, setHexValue]);

    // Format output strings
    const outputStrings = React.useMemo(
      () => ({
        hex: hexValue,
        rgb: rgbToString(rgb, alpha < 1 ? alpha : undefined),
        hsl: hslToString(hsl, alpha < 1 ? alpha : undefined),
      }),
      [hexValue, rgb, hsl, alpha]
    );

    return (
      <div
        ref={ref}
        className={cn(colorPickerVariants({ size }), className)}
        aria-label={ariaLabel || "Color picker"}
        aria-disabled={disabled}
      >
        {/* Color Preview */}
        <div className="flex items-center gap-3">
          <div>
            <Input
              value={outputStrings[format]}
              readOnly
              className="font-mono text-sm"
              onClick={(e) => e.currentTarget.select()}
            />
          </div>

          {showCopyButton && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => copy(outputStrings[format])}
              aria-label="Copy color value"
            >
              {copied ? (
                <CheckIcon className="h-4 w-4" />
              ) : (
                <CopyIcon className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>

        {/* Saturation/Value Area */}
        <ColorArea
          hue={hsv.h}
          saturation={hsv.s}
          value={hsv.v}
          onChange={(s, v) => updateColorFromHSV({ h: hsv.h, s, v })}
        />

        {/* Hue Slider */}
        <ColorSlider
          type="hue"
          value={hsv.h}
          onChange={(h) => updateColorFromHSV({ ...hsv, h })}
        />
          <div className="flex-1">
            <Input
              value={outputStrings[format]}
              readOnly
              className="font-mono text-sm"
              onClick={(e) => e.currentTarget.select()}
            />
          </div>

        {/* Alpha Slider */}
        {showAlpha && (
          <ColorSlider
            type="alpha"
            value={alpha}
            onChange={setAlpha}
            color={rgb}
          />
        )}

        {/* Format Tabs */}
        {showFormatSwitch && (
          <Tabs value={format} onValueChange={(v) => setFormat(v as typeof format)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="hex">HEX</TabsTrigger>
              <TabsTrigger value="rgb">RGB</TabsTrigger>
              <TabsTrigger value="hsl">HSL</TabsTrigger>
            </TabsList>

            <TabsContent value="hex" className="mt-3 space-y-2">
              <div>
                <Label htmlFor="hex-input" className="text-xs">
                  HEX
                </Label>
                <Input
                  id="hex-input"
                  value={hexValue}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    if (isValidHex(newValue)) {
                      setHexValue(newValue);
                    }
                  }}
                  className="font-mono"
                  placeholder="#3B82F6"
                />
              </div>
            </TabsContent>

            <TabsContent value="rgb" className="mt-3 grid grid-cols-3 gap-2">
              {(["r", "g", "b"] as const).map((channel) => (
                <div key={channel}>
                  <Label htmlFor={`rgb-${channel}`} className="text-xs uppercase">
                    {channel}
                  </Label>
                  <Input
                    id={`rgb-${channel}`}
                    type="number"
                    min={0}
                    max={255}
                    value={rgb[channel]}
                    onChange={(e) => {
                      const newValue = clamp(Number.parseInt(e.target.value, 10) || 0, 0, 255);
                      const newRgb = { ...rgb, [channel]: newValue };
                      setHexValue(rgbToHex(newRgb));
                    }}
                    className="font-mono"
                  />
                </div>
              ))}
            </TabsContent>

            <TabsContent value="hsl" className="mt-3 grid grid-cols-3 gap-2">
              <div>
                <Label htmlFor="hsl-h" className="text-xs">
                  H
                </Label>
                <Input
                  id="hsl-h"
                  type="number"
                  min={0}
                  max={360}
                  value={hsl.h}
                  onChange={(e) => {
                    const newH = clamp(Number.parseInt(e.target.value, 10) || 0, 0, 360);
                    const newRgb = hslToRgb({ ...hsl, h: newH });
                    setHexValue(rgbToHex(newRgb));
                  }}
                  className="font-mono"
                />
              </div>
              <div>
                <Label htmlFor="hsl-s" className="text-xs">
                  S
                </Label>
                <Input
                  id="hsl-s"
                  type="number"
                  min={0}
                  max={100}
                  value={hsl.s}
                  onChange={(e) => {
                    const newS = clamp(Number.parseInt(e.target.value, 10) || 0, 0, 100);
                    const newRgb = hslToRgb({ ...hsl, s: newS });
                    setHexValue(rgbToHex(newRgb));
                  }}
                  className="font-mono"
                />
              </div>
              <div>
                <Label htmlFor="hsl-l" className="text-xs">
                  L
                </Label>
                <Input
                  id="hsl-l"
                  type="number"
                  min={0}
                  max={100}
                  value={hsl.l}
                  onChange={(e) => {
                    const newL = clamp(Number.parseInt(e.target.value, 10) || 0, 0, 100);
                    const newRgb = hslToRgb({ ...hsl, l: newL });
                    setHexValue(rgbToHex(newRgb));
                  }}
                  className="font-mono"
                />
              </div>
            </TabsContent>
          </Tabs>
        )}

        {/* EyeDropper Tool */}
        {showEyeDropper && supportsEyeDropper && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleEyeDropper}
            className="w-full"
            aria-label="Pick color from screen"
          >
            <DropletIcon className="h-4 w-4 mr-2" />
            Pick from Screen
          </Button>
        )}

        {/* Color Swatches */}
        {swatches && swatches.length > 0 && (
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Swatches</Label>
            <div className="grid grid-cols-8 gap-2">
              {swatches.map((swatch) => {
                const isSelected = hexValue.toLowerCase() === swatch.toLowerCase();
                return (
                  <button
                    key={swatch}
                    type="button"
                    onClick={() => {
                      if (isValidHex(swatch)) {
                        setHexValue(swatch);
                      }
                    }}
                    className={cn(
                      "w-full aspect-square rounded-md border-2 transition-all hover:scale-110",
                      isSelected
                        ? "border-primary ring-2 ring-primary/20"
                        : "border-transparent hover:border-border"
                    )}
                    style={{ backgroundColor: swatch }}
                    aria-label={`Select color ${swatch}`}
                    title={swatch}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }
);
ColorPicker.displayName = "ColorPicker";

// ============================================================================
// ColorPickerPopover Component (Trigger + Popover)
// ============================================================================

export interface ColorPickerPopoverProps extends Omit<ColorPickerProps, "size"> {
  /** Trigger button text */
  triggerLabel?: string;
  /** Popover side */
  side?: "top" | "right" | "bottom" | "left";
  /** Popover align */
  align?: "start" | "center" | "end";
}

export const ColorPickerPopover = React.forwardRef<HTMLButtonElement, ColorPickerPopoverProps>(
  (
    {
      value,
      onChange,
      defaultValue = "#3B82F6",
      triggerLabel = "Pick Color",
      side = "bottom",
      align = "start",
      ...pickerProps
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const [hexValue, setHexValue] = useControllableState(value, defaultValue, onChange);

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            variant="outline"
            className={
              cn(
                "justify-start gap-2 w-[180px]",
                globalThis.window !== undefined &&
                  (document.body.classList.contains('dark') ||
                    globalThis.window.matchMedia('(prefers-color-scheme: dark)').matches)
                  ? 'border-[var(--colors-neutral-100)]'
                  : ''
              )
            }
            aria-label={triggerLabel}
          >
            <div
              className="w-4 h-4 rounded "
              style={{ backgroundColor: hexValue }}
            />
            <span className="font-mono text-sm">{hexValue}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent side={side} align={align} className="w-auto p-0">
          <ColorPicker
            value={hexValue}
            onChange={(newValue) => {
              setHexValue(newValue);
              onChange?.(newValue);
            }}
            {...pickerProps}
          />
        </PopoverContent>
      </Popover>
    );
  }
);
ColorPickerPopover.displayName = "ColorPickerPopover";

// ============================================================================
// Exports
// ============================================================================

export { ColorArea, ColorSlider };
