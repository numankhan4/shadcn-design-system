import * as React from "react";
import {cn} from "../../../utils/cn";
import {cva, type VariantProps} from "class-variance-authority";
import {Input as BaseInput} from "../../ui/Input";
import {extendComponent} from "../../../utils/extend-component";

const inputVariants = cva(
    "",
    {
        variants: {
            size: {
                sm: "h-8 text-sm px-2",
                md: "h-9 text-base px-3",
                lg: "h-11 text-lg px-4",
            },
            filled: {
                true: "bg-input/80 hover:bg-input/90 dark:bg-input/20 dark:hover:bg-input/30",
            },
            pill: {
                true: "rounded-full",
            }
        },
        defaultVariants: {
            size: "md",
        },
    }
);

export interface ExtendedInputExtraProps extends VariantProps<typeof inputVariants> {
    error?: string;

    [key: string]: unknown;
}

type BaseProps = Omit<React.ComponentPropsWithoutRef<typeof BaseInput>, "size">;

export const InputEX = extendComponent<typeof BaseInput, BaseProps & ExtendedInputExtraProps>(
    BaseInput,
    ({error, className, size, filled, pill, ...props}, ref) => {
        return (
            <div className="w-full">
                <BaseInput
                    ref={ref}
                    aria-invalid={!!error}
                    className={cn(
                        inputVariants({size, filled, pill}),
                        error && "border-destructive",
                        className
                    )}
                    {...props}
                />
                {error && <p className="text-destructive text-sm mt-1">{error}</p>}
            </div>
        );
    }
);

export {inputVariants}
