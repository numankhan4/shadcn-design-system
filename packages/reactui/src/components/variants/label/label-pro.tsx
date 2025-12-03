import * as React from 'react';
import {Label} from '../../ui/label';

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
    return classes.filter(Boolean).join(' ');
}

// Gap variant styles for spacing between label and indicator
const gapVariants = {
    none: "gap-0",
    xs: "gap-0.5",
    sm: "gap-1",
    md: "gap-1.5",
    lg: "gap-2",
} as const;

export interface LabelProProps
    extends React.ComponentPropsWithoutRef<typeof Label> {
    /** Error message to display */
    error?: string;
    /** Show required indicator */
    required?: boolean;
    /** Number of asterisks to display */
    requiredCount?: number;
    /** Position of required indicator relative to label text */
    requiredPosition?: 'start' | 'end';
    /** Color of required indicator */
    requiredColor?: 'destructive' | 'primary' | 'muted' | 'accent';
    /** Gap between label text and required indicator */
    gap?: keyof typeof gapVariants;
}

// Color variant styles for required indicator
const requiredColorVariants = {
    destructive: "text-destructive",
    primary: "text-primary",
    muted: "text-muted-foreground",
    accent: "text-accent-foreground",
} as const;

export const LabelPro = React.forwardRef<
    React.ComponentRef<typeof Label>,
    LabelProProps
>((props, ref) => {
    const {
        error,
        required = false,
        requiredCount = 1,
        requiredPosition = 'end',
        requiredColor = 'destructive',
        gap = 'xs',
        children,
        className,
        ...restProps
    } = props;

    const hasError = Boolean(error);

  const bullet = '\u2022';

    // Generate required indicator
    const requiredIndicator = required && (
        <span className="inline-flex flex-wrap gap-0.5" aria-hidden="true">
      {Array.from({ length: Math.max(1, requiredCount) }).map((_, i) => (
          <span
              key={i}
              className={cn("select-none flex flex-row items-center justify-center h-1 w-1 relative top-[-5px] gap-0.5", requiredColorVariants[requiredColor])}
          >
          {bullet}
        </span>
      ))}
    </span>
    );

    const labelContent = requiredPosition === 'start' ? (
        <>
            {requiredIndicator}
            {children}
        </>
    ) : (
        <>
            {children}
            {requiredIndicator}
        </>
    );

    return (
        <div className="w-full space-y-2">
            <Label
                ref={ref}
                className={cn(
                    "flex items-center",
                    required && gapVariants[gap],
                    hasError && 'text-destructive',
                    className
                )}
                aria-invalid={hasError}
                aria-describedby={hasError ? 'label-pro-error' : undefined}
                {...restProps}
            >
                {labelContent}
            </Label>

            {hasError && (
                <p
                    id="label-pro-error"
                    className="text-destructive text-sm"
                    role="alert"
                    aria-live="polite"
                >
                    {error}
                </p>
            )}
        </div>
    );
});

LabelPro.displayName = 'LabelPro';

// Usage Examples:
//
// Basic label:
// <LabelPro>Email Address</LabelPro>
//
// Required label with default indicator:
// <LabelPro required>Email Address</LabelPro>
//
// Required label with multiple indicators:
// <LabelPro required requiredCount={2}>Password</LabelPro>
//
// Required indicator at start with custom color:
// <LabelPro required requiredPosition="start" requiredColor="primary">Name</LabelPro>
//
// With error state:
// <LabelPro required error="This field is required">Email</LabelPro>
//
// Custom gap and color:
// <LabelPro required gap="md" requiredColor="accent">Phone Number</LabelPro>

