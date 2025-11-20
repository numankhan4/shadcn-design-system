"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useSignatureContext } from "./signature-context"
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs"

export interface SignatureTabsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Custom labels for tabs */
  labels?: {
    draw?: string
    upload?: string
  }
  /** Tabs list container className */
  containerClassName?: string
  /** Tab trigger className */
  tabClassName?: string
  /** Tabs root className */
  tabsClassName?: string
  /** Orientation of tabs - "horizontal" (default) or "vertical" */
  orientation?: "horizontal" | "vertical"
  /** Direction of tabs - "ltr" (default) or "rtl" */
  dir?: "ltr" | "rtl"
  /** Enable keyboard activation on focus */
  activationMode?: "automatic" | "manual"
  /** Callback fired before tab change (can prevent change by returning false) */
  onBeforeChange?: (newMode: "draw" | "upload") => boolean | void
  /** Callback fired after tab change */
  onAfterChange?: (newMode: "draw" | "upload") => void
}

export const SignatureTabs = React.forwardRef<HTMLDivElement, SignatureTabsProps>(
  ({ 
    labels = { draw: "Draw", upload: "Upload" }, 
    className,
    containerClassName,
    tabClassName,
    tabsClassName,
    orientation = "horizontal",
    dir = "ltr",
    activationMode = "automatic",
    onBeforeChange,
    onAfterChange,
    ...props 
  }, ref) => {
    const { mode, setMode, disabled } = useSignatureContext()

    const handleValueChange = (value: string) => {
      const newMode = value as "draw" | "upload"
      
      // Call onBeforeChange callback and check if change should be prevented
      if (onBeforeChange) {
        const result = onBeforeChange(newMode)
        if (result === false) return // Prevent change
      }

      // Update mode
      setMode(newMode)

      // Call onAfterChange callback
      if (onAfterChange) {
        onAfterChange(newMode)
      }
    }

    return (
      <div
        ref={ref}
        className={cn("flex items-center justify-center border-b border-border px-4 py-3", className)}
        {...props}
      >
        <Tabs 
          value={mode} 
          onValueChange={handleValueChange}
          orientation={orientation}
          dir={dir}
          activationMode={activationMode}
          className={cn("w-auto", tabsClassName)}
        >
          <TabsList className={cn(
            "bg-transparent rounded-none p-0 h-auto w-auto justify-center gap-1 sm:gap-2",
            containerClassName
          )}>
            <TabsTrigger 
              value="draw" 
              disabled={disabled}
              className={cn(
                "bg-transparent rounded-none border-0 border-b-2 border-transparent cursor-pointer",
                "data-[state=active]:border-primary data-[state=active]:text-primary! data-[state=active]:shadow-none data-[state=active]:bg-transparent",
                "dark:data-[state=active]:border-primary dark:data-[state=active]:text-primary! dark:data-[state=active]:bg-transparent",
                "px-3 sm:px-4 py-2 sm:py-2.5 font-medium text-base",
                "transition-colors whitespace-nowrap",
                tabClassName
              )}
            >
              {labels.draw || "Draw"}
            </TabsTrigger>
            <TabsTrigger 
              value="upload" 
              disabled={disabled}
              className={cn(
                "bg-transparent rounded-none border-0 border-b-2 border-transparent cursor-pointer",
                "data-[state=active]:border-primary data-[state=active]:text-primary! data-[state=active]:shadow-none data-[state=active]:bg-transparent",
                "dark:data-[state=active]:border-primary dark:data-[state=active]:text-primary! dark:data-[state=active]:bg-transparent",
                "px-3 sm:px-4 py-2 sm:py-2.5 font-medium text-base",
                "transition-colors whitespace-nowrap",
                tabClassName
              )}
            >
              {labels.upload || "Upload"}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    )
  }
)

SignatureTabs.displayName = "SignatureTabs"