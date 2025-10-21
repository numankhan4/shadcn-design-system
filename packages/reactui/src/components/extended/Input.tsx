import * as React from "react";

import {cva, type VariantProps} from "class-variance-authority";
import {Input as BaseInput} from "../ui/Input";
import {extendComponent} from "../../utils/extend-component";
import {cn} from "../../utils/cn";


const inputVariants = cva(
    "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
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

export const Input = extendComponent<typeof BaseInput, BaseProps & ExtendedInputExtraProps>(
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
