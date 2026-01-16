import * as React from 'react'
import {Avatar, AvatarImage, AvatarFallback} from '@c4/reactui/components/ui/avatar'

/* -------------------------------------------------------
 * Utilities
 * ----------------------------------------------------- */
function cn(...classes: (string | false | null | undefined)[]) {
    return classes.filter(Boolean).join(' ')
}

/* -------------------------------------------------------
 * Types
 * ----------------------------------------------------- */
export type AvatarProSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type AvatarProShape = 'circle' | 'rounded' | 'square'
export type AvatarProPosition = 'left' | 'right' | 'top' | 'bottom'
export type AvatarProAlign = 'start' | 'center' | 'end'
export type AvatarProGap = 'none' | 'sm' | 'md' | 'lg'

/* -------------------------------------------------------
 * Size Maps (Tailwind v4)
 * ----------------------------------------------------- */
const avatarSize = {
    xs: 'size-6',
    sm: 'size-8',
    md: 'size-10',
    lg: 'size-12',
    xl: 'size-16',
    '2xl': 'size-20'
} as const

const textSize = {
    xs: 'text-[0.65rem]',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg',
    '2xl': 'text-xl'
} as const

const shapeClass = {
    circle: 'rounded-full',
    rounded: 'rounded-lg',
    square: 'rounded-none'
} as const

const gapClass = {
    none: 'gap-0',
    sm: 'gap-2',
    md: 'gap-3',
    lg: 'gap-4'
} as const

const positionClass = {
    right: 'flex-row',
    left: 'flex-row-reverse',
    bottom: 'flex-col',
    top: 'flex-col-reverse'
} as const

const alignClass = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end'
} as const

/* -------------------------------------------------------
 * Label
 * ----------------------------------------------------- */
export interface AvatarProLabelProps {
    children: React.ReactNode
    size?: AvatarProSize
    className?: string
}

export const AvatarProLabel = React.forwardRef<
    HTMLDivElement,
    AvatarProLabelProps
>(({children, size = 'md', className}, ref) => (
    <div
        ref={ref}
        data-slot="avatar-pro-label"
        className={cn(
            'font-medium leading-tight truncate',
            textSize[size],
            className
        )}
    >
        {children}
    </div>
))
AvatarProLabel.displayName = 'AvatarProLabel'

/* -------------------------------------------------------
 * Description
 * ----------------------------------------------------- */
export interface AvatarProDescriptionProps {
    children: React.ReactNode
    size?: AvatarProSize
    className?: string
}

export const AvatarProDescription = React.forwardRef<
    HTMLDivElement,
    AvatarProDescriptionProps
>(({children, size = 'md', className}, ref) => (
    <div
        ref={ref}
        data-slot="avatar-pro-description"
        className={cn(
            'text-muted-foreground leading-tight truncate',
            textSize[size],
            className
        )}
    >
        {children}
    </div>
))
AvatarProDescription.displayName = 'AvatarProDescription'

/* -------------------------------------------------------
 * Indicator Slot (overlays only)
 * ----------------------------------------------------- */
export interface AvatarProIndicatorProps {
    children: React.ReactNode
    className?: string
}

export const AvatarProIndicator = React.forwardRef<
    HTMLSpanElement,
    AvatarProIndicatorProps
>(({children, className}, ref) => (
    <span
        ref={ref}
        data-slot="avatar-pro-indicator"
        className={cn(
            'absolute inline-flex items-center justify-center',
            className
        )}
    >
    {children}
  </span>
))
AvatarProIndicator.displayName = 'AvatarProIndicator'

/* -------------------------------------------------------
 * Group
 * ----------------------------------------------------- */
export interface AvatarProGroupProps {
    position?: AvatarProPosition
    align?: AvatarProAlign
    gap?: AvatarProGap
    children: React.ReactNode
    className?: string
}

export const AvatarProGroup = React.forwardRef<
    HTMLDivElement,
    AvatarProGroupProps
>(({position = 'right', align = 'center', gap = 'md', children, className}, ref) => {
    const vertical = position === 'top' || position === 'bottom'

    return (
        <div
            ref={ref}
            data-slot="avatar-pro-group"
            className={cn(
                'flex min-w-0',
                positionClass[position],
                gapClass[gap],
                vertical ? alignClass[align] : 'items-center',
                className
            )}
        >
            {children}
        </div>
    )
})
AvatarProGroup.displayName = 'AvatarProGroup'

/* -------------------------------------------------------
 * Root AvatarPro
 * ----------------------------------------------------- */
export interface AvatarProProps {
    src?: string
    alt?: string

    /** Text fallback (initials) */
    fallback?: string

    /** NEW: custom fallback (icon, emoji, JSX) */
    fallbackContent?: React.ReactNode

    size?: AvatarProSize
    shape?: AvatarProShape
    label?: string
    description?: string
    position?: AvatarProPosition
    align?: AvatarProAlign
    gap?: AvatarProGap
    error?: string
    className?: string

    /** Overlays: status, badge, check, plus, etc. */
    children?: React.ReactNode
}

export const AvatarPro = React.forwardRef<
    HTMLDivElement,
    AvatarProProps
>((props, ref) => {
    const {
        src,
        alt,
        fallback,
        fallbackContent,
        size = 'md',
        shape = 'circle',
        label,
        description,
        position = 'right',
        align = 'center',
        gap = 'md',
        error,
        className,
        children
    } = props

    const resolvedFallback = React.useMemo(() => {
        if (fallback) return fallback
        if (label) {
            return label
                .split(' ')
                .slice(0, 2)
                .map(w => w[0]?.toUpperCase())
                .join('')
        }
        return '??'
    }, [fallback, label])

    const hasText = Boolean(label || description)

    const avatarNode = (
        <div className="relative w-fit">
            <Avatar
                ref={ref}
                aria-invalid={error ? true : undefined}
                className={cn(
                    avatarSize[size],
                    shapeClass[shape],
                    error && 'border border-destructive',
                    className
                )}
            >
                {src ? (
                    <AvatarImage src={src} alt={alt}/>
                ) : (
                    <AvatarFallback
                        className={cn(
                            textSize[size],
                            'flex items-center justify-center',
                            !src && Boolean(fallbackContent) && 'bg-transparent'
                        )}
                    >
                        {fallbackContent ?? resolvedFallback}
                    </AvatarFallback>
                )}
            </Avatar>

            {/* overlays only */}
            {children}
        </div>
    )

    if (!hasText && !error) {
        return avatarNode
    }

    return (
        <>
            <AvatarProGroup
                position={position}
                align={align}
                gap={gap}
            >
                {avatarNode}

                {hasText && (
                    <div className="flex min-w-0 flex-col gap-0.5">
                        {label && <AvatarProLabel size={size}>{label}</AvatarProLabel>}
                        {description && (
                            <AvatarProDescription size={size}>
                                {description}
                            </AvatarProDescription>
                        )}
                    </div>
                )}
            </AvatarProGroup>

            {error && (
                <p
                    role="alert"
                    aria-live="polite"
                    className="mt-1 text-sm text-destructive"
                >
                    {error}
                </p>
            )}
        </>
    )
})
AvatarPro.displayName = 'AvatarPro'


