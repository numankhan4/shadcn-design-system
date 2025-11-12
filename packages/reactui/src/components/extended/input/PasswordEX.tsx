/**
 * @file InputPassword Extended Component
 * @description Auto-generated extended component based on Input
 * @generated 2025-10-24
 * @Author i2c Inc
 */

"use client";

import * as React from "react";
import {cva, type VariantProps} from "class-variance-authority";

import {InputEX as BaseInput} from "./InputEX";
import {createExtendedComponent, extractVariants} from "../../../utils/extend-component";
import {cn} from "../../../utils/cn";
import {Label} from "../../ui/label";
import {Button} from "../../ui/Button";
import {CheckIcon, EyeIcon, EyeOffIcon, XIcon} from "@c4/shad-icons";

// ============================================================================
// Variants
// ============================================================================

/**
 * Extended variants for the InputPassword component
 * Add your custom variants here
 */
const inputPasswordVariants = cva("", {
    variants: {},
    defaultVariants: {},
});

extractVariants(BaseInput, inputPasswordVariants);

// ============================================================================
// Types
// ============================================================================

/**
 * Extended InputPassword component props
 * @interface
 */
export interface ExtendedInputPasswordExtraProps extends VariantProps<typeof inputPasswordVariants> {
    /** Label text */
    label?: string;
    /** Show password strength meter */
    showStrength?: boolean;
    /** Error message */
    error?: string;
}

/**
 * Base props from the original Input component, excluding conflicting props
 */
type BaseProps = Omit<React.ComponentPropsWithoutRef<typeof BaseInput>, keyof VariantProps<typeof inputPasswordVariants>>;

/**
 * Combined props for the InputPassword component
 */
export type InputPasswordProps = BaseProps & ExtendedInputPasswordExtraProps;

const requirements = [
    {id: 'len', regex: /.{12,}/, text: 'At least 12 characters'},
    {id: 'lower', regex: /[a-z]/, text: 'At least 1 lowercase letter'},
    {id: 'upper', regex: /[A-Z]/, text: 'At least 1 uppercase letter'},
    {id: 'digit', regex: /\d/, text: 'At least 1 number'},
    {id: 'special', regex: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/, text: 'At least 1 special character'},
];

function getColor(score: number): string {
    if (score === 0) return 'bg-border';
    if (score <= 1) return 'bg-destructive';
    if (score <= 2) return 'bg-orange-500';
    if (score <= 3) return 'bg-amber-500';
    if (score === 4) return 'bg-yellow-400';
    return 'bg-green-500';
}

function getText(score: number): string {
    if (score === 0) return 'Enter a password';
    if (score <= 2) return 'Weak password';
    if (score <= 3) return 'Medium password';
    if (score === 4) return 'Strong password';
    return 'Very strong password';
}

// ============================================================================
// Component
// ============================================================================

/**
 * InputPassword Component
 *
 * @description
 * Enhanced version of the base Input component with variants and error handling.
 *
 * @example
 * ```tsx
 * <InputPassword error="Something went wrong">
 *   Content
 * </InputPassword>
 * ```
 *
 * @see {@link ../ui/input.tsx} for base component documentation
 */
export const PasswordEX = createExtendedComponent<
    typeof BaseInput,
    InputPasswordProps
>({
    baseComponent: BaseInput,
    mergedVariants: inputPasswordVariants,
    render: (
        componentProps: React.ComponentPropsWithoutRef<typeof BaseInput> & InputPasswordProps,
        ref
    ) => {
    const {label, showStrength = true, error, className: classNameProp, ...props} = componentProps;
    const normalizedClassName = typeof classNameProp === "string" ? classNameProp : undefined;
        const Inner = React.forwardRef<HTMLInputElement>((_, innerRef) => {
            const id = React.useId();
            const [password, setPassword] = React.useState("");
            const [isVisible, setIsVisible] = React.useState(false);

            const toggleVisibility = React.useCallback(
                () => setIsVisible((prev) => !prev),
                []
            );

            const strength = React.useMemo(
                () =>
                    requirements.map((req) => ({
                        ...req,
                        met: req.regex.test(password),
                    })),
                [password]
            );

            const strengthScore = React.useMemo(
                () => strength.filter((req) => req.met).length,
                [strength]
            );

            const hasError = Boolean(error);

            return (
                <div className="w-full max-w-xs space-y-2">
                    {label && <Label htmlFor={id}>{label}</Label>}

                    <div className="relative mb-3">
                        <BaseInput
                            id={id}
                            ref={innerRef}
                            type={isVisible ? "text" : "password"}
                            value={password}
                            onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                                setPassword(event.target.value)
                            }
                            className={cn(
                                "pe-9",
                                inputPasswordVariants(),
                                hasError && "border-destructive",
                                normalizedClassName
                            )}
                            data-error={hasError}
                            aria-invalid={hasError || undefined}
                            aria-describedby={hasError ? `${id}-error` : undefined}
                            {...props}
                        />
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={toggleVisibility}
                            className="h-full text-muted-foreground focus-visible:ring-ring/50 absolute inset-y-0 end-0 rounded-s-none hover:bg-transparent"
                        >
                            {isVisible ? <EyeOffIcon/> : <EyeIcon/>}
                            <span className="sr-only">
                                {isVisible ? "Hide password" : "Show password"}
                            </span>
                        </Button>
                    </div>

                    {showStrength && (
                        <>
                            <div className="mb-4 flex h-1 w-full gap-1">
                                {requirements.map((req, idx) => (
                                    <span
                                        key={req.id}
                                        className={cn(
                                            "h-full flex-1 rounded-full transition-all duration-500 ease-out",
                                            idx < strengthScore ? getColor(strengthScore) : "bg-border"
                                        )}
                                    />
                                ))}
                            </div>

                            <p className="text-foreground text-sm font-medium">
                                {getText(strengthScore)}. Must contain:
                            </p>

                            <ul className="mb-4 space-y-1.5">
                                {strength.map((req) => (
                                    <li key={req.id} className="flex items-center gap-2">
                                        {req.met ? (
                                            <CheckIcon className="size-4 text-green-600 dark:text-green-400"/>
                                        ) : (
                                            <XIcon className="text-muted-foreground size-4"/>
                                        )}
                                        <span
                                            className={cn(
                                                "text-xs",
                                                req.met
                                                    ? "text-green-600 dark:text-green-400"
                                                    : "text-muted-foreground"
                                            )}
                                        >
                      {req.text}
                                            <span className="sr-only">
                        {req.met
                            ? " - Requirement met"
                            : " - Requirement not met"}
                      </span>
                    </span>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}

                    {hasError && (
                        <p
                            id={`${id}-error`}
                            className="text-destructive text-sm mt-1"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}
                </div>
            );
        });

        return <Inner ref={ref}/>;
    },
});

// Set display name for debugging
PasswordEX.displayName = "PasswordEX";

// ============================================================================
// Exports
// ============================================================================

export {inputPasswordVariants};
