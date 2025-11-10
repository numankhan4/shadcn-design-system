"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { useSignatureContext, SignatureMode } from "./signature-context"
import { Button } from "../../ui/Button"

export interface SignatureTabsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Custom labels for tabs */
  labels?: {
    draw?: string
    upload?: string
  }
}

export const SignatureTabs = React.forwardRef<HTMLDivElement, SignatureTabsProps>(
  ({ labels = { draw: "Draw", upload: "Upload" }, className, ...props }, ref) => {
    const { mode, setMode, disabled } = useSignatureContext()

    const tabs: { mode: SignatureMode; label: string }[] = [
      { mode: "draw", label: labels.draw || "Draw" },
      { mode: "upload", label: labels.upload || "Upload" },
    ]

    return (
      <div
        ref={ref}
        role="tablist"
        aria-label="Signature input mode"
        className={cn(
          "flex items-center border-b border-border justify-center py-3 px-4",
          className
        )}
        {...props}
      >
        {tabs.map((tab) => (
          <Button
            key={tab.mode}
            type="button"
            variant="ghost"
            role="tab"
            aria-selected={mode === tab.mode}
            aria-controls={`signature-${tab.mode}-panel`}
            tabIndex={mode === tab.mode ? 0 : -1}
            disabled={disabled}
            onClick={() => setMode(tab.mode)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault()
                const currentIndex = tabs.findIndex((t) => t.mode === mode)
                const nextIndex = e.key === "ArrowRight" 
                  ? (currentIndex + 1) % tabs.length
                  : (currentIndex - 1 + tabs.length) % tabs.length
                setMode(tabs[nextIndex].mode)
              }
            }}
            className={cn(
              "relative px-6 py-3",
              mode === tab.mode && "text-foreground"
            )}
          >
            {tab.label}
            {mode === tab.mode && (
              <span
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                aria-hidden="true"
              />
            )}
          </Button>
        ))}
      </div>
    )
  }
)

SignatureTabs.displayName = "SignatureTabs"