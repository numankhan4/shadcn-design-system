import * as React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../../../../components/ui/avatar';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface AvatarExtendedProps {
  /** Image source URL */
  src?: string;
  /** Alt text for the image */
  alt?: string;
  /** Fallback text (usually initials) */
  fallback?: string;
  /** Label text displayed next to avatar (usually name) */
  label?: string;
  /** Info text displayed below label (usually email or subtitle) */
  info?: string;
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /** Shape variant */
  variant?: 'default' | 'square' | 'rounded';
  /** Error message to display below the component */
  error?: string;
  className?: string;
}

const sizeClasses = {
  xs: 'size-6',
  sm: 'size-8', 
  md: 'size-10',
  lg: 'size-12',
  xl: 'size-16',
  '2xl': 'size-20',
};

const shapeClasses = {
  default: 'rounded-full',
  square: 'rounded-none',
  rounded: 'rounded-lg',
};

const labelSizeClasses = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
};

const infoSizeClasses = {
  xs: 'text-[0.65rem]',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
  xl: 'text-lg',
  '2xl': 'text-xl',
};

const fallbackSizeClasses = {
  xs: 'text-[0.65rem]',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
  xl: 'text-lg',
  '2xl': 'text-xl',
};

export const AvatarExtended: React.FC<AvatarExtendedProps> = (props) => {
  const {
    src,
    alt,
    fallback,
    label,
    info,
    size = 'md',
    variant = 'default',
    error,
    className,
  } = props;
  const hasError = Boolean(error);
  const hasText = Boolean(label || info);

  const getFallback = () => {
    if (fallback) return fallback;

    if (label) {
      const words = label.trim().split(' ');
      const initials = words
        .slice(0, 2)
        .map(word => word.charAt(0).toUpperCase())
        .join('');
      return initials || '?';
    }

    return 'CN';
  };

  return (
    <div className="flex w-full gap-3 items-center min-w-0">
      <Avatar
        data-error={hasError}
        aria-invalid={hasError ? true : undefined}
        aria-describedby={hasError ? 'avatar-error' : undefined}
        className={cn(
          sizeClasses[size],
          shapeClasses[variant],
          hasError && 'border border-destructive',
          className
        )}
      >
        {src ? (
          <AvatarImage src={src} alt={alt} />
        ) : (
          <AvatarFallback className={cn(fallbackSizeClasses[size])}>
            {getFallback()}
          </AvatarFallback>
        )}
      </Avatar>

      {hasText && (
        <div className="flex flex-col gap-0.5 min-w-0">
          {label && (
            <div
              data-slot="avatar-label"
              className={cn('font-medium leading-tight truncate', labelSizeClasses[size])}
            >
              {label}
            </div>
          )}
          {info && (
            <div
              data-slot="avatar-info"
              className={cn('text-muted-foreground leading-tight truncate', infoSizeClasses[size])}
            >
              {info}
            </div>
          )}
        </div>
      )}

      {hasError && (
        <p
          id="avatar-error"
          className="text-destructive text-sm mt-1"
          data-slot="avatar-error"
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      )}
    </div>
  );
};

// Usage Examples:
// <AvatarExtended src="https://github.com/shadcn.png" alt="@shadcn" />
// <AvatarExtended fallback="CN" label="Connor Name" info="connor@example.com" />
// <AvatarExtended label="John Doe" info="john@example.com" size="lg" variant="rounded" />