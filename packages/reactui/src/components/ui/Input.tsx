import * as React from "react"

import { cn } from "../../utils/cn";

export interface InputProps extends React.ComponentProps<"input"> {
  inputSize?: "xs" | "sm" | "md" | "lg";
}

function Input({ className, type, inputSize = "md", ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input w-full min-w-0 rounded-md border bg-transparent transition-[color,box-shadow] outline-none file:inline-flex file:border-0 file:bg-transparent file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        // Size variants
        {
          // xs: --font-size-paragraph (16px) / leading-3 (12px), h-7 (28px)
          "h-7 px-2 py-1 text-[length:var(--font-size-paragraph)] leading-3 file:h-5 file:text-[length:var(--font-size-small)]": inputSize === "xs",
          // sm: --font-size-lead (20px) / leading-[14px], h-8 (32px)
          "h-8 px-2.5 py-1.5 text-[length:var(--font-size-lead)] leading-[14px] file:h-6 file:text-[length:var(--font-size-small)]": inputSize === "sm",
          // md: --font-size-lead (20px) / leading-[14px], h-9 (36px) - default
          "h-9 px-3 py-1.5 text-[length:var(--font-size-lead)] leading-[14px] file:h-7 file:text-[length:var(--font-size-paragraph)] shadow-xs": inputSize === "md",
          // lg: --font-size-lead (20px) / leading-[14px], h-10 (40px)
          "h-10 px-3.5 py-2 text-[length:var(--font-size-lead)] leading-[14px] file:h-8 file:text-[length:var(--font-size-paragraph)]": inputSize === "lg",
        },
        className
      )}
      {...props}
    />
  )
}

export { Input }
