"use client"

import * as React from "react"

export type StepState = "incomplete" | "active" | "complete" | "error"

export interface StepConfig {
  label?: string
  description?: string
  optional?: boolean
  error?: boolean
}

interface MultiStepContextType {
  // Core state
  totalSteps: number
  activeStep: number
  completedSteps: Set<number>
  
  // Actions
  setActiveStep: (step: number) => void
  completeStep: (step: number) => void
  resetStep: (step: number) => void
  goToNext: () => void
  goToPrevious: () => void
  
  // Configuration
  orientation: "horizontal" | "vertical"
  variant: "default" | "alternative-label"
  linear: boolean
  color: "default" | "primary" | "secondary" | "success" | "destructive"
  size: "sm" | "md" | "lg"
  activeStyle: "outlined" | "filled"
  iconOnly: boolean
  hideConnector: boolean
  
  // Step configuration
  steps: Map<number, StepConfig>
  setStepConfig: (step: number, config: Partial<StepConfig>) => void
  
  // Utilities
  getStepState: (step: number) => StepState
  canNavigateToStep: (step: number) => boolean
}

export const MultiStepContext = React.createContext<
  MultiStepContextType | undefined
>(undefined)

export const MultiStepContextProvider = ({
  value,
  children,
}: {
  value: MultiStepContextType
  children: React.ReactNode
}) => {
  return React.createElement(
    MultiStepContext.Provider,
    { value },
    children
  )
}

export const useMultiStepContext = () => {
  const context = React.useContext(MultiStepContext)
  if (!context) {
    throw new Error(
      "useMultiStepContext must be used within a MultiStepRoot"
    )
  }
  return context
}