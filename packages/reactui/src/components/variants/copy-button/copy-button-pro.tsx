import * as React from 'react';
import { Button } from '../../ui/Button';
import { CopyIcon, CircleCheck } from '@c4/shad-icons';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Size variant styles matching button sizes
const sizeVariants = {
  xs: "py-1.5 px-2 text-xs gap-1",
  sm: "py-1.5 px-3 text-sm gap-1.5",
  md: "py-2 px-4 text-sm gap-2", 
  lg: "py-2.5 px-6 text-sm gap-2.5",
} as const;

// Icon size based on button size
const iconSizeVariants = {
  xs: "h-3 w-3",
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
} as const;

// Gap variants for fine-tuned spacing control
const gapVariants = {
  none: "gap-0",
  sm: "gap-1",
  md: "gap-2",
  lg: "gap-3",
} as const;

// ============================================
// REUSABLE COPY HOOK - Can be used anywhere
// ============================================
export interface UseCopyToClipboardOptions {
  /** Duration to show "copied" state in milliseconds */
  copiedDuration?: number;
  /** Callback when copy succeeds */
  onCopySuccess?: () => void;
  /** Callback when copy fails */
  onCopyError?: (error: Error) => void;
}

export interface UseCopyToClipboardReturn {
  /** Whether the text was recently copied */
  copied: boolean;
  /** Function to copy text to clipboard */
  copyToClipboard: (text: string) => Promise<void>;
  /** Reset the copied state manually */
  resetCopied: () => void;
}

export function useCopyToClipboard(
  options: UseCopyToClipboardOptions = {}
): UseCopyToClipboardReturn {
  const { 
    copiedDuration = 2000, 
    onCopySuccess, 
    onCopyError 
  } = options;

  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const copyToClipboard = React.useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onCopySuccess?.();
      
      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      // Set new timeout
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, copiedDuration);
    } catch (error) {
      onCopyError?.(error as Error);
      console.error('Failed to copy text:', error);
      throw error;
    }
  }, [copiedDuration, onCopySuccess, onCopyError]);

  const resetCopied = React.useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setCopied(false);
  }, []);

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return { copied, copyToClipboard, resetCopied };
}

// ============================================
// COPY BUTTON COMPONENT
// ============================================
export interface CopyButtonProProps 
  extends Omit<React.ComponentPropsWithoutRef<typeof Button>, 'size'> {
  /** Text to copy to clipboard */
  textToCopy: string;
  /** Button label text (default: "Copy") */
  label?: string;
  /** Label text when copied (default: "Copied") */
  copiedLabel?: string;
  /** Size variant */
  size?: keyof typeof sizeVariants;
  /** Button variant (default: "secondary") */
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  /** Icon position relative to label */
  iconPosition?: 'start' | 'end';
  /** Gap between icon and label */
  gap?: keyof typeof gapVariants;
  /** Custom icon color (CSS color value or Tailwind class) */
  iconColor?: string;
  /** Custom text color (CSS color value or Tailwind class) */
  textColor?: string;
  /** Duration to show "Copied" state in milliseconds */
  copiedDuration?: number;
  /** Callback when copy succeeds */
  onCopySuccess?: () => void;
  /** Callback when copy fails */
  onCopyError?: (error: Error) => void;
  /** Additional className */
  className?: string;
}

export const CopyButtonPro = React.forwardRef<HTMLButtonElement, CopyButtonProProps>(
  function CopyButtonPro(props, ref) {
    const { 
      textToCopy,
      label = 'Copy',
      copiedLabel = 'Copied',
      size = 'md',
      variant = 'secondary',
      iconPosition = 'end',
      gap,
      iconColor,
      textColor = 'text-secondary-foreground',
      copiedDuration = 2000,
      onCopySuccess,
      onCopyError,
      className,
      onClick,
      ...restProps 
    } = props;

    const { copied, copyToClipboard } = useCopyToClipboard({
      copiedDuration,
      onCopySuccess,
      onCopyError,
    });

    const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      await copyToClipboard(textToCopy);
      onClick?.(e);
    };

    const Icon = copied ? CircleCheck : CopyIcon ;
    const displayLabel = copied ? copiedLabel : label;
    
    // Determine gap class (custom gap overrides size default)
    const gapClass = gap ? gapVariants[gap] : '';

    return (
      <Button
        ref={ref}
        type="button"
        variant={variant}
        onClick={handleCopy}
        className={cn(
          'inline-flex items-center justify-center',
          sizeVariants[size],
          gapClass,
          className
        )}
        aria-label={copied ? copiedLabel : `${label} to clipboard`}
        {...restProps}
      >
        {iconPosition === 'start' && (
          <Icon 
            className={cn(
              iconSizeVariants[size],
              iconColor
            )}
            style={iconColor && !iconColor.startsWith('text-') ? { color: iconColor } : undefined}
            strokeWidth={1.5}
          />
        )}
        
        <span 
          className={cn(textColor)}
          style={textColor && !textColor.startsWith('text-') ? { color: textColor } : undefined}
        >
          {displayLabel}
        </span>
        
        {iconPosition === 'end' && (
          <Icon 
            className={cn(
              iconSizeVariants[size],
              iconColor
            )}
            style={iconColor && !iconColor.startsWith('text-') ? { color: iconColor } : undefined}
            strokeWidth={1.5}
          />
        )}
      </Button>
    );
  }
);

CopyButtonPro.displayName = 'CopyButtonPro';