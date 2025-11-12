"use client"

import * as React from "react"

export type FABPosition = 
  | "bottom-right" 
  | "bottom-left" 
  | "top-right" 
  | "top-left" 
  | "bottom-center" 
  | "top-center"

export type FABSize = "sm" | "md" | "lg" | "xl"
export type FABVariant = "primary" | "secondary" | "success" | "warning" | "destructive" | "outline" | "ghost"
export type FABShape = "circle" | "square" | "pill"
export type FABMenuDirection = "up" | "down" | "left" | "right"

interface FABContextType {
  // Open state
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  toggle: () => void
  open: () => void
  close: () => void
  
  // Configuration
  position: FABPosition
  size: FABSize
  variant: FABVariant
  shape: FABShape
  menuDirection: FABMenuDirection
  disabled: boolean
  
  // Badge
  badgeCount: number | null
  showBadge: boolean
  
  // Actions menu items
  items: FABItemConfig[]
  registerItem: (item: FABItemConfig) => void
  unregisterItem: (id: string) => void
  
  // Callbacks
  onOpenChange?: (open: boolean) => void
  onItemClick?: (item: FABItemConfig) => void
}

export interface FABItemConfig {
  id: string
  label: string
  icon?: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: FABVariant
  href?: string
}

export const FABContext = React.createContext<FABContextType | undefined>(undefined)

export const FABContextProvider = FABContext.Provider

export const useFABContext = () => {
  const context = React.useContext(FABContext)
  if (!context) {
    throw new Error("useFABContext must be used within FABRoot")
  }
  return context
}