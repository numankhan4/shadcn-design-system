'use client';

import Color from 'color';
import { PipetteIcon } from '@c4/shad-icons';
import { Slider } from 'radix-ui';
import {
  type ComponentProps,
  createContext,
  type HTMLAttributes,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, cn } from "@c4/reactui";

// Utility functions for color conversion
function hslToHsv({ h, s, l }: { h: number; s: number; l: number }) {
  s /= 100; l /= 100;
  const v = l + s * Math.min(l, 1 - l);
  const newS = v === 0 ? 0 : 2 * (1 - l / v);
  return { h, s: newS * 100, v: v * 100 };
}

function hsvToHsl({ h, s, v }: { h: number; s: number; v: number }) {
  s /= 100; v /= 100;
  const l = v * (1 - s / 2);
  const newS = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
  return { h, s: newS * 100, l: l * 100 };
}

function hsvToRgb({ h, s, v }: { h: number; s: number; v: number }) {
  s /= 100; v /= 100;
  let r = 0, g = 0, b = 0;
  const i = Math.floor(h / 60);
  const f = h / 60 - i;
  const p = v * (1 - s);
  const q = v * (1 - s * f);
  const t = v * (1 - s * (1 - f));
  switch (i % 6) {
    case 0: r = v; g = t; b = p; break;
    case 1: r = q; g = v; b = p; break;
    case 2: r = p; g = v; b = t; break;
    case 3: r = p; g = q; b = v; break;
    case 4: r = t; g = p; b = v; break;
    case 5: r = v; g = p; b = q; break;
  }
  return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
}

function rgbToHex({ r, g, b }: { r: number; g: number; b: number }) {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

interface ColorPickerContextValue {
  hue: number;
  saturation: number;
  lightness: number;
  alpha: number;
  mode: string;
  setHue: (hue: number) => void;
  setSaturation: (saturation: number) => void;
  setLightness: (lightness: number) => void;
  setAlpha: (alpha: number) => void;
  setMode: (mode: string) => void;
}

const ColorPickerContext = createContext<ColorPickerContextValue | undefined>(
  undefined
);

export const useColorPicker = () => {
  const context = useContext(ColorPickerContext);

  if (!context) {
    throw new Error('useColorPicker must be used within a ColorPickerProvider');
  }

  return context;
};

export type ColorPickerProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  value?: Parameters<typeof Color>[0];
  defaultValue?: Parameters<typeof Color>[0];
  onChange?: (color: string) => void;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Show alpha slider */
  showAlpha?: boolean;
  /** Show EyeDropper tool */
  showEyeDropper?: boolean;
  /** Show format switcher */
  showFormatSwitch?: boolean;
  /** Show copy button */
  showCopyButton?: boolean;
  /** Show Input */
  showInput?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** ARIA label */
  "aria-label"?: string;
};

export const ColorPicker = ({
  value,
  defaultValue = '#000000',
  onChange,
  showAlpha = true,
  showEyeDropper = true,
  showFormatSwitch = true,
  showCopyButton = true,
  showInput = true,
  disabled = false,
  "aria-label": ariaLabel,
  className,
  ...props
}: ColorPickerProps) => {
  const selectedColor = Color(value);
  const defaultColor = Color(defaultValue);

  const [hue, setHue] = useState(
    selectedColor.hue() || defaultColor.hue() || 0
  );
  const [saturation, setSaturation] = useState(
    selectedColor.saturationl() || defaultColor.saturationl() || 100
  );
  const [lightness, setLightness] = useState(
    selectedColor.lightness() || defaultColor.lightness() || 50
  );
  const [alpha, setAlpha] = useState(
    selectedColor.alpha() * 100 || defaultColor.alpha() * 100
  );
  const [mode, setMode] = useState('hex');
  const [copied, setCopied] = useState(false);

  // Copy to clipboard function
  const copyToClipboard = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  }, []);

  // Update color when controlled value changes
  useEffect(() => {
    if (value) {
      const color = Color.rgb(value).rgb().object();

      setHue(color.r);
      setSaturation(color.g);
      setLightness(color.b);
      setAlpha(color.a);
    }
  }, [value]);

  // Notify parent of changes
  useEffect(() => {
    if (onChange) {
      const color = Color.hsl(hue, saturation, lightness).alpha(alpha / 100);
      onChange(color.hex());
    }
  }, [hue, saturation, lightness, alpha, onChange]);

  const contextValue = useMemo(() => ({
    hue,
    saturation,
    lightness,
    alpha,
    mode,
    setHue,
    setSaturation,
    setLightness,
    setAlpha,
    setMode,
  }), [hue, saturation, lightness, alpha, mode]);

  // Get color string based on current mode
  const getColorString = useCallback(() => {
    const color = Color.hsl(hue, saturation, lightness).alpha(alpha / 100);
    
    switch (mode) {
      case 'hex': {
        return color.hex();
      }
      case 'rgb': {
        const rgb = color.rgb().array().map(v => Math.round(v));
        return `rgb(${rgb.join(', ')})`;
      }
      case 'hsl': {
        const hsl = color.hsl().array().map(v => Math.round(v));
        return `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)`;
      }
      case 'css': {
        const rgba = color.rgb().array().map(v => Math.round(v));
        return `rgba(${rgba.join(', ')}, ${(alpha / 100).toFixed(2)})`;
      }
      default: {
        return color.hex();
      }
    }
  }, [hue, saturation, lightness, alpha, mode]);

  return (
    <ColorPickerContext.Provider value={contextValue}>
      <div
        className={cn('flex flex-col gap-4', className)}
        aria-label={ariaLabel || "Color picker"}
        aria-disabled={disabled}
        {...props}
      >
        {/* Color Preview and Controls */}
        {showInput && (
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Input
                value={getColorString()}
                readOnly
                className="font-mono text-sm"
                onClick={(e) => e.currentTarget.select()}
              />
            </div>
            {showCopyButton && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(getColorString())}
                aria-label="Copy color value"
                disabled={disabled}
              >
                {copied ? '✓' : '📋'}
              </Button>
            )}
          </div>
        )}

       {showAlpha && <div className="flex items-center gap-4">
           <ColorPickerAlpha />
        </div>}

        {/* Format Switcher and Eye Dropper */}
        {(showFormatSwitch || showEyeDropper) && (
          <div className="flex items-center gap-2">
            {showFormatSwitch && <ColorPickerOutput />}
            {showEyeDropper && <ColorPickerEyeDropper />}
          </div>
        )}

        {props.children}
      </div>
    </ColorPickerContext.Provider>
  );
};

export type ColorPickerSelectionProps = Omit<HTMLAttributes<HTMLDivElement>, 'aria-label'> & {
  'aria-label'?: string;
};

export const ColorPickerSelection = memo(
  ({ className, 'aria-label': ariaLabel = 'Color selection', ...props }: ColorPickerSelectionProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const { hue, saturation, lightness, setSaturation, setLightness } = useColorPicker();
    // Use HSV for palette logic
    // Convert HSL to HSV for correct mapping
    // Map context HSL to HSV for palette position
    const hsv = hslToHsv({ h: hue, s: saturation, l: lightness });
    const position = { x: hsv.s / 100, y: 1 - hsv.v / 100 };

    const handlePointerMove = useCallback((event: PointerEvent) => {
      if (!(isDragging && containerRef.current)) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      // Convert x/y to HSV
      const newS = x * 100;
      const newV = 100 - y * 100;
      // Convert HSV to HSL for context setters
      const hsl = hsvToHsl({ h: hue, s: newS, v: newV });
      setSaturation(hsl.s);
      setLightness(hsl.l);
    }, [isDragging, setSaturation, setLightness, hue]);

    useEffect(() => {
      const handlePointerUp = () => setIsDragging(false);
      if (isDragging) {
        globalThis.addEventListener('pointermove', handlePointerMove);
        globalThis.addEventListener('pointerup', handlePointerUp);
      }
      return () => {
        globalThis.removeEventListener('pointermove', handlePointerMove);
        globalThis.removeEventListener('pointerup', handlePointerUp);
      };
    }, [isDragging, handlePointerMove]);

    // Use HSV for background
    const backgroundColor = useMemo(() => {
      const rgb = hsvToRgb({ h: hue, s: 100, v: 100 });
      return rgbToHex(rgb);
    }, [hue]);
    // Dark mode detection
    const isDark = typeof globalThis !== 'undefined' &&
      (document.body.classList.contains('dark') ||
        globalThis.matchMedia('(prefers-color-scheme: dark)').matches);
    // Vibrant gradient for dark mode (matches reference)
    const darkBg = `linear-gradient(to top, rgba(40,40,60,0.8), transparent), linear-gradient(to right, #fff, ${backgroundColor})`;
    const lightBg = `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${backgroundColor})`;
    return (
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        className={cn('relative cursor-crosshair rounded h-[240px]', className)}
        onPointerDown={e => {
          e.preventDefault();
          setIsDragging(true);
          handlePointerMove(e.nativeEvent);
        }}
        style={{
          background: isDark ? darkBg : lightBg,
        }}
        aria-label={ariaLabel}
        onKeyDown={(e) => {
          // Add keyboard navigation
          const step = e.shiftKey ? 10 : 1;
          const rect = containerRef.current?.getBoundingClientRect();
          if (!rect) return;
          
          let newX = position.x;
          let newY = position.y;
          
          switch (e.key) {
            case 'ArrowLeft':
              e.preventDefault();
              newX = Math.max(0, position.x - step / 100);
              break;
            case 'ArrowRight':
              e.preventDefault();
              newX = Math.min(1, position.x + step / 100);
              break;
            case 'ArrowUp':
              e.preventDefault();
              newY = Math.max(0, position.y - step / 100);
              break;
            case 'ArrowDown':
              e.preventDefault();
              newY = Math.min(1, position.y + step / 100);
              break;
            default:
              return;
          }
          
          const newS = newX * 100;
          const newV = 100 - newY * 100;
          const hsl = hsvToHsl({ h: hue, s: newS, v: newV });
          setSaturation(hsl.s);
          setLightness(hsl.l);
        }}
      >
        <div
          className={cn("pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white")}
          style={{
            left: `${position.x * 100}%`,
            top: `${position.y * 100}%`,
          }}
        />
      </div>
    );
  }
);

ColorPickerSelection.displayName = 'ColorPickerSelection';

export type ColorPickerHueProps = ComponentProps<typeof Slider.Root>;

export const ColorPickerHue = ({
  className,
  'aria-label': ariaLabel = 'Hue',
  ...props
}: ColorPickerHueProps) => {
  const { hue, setHue } = useColorPicker();

  return (
    <Slider.Root
      className={cn('relative flex h-4 w-full touch-none', className)}
      max={360}
      onValueChange={([hue]) => setHue(hue)}
      step={1}
      value={[hue]}
      {...props}
    >
      <Slider.Track 
        className="relative my-0.5 h-3 w-full grow rounded-full"
        style={{
          background: 'linear-gradient(90deg, #FF0000, #FFFF00, #00FF00, #00FFFF, #0000FF, #FF00FF, #FF0000)'
        }}
      >
        <Slider.Range className="absolute h-full" />
      </Slider.Track>
      <Slider.Thumb 
        className="block h-4 w-4 rounded-full border border-primary-foreground bg-white shadow transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50" 
        aria-label={ariaLabel}
      />
    </Slider.Root>
  );
};

export type ColorPickerAlphaProps = ComponentProps<typeof Slider.Root>;

export const ColorPickerAlpha = ({
  className,
  'aria-label': ariaLabel = 'Alpha transparency',
  ...props
}: ColorPickerAlphaProps) => {
  const { alpha, setAlpha } = useColorPicker();

  return (
    <Slider.Root
      className={cn('relative flex h-4 w-full touch-none', className)}
      max={100}
      onValueChange={([alpha]) => setAlpha(alpha)}
      step={1}
      value={[alpha]}
      {...props}
    >
      <Slider.Track
        className="relative my-0.5 h-3 w-full grow rounded-full bg-gradient-to-r from-white to-black"
        style={{
          background: 'linear-gradient(90deg, rgba(255,255,255,1), rgba(0,0,0,1))',
        }}
      >
        <Slider.Range className="absolute h-full rounded-full bg-transparent" />
      </Slider.Track>
      <Slider.Thumb 
        className="block h-4 w-4 rounded-full border border-primary-foreground bg-white shadow transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50" 
        aria-label={ariaLabel}
      />
    </Slider.Root>
  );
};

export type ColorPickerEyeDropperProps = ComponentProps<typeof Button>;

export const ColorPickerEyeDropper = ({
  className,
  'aria-label': ariaLabel = 'Pick color from screen',
  ...props
}: ColorPickerEyeDropperProps) => {
  const { setHue, setSaturation, setLightness, setAlpha } = useColorPicker();

  const handleEyeDropper = async () => {
    try {
      // @ts-expect-error - EyeDropper API is experimental
      const eyeDropper = new EyeDropper();
      const result = await eyeDropper.open();
      const color = Color(result.sRGBHex);
      const [h, s, l] = color.hsl().array();

      setHue(h);
      setSaturation(s);
      setLightness(l);
      setAlpha(100);
    } catch (error) {
      console.error('EyeDropper failed:', error);
    }
  };

  return (
    <Button
      className={cn('shrink-0 text-foreground', className)}
      onClick={handleEyeDropper}
      size="icon"
      variant="outline"
      type="button"
      aria-label={ariaLabel}
      {...props}
    >
      <PipetteIcon size={16} />
    </Button>
  );
};


export type ColorPickerOutputProps = ComponentProps<typeof SelectTrigger>;

const formats = ['hex', 'rgb', 'css', 'hsl'];

export const ColorPickerOutput = ({
  className,
  'aria-label': ariaLabel = 'Color format',
  ...props
}: ColorPickerOutputProps) => {
  const { mode, setMode } = useColorPicker();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Select onValueChange={setMode} value={mode} open={isOpen} onOpenChange={setIsOpen}>
      <SelectTrigger 
        className={cn('!h-7 w-18 shrink-0 !text-xs transition-colors !border-input !px-[10px] !py-[6px] [&>svg]:opacity-100!', isOpen ? 'text-foreground' : 'text-muted-foreground', '[&>svg]:text-muted-foreground')} 
        aria-label={ariaLabel}
        {...props}
      >
        <SelectValue placeholder="Mode" />
      </SelectTrigger>
      <SelectContent>
        {formats.map((format) => (
          <SelectItem className="!text-xs" key={format} value={format}>
            {format.toUpperCase()}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

type PercentageInputProps = ComponentProps<typeof Input>;

const PercentageInput = ({ className, 'aria-label': ariaLabel = 'Alpha percentage', ...props }: PercentageInputProps) => {
  return (
    <div className="relative">
      <Input
        readOnly
        type="text"
        aria-label={ariaLabel}
        {...props}
        className={cn(
          'h-7 w-14 rounded-l-none px-2 !text-xs !text-muted-foreground shadow-none',
          'no-focus', // <-- this disables all focus outlines
          className
        )}
      />
      <span className="-translate-y-1/2 absolute top-1/2 right-2 text-muted-foreground !text-xs">
        %
      </span>
    </div>
  );
};

export type ColorPickerFormatProps = HTMLAttributes<HTMLDivElement>;

export const ColorPickerFormat = ({
  className,
  ...props
}: ColorPickerFormatProps) => {
  const { hue, saturation, lightness, alpha, mode } = useColorPicker();
  const color = Color.hsl(hue, saturation, lightness, alpha / 100);

  if (mode === 'hex') {
    const hex = color.hex();

    return (
      <div
        className={cn(
          '-space-x-px relative flex w-full items-center rounded-md',
          className
        )}
        {...props}
      >
        <Input
          className="h-7 rounded-r-none px-2 !text-xs text-muted-foreground shadow-none border-input border-r-0"
          readOnly
          type="text"
          value={hex}
          aria-label="Hex color value"
        />
        <PercentageInput value={alpha} />
      </div>
    );
  }

  if (mode === 'rgb') {
    const rgb = color
      .rgb()
      .array()
      .map((value) => Math.round(value));

    return (
      <div
        className={cn(
          '-space-x-px flex items-center rounded-md shadow-sm',
          className
        )}
        {...props}
      >
        {rgb.map((value, index) => {
          const labels = ['r', 'g', 'b'];
          const ariaLabels = ['Red value', 'Green value', 'Blue value'];
          return (
            <Input
              className={cn(
                'h-7 rounded-r-none px-2 !text-xs !text-muted-foreground shadow-none border-input',
                index && 'rounded-l-none',
                index < rgb.length - 1 && 'border-r-0',
                className
              )}
              key={labels[index]}
              readOnly
              type="text"
              value={value}
              aria-label={ariaLabels[index]}
            />
          );
        })}
        <PercentageInput value={alpha} />
      </div>
    );
  }

  if (mode === 'css') {
    const rgb = color
      .rgb()
      .array()
      .map((value) => Math.round(value));

    return (
      <div className={cn('w-full rounded-md shadow-sm', className)} {...props}>
        <Input
          className="h-7 w-full px-2 !text-xs !text-muted-foreground shadow-none border-input"
          readOnly
          type="text"
          value={`rgba(${rgb.join(', ')}, ${alpha}%)`}
          {...props}
          aria-label="CSS color value"
        />
      </div>
    );
  }

  if (mode === 'hsl') {
    const hsl = color
      .hsl()
      .array()
      .map((value) => Math.round(value));

    return (
      <div
        className={cn(
          '-space-x-px flex items-center rounded-md shadow-sm',
          className
        )}
        {...props}
      >
        {hsl.map((value, index) => {
          const labels = ['h', 's', 'l'];
          const ariaLabels = ['Hue value', 'Saturation value', 'Lightness value'];
          return (
            <Input
              className={cn(
                'h-7 rounded-r-none px-2 !text-xs !text-muted-foreground shadow-none border-input',
                index && 'rounded-l-none',
                index < hsl.length - 1 && 'border-r-0',
                className
              )}
              key={labels[index]}
              readOnly
              type="text"
              value={value}
              aria-label={ariaLabels[index]}
            />
          );
        })}
        <PercentageInput value={alpha} />
      </div>
    );
  }

  return null;
};