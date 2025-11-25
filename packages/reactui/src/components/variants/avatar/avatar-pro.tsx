import * as React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../../ui/avatar';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Base Avatar Pro component interfaces
export interface AvatarProBaseProps {
  /** Image source URL */
  src?: string;
  /** Alt text for the image */
  alt?: string;
  /** Fallback text (usually initials) */
  fallback?: string;
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /** Shape variant */
  variant?: 'default' | 'square' | 'rounded';
  /** Error message to display */
  error?: string;
  className?: string;
}

export interface AvatarProLabelProps {
  /** Label text (usually name) */
  children: React.ReactNode;
  /** Size variant to match avatar */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

export interface AvatarProDescriptionProps {
  /** Description text (usually email or subtitle) */
  children: React.ReactNode;
  /** Size variant to match avatar */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

export interface AvatarProGroupProps {
  /** Position of label and description relative to avatar */
  position?: 'left' | 'right' | 'top' | 'bottom';
  /** Alignment when position is top/bottom */
  align?: 'start' | 'center' | 'end';
  /** Gap between avatar and content */
  gap?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

// Convenience interface for simple usage
export interface AvatarProProps extends AvatarProBaseProps {
  /** Label text displayed next to avatar (convenience prop) */
  label?: string;
  /** Description text displayed below label (convenience prop) */
  description?: string;
  /** Position of label and description relative to avatar */
  position?: 'left' | 'right' | 'top' | 'bottom';
  /** Alignment when position is top/bottom */
  align?: 'start' | 'center' | 'end';
  /** Gap between avatar and content */
  gap?: 'none' | 'sm' | 'md' | 'lg';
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

const descriptionSizeClasses = {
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

const gapClasses = {
  none: 'gap-0',
  sm: 'gap-2',
  md: 'gap-3',
  lg: 'gap-4',
};

const positionClasses = {
  left: 'flex-row-reverse',
  right: 'flex-row',
  top: 'flex-col-reverse',
  bottom: 'flex-col',
};

const alignClasses = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
};

// Atomic Components
export const AvatarProLabel = React.forwardRef<
  HTMLDivElement,
  AvatarProLabelProps
>(({ children, size = 'md', className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="avatar-label"
    className={cn(
      'font-medium leading-tight truncate',
      labelSizeClasses[size],
      className
    )}
    {...props}
  >
    {children}
  </div>
));
AvatarProLabel.displayName = 'AvatarProLabel';

export const AvatarProDescription = React.forwardRef<
  HTMLDivElement,
  AvatarProDescriptionProps
>(({ children, size = 'md', className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="avatar-description"
    className={cn(
      'text-muted-foreground leading-tight truncate',
      descriptionSizeClasses[size],
      className
    )}
    {...props}
  >
    {children}
  </div>
));
AvatarProDescription.displayName = 'AvatarProDescription';

export const AvatarProGroup = React.forwardRef<
  HTMLDivElement,
  AvatarProGroupProps
>(({ position = 'right', align = 'center', gap = 'md', children, className, ...props }, ref) => {
  const isVertical = position === 'top' || position === 'bottom';
  
  return (
    <div
      ref={ref}
      className={cn(
        'flex w-full min-w-0',
        positionClasses[position],
        gapClasses[gap],
        isVertical ? alignClasses[align] : 'items-center',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
AvatarProGroup.displayName = 'AvatarProGroup';

export const AvatarPro = React.forwardRef<
  HTMLDivElement,
  AvatarProProps
>((props, ref) => {
  const {
    src,
    alt,
    fallback,
    label,
    description,
    size = 'md',
    variant = 'default',
    position = 'right',
    align = 'center',
    gap = 'md',
    error,
    className,
    ...restProps
  } = props;
  
  const hasError = Boolean(error);
  const hasText = Boolean(label || description);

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

  // If no label or description, just return the avatar
  if (!hasText && !error) {
    return (
      <Avatar
        ref={ref}
        className={cn(
          sizeClasses[size],
          shapeClasses[variant],
          hasError && 'border border-destructive',
          className
        )}
        {...restProps}
      >
        {src ? (
          <AvatarImage src={src} alt={alt} />
        ) : (
          <AvatarFallback className={cn(fallbackSizeClasses[size])}>
            {getFallback()}
          </AvatarFallback>
        )}
      </Avatar>
    );
  }

  return (
    <>
      <AvatarProGroup
        ref={ref}
        position={position}
        align={align}
        gap={gap}
        className={className}
        {...restProps}
      >
        <Avatar
          data-error={hasError}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={hasError ? 'avatar-error' : undefined}
          className={cn(
            sizeClasses[size],
            shapeClasses[variant],
            hasError && 'border border-destructive'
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
              <AvatarProLabel size={size}>
                {label}
              </AvatarProLabel>
            )}
            {description && (
              <AvatarProDescription size={size}>
                {description}
              </AvatarProDescription>
            )}
          </div>
        )}
      </AvatarProGroup>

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
    </>
  );
});
AvatarPro.displayName = 'AvatarPro';

// Usage Examples:
//
// Convenience Pattern (Simple):
// <AvatarPro src="https://github.com/shadcn.png" alt="@shadcn" />
// <AvatarPro fallback="CN" label="Connor Name" description="connor@example.com" />
// <AvatarPro label="John Doe" description="john@example.com" size="lg" variant="rounded" position="left" />
//
// Compositional Pattern (Flexible):
// <AvatarProGroup position="top" align="center" gap="lg">
//   <Avatar>
//     <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
//     <AvatarFallback>CN</AvatarFallback>
//   </Avatar>
//   <div className="flex flex-col gap-1">
//     <AvatarProLabel size="lg">Connor Name</AvatarProLabel>
//     <AvatarProDescription size="lg">Software Engineer</AvatarProDescription>
//   </div>
// </AvatarProGroup>
//
// Position Examples:
// <AvatarPro label="Right" description="Default position" position="right" />
// <AvatarPro label="Left" description="Left position" position="left" />
// <AvatarPro label="Top" description="Top position" position="top" align="center" />
// <AvatarPro label="Bottom" description="Bottom position" position="bottom" align="start" />
//
// Direct Atomic Components:
// <AvatarProGroup position="right" gap="lg">
//   <AvatarProLabel size="lg">Custom Label</AvatarProLabel>
//   <Avatar size="lg">
//     <AvatarFallback>JD</AvatarFallback>
//   </Avatar>
//   <AvatarProDescription size="lg">Custom Description</AvatarProDescription>
// </AvatarProGroup>