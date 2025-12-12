"use client"

import * as React from "react"
import { useSignatureContext } from "./signature-context-pro"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@c4/reactui"

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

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
        className={cn("flex items-center justify-center border-b border-border px-4 py-2.5", className)}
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
            "bg-transparent rounded-none p-0 h-auto w-auto justify-center",
            containerClassName
          )}>
            <TabsTrigger 
              value="draw" 
              disabled={disabled}
              className={cn(
                "bg-transparent rounded-none border-0 border-b-2 border-transparent cursor-pointer text-base font-medium",
                "data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt! data-[state=active]:shadow-none data-[state=active]:bg-transparent",
                "dark:data-[state=active]:border-primary-alt dark:data-[state=active]:text-primary-alt! dark:data-[state=active]:bg-transparent",
                "px-2 py-1  font-medium text-base",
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
                "bg-transparent rounded-none border-0 border-b-2 border-transparent cursor-pointer text-base font-medium",
                "data-[state=active]:border-primary-alt data-[state=active]:text-primary-alt! data-[state=active]:shadow-none data-[state=active]:bg-transparent",
                "dark:data-[state=active]:border-primary-alt dark:data-[state=active]:text-primary-alt! dark:data-[state=active]:bg-transparent",
                "px-2 py-1 font-medium text-base",
                "transition-colors whitespace-nowrap",
                tabClassName
              )}
            >
              {labels.upload || "Upload"}
            </TabsTrigger>
          </TabsList>
          
          {/* Hidden content panels required for proper ARIA relationships */}
          <TabsContent value="draw" className="hidden" aria-hidden="true" />
          <TabsContent value="upload" className="hidden" aria-hidden="true" />
        </Tabs>
      </div>
    )
  }
)

SignatureTabs.displayName = "SignatureTabs"