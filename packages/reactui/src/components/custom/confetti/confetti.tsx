/**
 * @file confetti.tsx
 * @description Animated confetti component using canvas-confetti library
 * Enhanced version based on Magic UI with additional features
 */

"use client";

import * as React from "react";
import type {
  GlobalOptions as ConfettiGlobalOptions,
  CreateTypes as ConfettiInstance,
} from "canvas-confetti";
import { createContext } from "react";
import confetti from "canvas-confetti";
import { cn } from "../../../utils/cn";
import { Button } from "../../../components/ui/Button";

// ============================================================================
// Types
// ============================================================================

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

export interface ConfettiProps extends React.ComponentPropsWithRef<"canvas"> {
  /** Options for customizing the confetti effect */
  options?: ConfettiOptions;
  /** Global options for canvas configuration */
  globalOptions?: ConfettiGlobalOptions;
  /** Whether to manually start confetti (default: true for ref-based control) */
  manualstart?: boolean;
  /** Callback when animation completes */
  onComplete?: () => void;
}

export interface ConfettiRef {
  fire: (options?: ConfettiOptions) => void;
}

export interface UseConfettiOptions extends Omit<ConfettiOptions, 'particleCount'> {
  /** Whether to auto-trigger confetti */
  autoTrigger?: boolean;
  /** Delay before auto-triggering (ms) */
  delay?: number;
  /** Number of particles to generate */
  particleCount?: number;
}

// Re-export canvas-confetti types for convenience
export type { GlobalOptions as ConfettiGlobalOptions } from "canvas-confetti";

// ============================================================================
// Utilities
// ============================================================================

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

// ============================================================================
// Main Component
// ============================================================================

// ============================================================================
// Context for API sharing
// ============================================================================

type Api = {
  fire: (options?: ConfettiOptions) => void;
};

const ConfettiContext = createContext<Api>({} as Api);

// ============================================================================
// Main Component (Enhanced Magic UI approach)
// ============================================================================

export const Confetti = React.forwardRef<ConfettiRef, ConfettiProps>(
  (
    {
      options = {},
      globalOptions = { resize: true, useWorker: true },
      manualstart = true,
      onComplete,
      children,
      className,
      ...rest
    },
    ref
  ) => {
    const instanceRef = React.useRef<ConfettiInstance | null>(null);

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
      if (!globalThis.window) return false;
      return globalThis.window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }, []);

    const fire = React.useCallback(
      async (opts: ConfettiOptions = {}) => {
        try {
          const finalOptions = opts
            ? { ...mergedOptions, ...opts }
            : mergedOptions;

          // Preprocess shapes for override options too
          if (finalOptions.shapes && opts.shapes) {
            finalOptions.shapes = preprocessShapes(opts.shapes);
          }

          if (!finalOptions.disableForReducedMotion || !prefersReducedMotion) {
            await instanceRef.current?.(finalOptions as confetti.Options);
            onComplete?.();
          }
        } catch (error) {
          console.error("Confetti error:", error);
        }
      },
      [mergedOptions, onComplete, prefersReducedMotion]
    );

    const api = React.useMemo(
      () => ({
        fire,
      }),
      [fire]
    );

    React.useImperativeHandle(ref, () => api, [api]);

    React.useEffect(() => {
      if (!manualstart) {
        (async () => {
          try {
            await fire();
          } catch (error) {
            console.error("Confetti effect error:", error);
          }
        })();
      }
    }, [manualstart, fire]);

    return (
      <ConfettiContext.Provider value={api}>
        <canvas
          ref={canvasRef}
          className={cn('pointer-events-none', className)}
          {...rest}
        />
        {children}
      </ConfettiContext.Provider>
    );
  }
);

Confetti.displayName = 'Confetti';

// ============================================================================
// Hook for easier usage
// ============================================================================

export function useConfetti(options: UseConfettiOptions = {}) {
  const confettiRef = React.useRef<ConfettiRef>(null);

  const fire = React.useCallback((overrideOptions?: ConfettiOptions) => {
    confettiRef.current?.fire(overrideOptions);
  }, []);

  // Auto-trigger on mount if specified
  React.useEffect(() => {
    if (options.autoTrigger) {
      const delay = options.delay || 0;
      const timer = setTimeout(() => fire(options), delay);
      return () => clearTimeout(timer);
    }
  }, [options.autoTrigger, options.delay, fire, options]);

  return {
    ref: confettiRef,
    fire,
  };
}

// ============================================================================
// Button Component (Enhanced Magic UI approach)
// ============================================================================

export interface ConfettiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  options?: ConfettiOptions & ConfettiGlobalOptions & { canvas?: HTMLCanvasElement };
  children?: React.ReactNode;
}

export const ConfettiButton = React.forwardRef<HTMLButtonElement, ConfettiButtonProps>(
  ({ options, children, onClick, ...props }, ref) => {
    const handleClick = React.useCallback(async (event: React.MouseEvent<HTMLButtonElement>) => {
      try {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        // Preprocess options for canvas-confetti
        const processedOptions = { ...options };
        if (processedOptions.shapes) {
          processedOptions.shapes = preprocessShapes(processedOptions.shapes);
        }

        await confetti({
          ...processedOptions,
          origin: {
            x: x / window.innerWidth,
            y: y / window.innerHeight,
          },
        } as confetti.Options);

        onClick?.(event);
      } catch (error) {
        console.error("Confetti button error:", error);
      }
    }, [onClick, options]);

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

ConfettiButton.displayName = 'ConfettiButton';