"use client"

import * as React from "react"

export type PaymentCardVariant = "horizontal" | "vertical"
export type PaymentCardSize = "sm" | "md" | "lg" | "xl"
export type PaymentCardMaskType = "full" | "partial" | "last-four" | "custom" | "cvv" | "none"
export type PaymentCardStatus = "success" | "warning" | "error" | "info" | "default"

export interface PaymentCardContextValue {
  variant: PaymentCardVariant
  size: PaymentCardSize
  cardMaskType: PaymentCardMaskType
  cardMaskCustomRange?: string
  maskCVV: boolean
  maskValidity: boolean
  hideStatus: boolean
  hideLogo: boolean
}

const PaymentCardContext = React.createContext<PaymentCardContextValue | undefined>(undefined)

export function PaymentCardProvider({ 
  children, 
  value 
}: { 
  children: React.ReactNode
  value: PaymentCardContextValue
}) {
  return (
    <PaymentCardContext.Provider value={value}>
      {children}
    </PaymentCardContext.Provider>
  )
}

export function usePaymentCardContext() {
  const context = React.useContext(PaymentCardContext)
  if (!context) {
    throw new Error("PaymentCard components must be used within PaymentCardRoot")
  }
  return context
}
