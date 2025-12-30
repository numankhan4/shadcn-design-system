import * as React from 'react';
import {Label} from '@c4/reactui/components/ui/label';
import {FieldLabel} from '@c4/reactui/components/ui/field';


/* -------------------------------------------------------
 * Utility
 * ----------------------------------------------------- */
function cn(...classes: (string | false | null | undefined)[]): string {
    return classes.filter(Boolean).join(' ');
}

/* -------------------------------------------------------
 * Size Variants (Tailwind v4 aligned)
 * ----------------------------------------------------- */
const sizeVariants = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-sm',
} as const;

/* -------------------------------------------------------
 * Required Indicator Color Variants
 * ----------------------------------------------------- */
const requiredColorVariants = {
    destructive: 'text-destructive',
    primary: 'text-primary',
    muted: 'text-muted-foreground',
    accent: 'text-accent-foreground',
} as const;

/* -------------------------------------------------------
 * Label Mapping
 * ----------------------------------------------------- */
const labelComponentMap = {
    Label,
    FieldLabel,
} as const;

type LabelAs = keyof typeof labelComponentMap;

/* -------------------------------------------------------
 * Props
 * ----------------------------------------------------- */
export interface LabelProProps
    extends React.ComponentPropsWithoutRef<typeof Label> {
    labelAs?: LabelAs;
    error?: string;
    required?: boolean;
    requiredCount?: number;
    requiredPosition?: 'start' | 'end';
    requiredColor?: keyof typeof requiredColorVariants;
    size?: keyof typeof sizeVariants;
}

/* -------------------------------------------------------
 * Component
 * ----------------------------------------------------- */
export const LabelPro = React.forwardRef<
    React.ElementRef<typeof Label>,
    LabelProProps
>((props, ref) => {
    const {
        labelAs = 'Label',
        error,
        required = false,
        requiredCount = 1,
        requiredPosition = 'end',
        requiredColor = 'destructive',
        size = 'sm',
        children,
        className,
        ...rest
    } = props;

    const Component = labelComponentMap[labelAs];
    const hasError = Boolean(error);

    const requiredIndicator = required && (
        <div
            className={cn(
                'flex items-center gap-0.5 select-none',
                'relative left-px -top-1',
                requiredColorVariants[requiredColor]
            )}
            aria-label="required"
        >
            {Array.from({length: Math.max(1, requiredCount)}).map((_, i) => (
                <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    width="4"
                    height="4"
                    viewBox="0 0 4 4"
                    fill="none"
                    className="shrink-0"
                >
                    <circle cx="2" cy="2" r="2" fill="currentColor"/>
                </svg>
            ))}
        </div>
    );

    return (
        <div className="w-full space-y-2">
            <Component
                ref={ref}
                className={cn(
                    'flex items-center gap-0.5',
                    sizeVariants[size],
                    hasError && 'text-destructive',
                    className
                )}
                aria-invalid={hasError}
                aria-describedby={hasError ? 'label-pro-error' : undefined}
                {...rest}
            >
                {requiredPosition === 'start' && requiredIndicator}
                {children}
                {requiredPosition === 'end' && requiredIndicator}
            </Component>

            {hasError && (
                <p
                    id="label-pro-error"
                    role="alert"
                    aria-live="polite"
                    className="text-xs text-destructive"
                >
                    {error}
                </p>
            )}
        </div>
    );
});

LabelPro.displayName = 'LabelPro';


