/**
 * @file confetti-pro.tsx
 * @description Self-contained confetti button component with reusable hook
 * Based on canvas-confetti library with enhanced customization
 */

import * as React from 'react';
import { Button } from '@c4/reactui/components/ui/Button';
import type {
  GlobalOptions as ConfettiGlobalOptions,
  CreateTypes as ConfettiInstance,
} from 'canvas-confetti';
import confetti from 'canvas-confetti';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Size variant styles matching button sizes
const sizeVariants = {
  xs: "py-1.5 px-2 text-xs",
  sm: "py-1.5 px-3 text-sm",
  md: "py-2 px-4 text-sm",
  lg: "py-2.5 px-6 text-sm",
} as const;

// ============================================
// TYPES
// ============================================

export interface ConfettiOptions {
  /** The number of confetti particles to launch */
  particleCount?: number;
  /** The angle in degrees at which to launch confetti */
  angle?: number;
  /** The spread in degrees of the confetti */
  spread?: number;
  /** The initial velocity of the confetti */
  startVelocity?: number;
  /** The rate at which confetti slows down */
  decay?: number;
  /** The gravity applied to confetti particles */
  gravity?: number;
  /** The horizontal drift applied to particles */
  drift?: number;
  /** Whether confetti particles are flat */
  flat?: boolean;
  /** The number of frames confetti lasts */
  ticks?: number;
  /** The origin point of the confetti */
  origin?: { x: number; y: number };
  /** Array of color strings in HEX format */
  colors?: string[];
  /** Array of shapes for the confetti - can be preset shapes or emoji strings */
  shapes?: (string | confetti.Shape)[];
  /** The z-index of the confetti */
  zIndex?: number;
  /** Disables confetti for users who prefer no motion */
  disableForReducedMotion?: boolean;
  /** Scaling factor for confetti size */
  scalar?: number;
}

// Re-export canvas-confetti types for convenience
export type { GlobalOptions as ConfettiGlobalOptions } from 'canvas-confetti';

// ============================================
// UTILITIES
// ============================================

/**
 * Preprocesses shapes array to convert emoji strings to BitmapShape objects
 * using canvas-confetti's shapeFromText function
 */
function preprocessShapes(shapes: (string | confetti.Shape)[]): confetti.Shape[] {
  return shapes.map((shape) => {
    // If it's already a Shape object, return as-is
    if (typeof shape === 'object' && shape !== null) {
      return shape;
    }

    // If it's a string, check if it's a preset shape or emoji
    if (typeof shape === 'string') {
      // Keep preset shapes as strings
      if (shape === 'square' || shape === 'circle' || shape === 'star') {
        return shape as confetti.Shape;
      }

      // Convert emoji or other text strings to bitmap shapes
      return confetti.shapeFromText(shape);
    }

    // Fallback to square
    return 'square' as confetti.Shape;
  });
}

const DEFAULT_OPTIONS: Required<ConfettiOptions> = {
  particleCount: 50,
  angle: 90,
  spread: 45,
  startVelocity: 45,
  decay: 0.9,
  gravity: 1,
  drift: 0,
  flat: false,
  ticks: 200,
  origin: { x: 0.5, y: 0.5 },
  colors: ['#4C7BFF', '#337FC2', '#FF69B4', '#71B771', '#D5AE08', '#F5B749', '#B964D1'],
  shapes: ['square', 'circle', 'star'],
  zIndex: 100,
  disableForReducedMotion: false,
  scalar: 1,
};

// ============================================
// REUSABLE CONFETTI HOOK - Can be used anywhere
// ============================================

export interface UseConfettiOptions {
  /** Confetti customization options */
  options?: ConfettiOptions;
  /** Global canvas configuration */
  globalOptions?: ConfettiGlobalOptions;
  /** Callback when animation completes */
  onComplete?: () => void;
  /** Callback when confetti fires */
  onFire?: () => void;
  /** Callback when confetti error occurs */
  onConfettiError?: (error: Error) => void;
}

export interface UseConfettiReturn {
  /** Fire confetti with optional override options */
  fire: (overrideOptions?: ConfettiOptions) => Promise<void>;
  /** Whether confetti is currently animating */
  isAnimating: boolean;
  /** Canvas ref to attach to a canvas element */
  canvasRef: React.RefCallback<HTMLCanvasElement>;
}

export function useConfetti(
  hookOptions: UseConfettiOptions = {}
): UseConfettiReturn {
  const {
    options = {},
    globalOptions = { resize: true, useWorker: true },
    onComplete,
    onFire,
    onConfettiError,
  } = hookOptions;

  const instanceRef = React.useRef<ConfettiInstance | null>(null);
  const [isAnimating, setIsAnimating] = React.useState(false);

  const canvasRef = React.useCallback(
    (node: HTMLCanvasElement) => {
      if (node === null) {
        if (instanceRef.current) {
          instanceRef.current.reset();
        }
        instanceRef.current = null;
      } else {
        if (instanceRef.current) return;
        instanceRef.current = confetti.create(node, {
          ...globalOptions,
          resize: true,
        });
      }
    },
    [globalOptions]
  );

  const mergedOptions = React.useMemo((): confetti.Options => {
    const baseOptions = { ...DEFAULT_OPTIONS, ...options };

    // Preprocess shapes to handle emojis and custom text
    if (baseOptions.shapes) {
      baseOptions.shapes = preprocessShapes(baseOptions.shapes);
    }

    return baseOptions as confetti.Options;
  }, [options]);

  // Check for reduced motion preference
  const prefersReducedMotion = React.useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const fire = React.useCallback(
    async (overrideOptions: ConfettiOptions = {}) => {
      try {
        const finalOptions = overrideOptions
          ? { ...mergedOptions, ...overrideOptions }
          : mergedOptions;

        // Preprocess shapes for override options too
        if (finalOptions.shapes && overrideOptions.shapes) {
          finalOptions.shapes = preprocessShapes(overrideOptions.shapes);
        }

        if (!finalOptions.disableForReducedMotion || !prefersReducedMotion) {
          setIsAnimating(true);
          onFire?.();
          await instanceRef.current?.(finalOptions as confetti.Options);
          setIsAnimating(false);
          onComplete?.();
        }
      } catch (error) {
        setIsAnimating(false);
        onConfettiError?.(error as Error);
        console.error('Confetti error:', error);
      }
    },
    [mergedOptions, onComplete, onFire, onConfettiError, prefersReducedMotion]
  );

  return { fire, isAnimating, canvasRef };
}

// ============================================
// CONFETTI BUTTON COMPONENT
// ============================================

export interface ConfettiProProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Button>, 'size'> {
  /** Button label text */
  children?: React.ReactNode;
  /** Size variant */
  size?: keyof typeof sizeVariants;
  /** Button variant (default: "default") */
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  /** Confetti customization options */
  options?: ConfettiOptions;
  /** Global canvas configuration */
  globalOptions?: ConfettiGlobalOptions;
  /** Fire confetti from button position (true) or custom origin (false) */
  fireFromButton?: boolean;
  /** Callback when animation completes */
  onComplete?: () => void;
  /** Callback when confetti fires */
  onFire?: () => void;
  /** Callback when confetti error occurs */
  onConfettiError?: (error: Error) => void;
  /** Additional className */
  className?: string;
}

export const ConfettiPro = React.forwardRef<HTMLButtonElement, ConfettiProProps>(
  function ConfettiPro(props, ref) {
    const {
      children = 'Celebrate!',
      size = 'md',
      variant = 'default',
      options = {},
      globalOptions,
      fireFromButton = true,
      onComplete,
      onFire,
      onConfettiError,
      className,
      onClick,
      ...restProps
    } = props;

    const [isAnimating, setIsAnimating] = React.useState(false);

    const handleClick = React.useCallback(
      async (event: React.MouseEvent<HTMLButtonElement>) => {
        try {
          setIsAnimating(true);
          onFire?.();

          if (fireFromButton) {
            // Calculate button center position and use global confetti
            const rect = event.currentTarget.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;

            // Preprocess options for canvas-confetti
            const processedOptions = { ...options };
            if (processedOptions.shapes) {
              processedOptions.shapes = preprocessShapes(processedOptions.shapes);
            }

            await confetti({
              ...DEFAULT_OPTIONS,
              ...processedOptions,
              origin: {
                x: x / window.innerWidth,
                y: y / window.innerHeight,
              },
            } as confetti.Options);
          } else {
            // Use custom origin from options
            const processedOptions = { ...options };
            if (processedOptions.shapes) {
              processedOptions.shapes = preprocessShapes(processedOptions.shapes);
            }

            await confetti({
              ...DEFAULT_OPTIONS,
              ...processedOptions,
            } as confetti.Options);
          }

          setIsAnimating(false);
          onComplete?.();
          onClick?.(event);
        } catch (error) {
          setIsAnimating(false);
          onConfettiError?.(error as Error);
          console.error('Confetti error:', error);
        }
      },
      [fireFromButton, options, onComplete, onFire, onConfettiError, onClick]
    );

    return (
      <Button
        ref={ref}
        type="button"
        variant={variant}
        onClick={handleClick}
        disabled={isAnimating}
        className={cn(
          'inline-flex items-center justify-center',
          sizeVariants[size],
          className
        )}
        aria-label={typeof children === 'string' ? children : 'Confetti button'}
        {...restProps}
      >
        {children}
      </Button>
    );
  }
);

ConfettiPro.displayName = 'ConfettiPro';


// ============================================================================
// Falling From Top Button Component
// ============================================================================

export interface FallingFromTopButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Duration of the falling confetti animation in milliseconds */
  duration?: number;
  /** Number of particles per animation frame */
  particleCount?: number;
  /** Custom colors for the falling confetti */
  colors?: string[];
  /** Custom shapes for the falling confetti */
  shapes?: ConfettiOptions['shapes'];
  children?: React.ReactNode;
}

export const FallingFromTopButton = React.forwardRef<
  HTMLButtonElement,
  FallingFromTopButtonProps
>(
  (
    {
      duration = 2 * 1000,
      particleCount = 5,
      colors = ['#4C7BFF', '#337FC2', '#FF69B4', '#71B771', '#D5AE08', '#F5B749', '#B964D1'],
      shapes = ['square', 'circle'],
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const handleClick = React.useCallback(
      (event: React.MouseEvent<HTMLButtonElement>) => {
        try {
          const animationEnd = Date.now() + duration;

          const randomInRange = (min: number, max: number) =>
            Math.random() * (max - min) + min;

          // Preprocess shapes for canvas-confetti
          const processedShapes = preprocessShapes(shapes);

          const frame = () => {
            if (Date.now() > animationEnd) return;

            // Confetti falls from the top (y: -0.5 starts above viewport)
            confetti({
              particleCount,
              angle: 270, // Straight down
              spread: 60, // Slight spread left and right
              startVelocity: 15,
              decay: 0.95,
              gravity: 2, // Strong gravity to pull downward
              origin: { x: randomInRange(0, 1), y: -0.5 }, // Random X, above viewport
              colors,
              shapes: processedShapes,
              ticks: 100,
            } as confetti.Options);

            requestAnimationFrame(frame);
          };

          frame();
          onClick?.(event);
        } catch (error) {
          console.error("Falling from top confetti error:", error);
        }
      },
      [duration, particleCount, colors, shapes, onClick]
    );

    return (
      <Button
        ref={ref}
        onClick={handleClick}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

FallingFromTopButton.displayName = 'FallingFromTopButton';

// ============================================
// USAGE EXAMPLES
// ============================================

// 1. Basic Confetti Button (simplest usage):
// <ConfettiPro>Celebrate! ðŸŽ‰</ConfettiPro>

// 2. Confetti with Custom Options:
// <ConfettiPro
//   options={{
//     particleCount: 100,
//     spread: 70,
//     colors: ['#ff0000', '#00ff00', '#0000ff']
//   }}
// >
//   Custom Confetti
// </ConfettiPro>

// 3. Confetti with Size and Variant:
// <ConfettiPro 
//   size="lg"
//   variant="default"
//   options={{ particleCount: 150, spread: 90 }}
// >
//   Large Button
// </ConfettiPro>

// 4. Confetti with Emoji Shapes:
// <ConfettiPro
//   options={{
//     particleCount: 50,
//     shapes: ['ðŸŽ‰', 'â­', 'ðŸ’«', 'âœ¨'],
//     scalar: 2
//   }}
// >
//   Emoji Celebration
// </ConfettiPro>

// 5. Confetti from Custom Origin (not from button):
// <ConfettiPro
//   fireFromButton={false}
//   options={{
//     origin: { x: 0.5, y: 0.5 },
//     particleCount: 100
//   }}
// >
//   Center Confetti
// </ConfettiPro>

// 6. Form Submit with Confetti:
// const handleSubmit = (e: FormEvent) => {
//   e.preventDefault();
//   // Form logic here
// };
// 
// <ConfettiPro
//   variant="default"
//   className="w-full"
//   onClick={handleSubmit}
//   options={{ particleCount: 100, spread: 70 }}
// >
//   Submit Form
// </ConfettiPro>

// 7. Confetti with Callbacks:
// <ConfettiPro
//   onFire={() => console.log('Confetti started!')}
//   onComplete={() => console.log('Animation complete!')}
//   onConfettiError={(err) => console.error('Error:', err)}
// >
//   Tracked Confetti
// </ConfettiPro>

// 8. Using the Hook for Custom Implementations:
// const MyCustomComponent = () => {
//   const { fire, isAnimating, canvasRef } = useConfetti({
//     options: { particleCount: 75, spread: 80 }
//   });
// 
//   return (
//     <>
//       <canvas 
//         ref={canvasRef} 
//         className="pointer-events-none fixed inset-0 z-50" 
//       />
//       <button 
//         onClick={() => fire()} 
//         disabled={isAnimating}
//       >
//         Custom Trigger
//       </button>
//     </>
//   );
// };

// 9. Stars Effect:
// <ConfettiPro
//   options={{
//     particleCount: 80,
//     spread: 360,
//     shapes: ['star', 'circle'],
//     colors: ['#FFD700', '#FFA500', '#FF69B4'],
//     scalar: 1.5
//   }}
// >
//   Starry Effect â­
// </ConfettiPro>

// 10. Achievement Celebration Pattern:
// const handleAchievement = async () => {
//   await saveAchievement();
//   // Confetti fires automatically on click
// };
// 
// <ConfettiPro
//   variant="default"
//   size="lg"
//   onClick={handleAchievement}
//   options={{
//     particleCount: 150,
//     spread: 90,
//     origin: { y: 0.6 }
//   }}
// >
//   Unlock Achievement ðŸ†
// </ConfettiPro>



