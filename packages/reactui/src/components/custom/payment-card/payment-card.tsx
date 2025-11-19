"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { cva, type VariantProps } from "class-variance-authority"
import { detectCardType, maskCardNumber, formatCardNumber } from "../../../utils/card-utils"
import { PaymentCardProvider, type PaymentCardVariant, type PaymentCardSize, type PaymentCardMaskType, type PaymentCardStatus } from "./payment-card-context"
import { Badge } from "../../ui/badge"

const paymentCardVariants = cva(
  "relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-2xl transition-all duration-300 hover:shadow-3xl",
  {
    variants: {
      variant: {
        horizontal: "flex flex-col justify-between p-6",
        vertical: "flex flex-col justify-between p-5",
      },
      size: {
        sm: "",
        md: "",
        lg: "",
        xl: "",
      },
    },
    compoundVariants: [
      // Horizontal sizes
      {
        variant: "horizontal",
        size: "sm",
        className: "w-[280px] h-[176px] rounded-xl",
      },
      {
        variant: "horizontal",
        size: "md",
        className: "w-[320px] h-[200px] rounded-xl",
      },
      {
        variant: "horizontal",
        size: "lg",
        className: "w-[360px] h-[225px] rounded-2xl",
      },
      {
        variant: "horizontal",
        size: "xl",
        className: "w-[400px] h-[250px] rounded-2xl",
      },
      // Vertical sizes
      {
        variant: "vertical",
        size: "sm",
        className: "w-[200px] h-[320px] rounded-xl",
      },
      {
        variant: "vertical",
        size: "md",
        className: "w-[220px] h-[360px] rounded-xl",
      },
      {
        variant: "vertical",
        size: "lg",
        className: "w-[240px] h-[400px] rounded-2xl",
      },
      {
        variant: "vertical",
        size: "xl",
        className: "w-[260px] h-[440px] rounded-2xl",
      },
    ],
    defaultVariants: {
      variant: "horizontal",
      size: "md",
    },
  }
)

export interface PaymentCardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof paymentCardVariants> {
  /** Brand logo URL */
  brandLogo?: string
  /** Card number */
  cardNumber: string
  /** Account holder name */
  accountHolderName: string
  /** Card balance */
  cardBalance?: string
  /** Validity date (MM/YY) */
  validity: string
  /** CVV number */
  cvv: string
  /** Program name */
  programName?: string
  /** Card mask type */
  cardMaskType?: PaymentCardMaskType
  /** Custom range for masking (e.g., "6-11") */
  cardMaskCustomRange?: string
  /** Mask CVV */
  maskCVV?: boolean
  /** Mask validity */
  maskValidity?: boolean
  /** Validity label */
  validityLabel?: string
  /** CVV label */
  cvvLabel?: string
  /** Card status */
  cardStatus?: PaymentCardStatus
  /** Card status text */
  cardStatusText?: string
  /** Currency code */
  currencyCode?: string
  /** Balance prefix */
  balancePrefix?: string
  /** Hide status badge */
  hideStatus?: boolean
  /** Hide brand logo */
  hideLogo?: boolean
  /** Custom card background image */
  customCardImage?: string
  /** Card background image */
  cardImage?: string
}

export const PaymentCard = React.forwardRef<HTMLDivElement, PaymentCardProps>(
  (
    {
      brandLogo,
      cardNumber,
      accountHolderName,
      cardBalance,
      validity,
      cvv,
      programName,
      cardMaskType = "partial",
      cardMaskCustomRange,
      maskCVV = false,
      maskValidity = false,
      validityLabel = "VALID THRU",
      cvvLabel = "CVV",
      cardStatus = "default",
      cardStatusText = "Active",
      currencyCode = "USD",
      balancePrefix = "Balance",
      variant = "horizontal",
      size = "md",
      hideStatus = false,
      hideLogo = false,
      customCardImage,
      cardImage,
      className,
      ...props
    },
    ref
  ) => {
    // Detect card type
    const cardType = detectCardType(cardNumber)
    
    // Format and mask card number
    const effectiveMaskType = cardMaskType === "cvv" ? "full" : cardMaskType
    const maskedNumber = maskCardNumber(cardNumber, effectiveMaskType, cardMaskCustomRange)
    const formattedNumber = maskedNumber.includes('•') 
      ? maskedNumber 
      : formatCardNumber(maskedNumber, cardType?.maskPattern)
    
    // Mask CVV and validity if needed
    const displayCVV = maskCVV ? '•••' : cvv
    const displayValidity = maskValidity ? '••/••' : validity
    
    // Status badge variants
    const statusVariants: Record<PaymentCardStatus, "default" | "secondary" | "destructive" | "outline"> = {
      success: "default",
      warning: "secondary",
      error: "destructive",
      info: "outline",
      default: "secondary",
    }
    
    const statusColors: Record<PaymentCardStatus, string> = {
      success: "bg-green-500 text-white",
      warning: "bg-amber-500 text-white",
      error: "bg-red-500 text-white",
      info: "bg-blue-500 text-white",
      default: "bg-gray-400 text-white",
    }
    
    const contextValue = {
      variant: variant || "horizontal",
      size: size || "md",
      cardMaskType: cardMaskType || "partial",
      cardMaskCustomRange,
      maskCVV: maskCVV || false,
      maskValidity: maskValidity || false,
      hideStatus: hideStatus || false,
      hideLogo: hideLogo || false,
    }
    
    return (
      <PaymentCardProvider value={contextValue}>
        <div
          ref={ref}
          className={cn(paymentCardVariants({ variant, size }), className)}
          style={{
            backgroundImage: customCardImage || cardImage ? `url(${customCardImage || cardImage})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          {...props}
        >
          {/* Card pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-white blur-3xl" />
          </div>
          
          {/* Content */}
          <div className="relative z-10 flex h-full flex-col justify-between">
            {/* Header */}
            <div className="flex items-start justify-between">
              {!hideLogo && brandLogo && (
                <img 
                  src={brandLogo} 
                  alt="Brand logo" 
                  className={cn(
                    "object-contain",
                    size === "sm" && "h-6",
                    size === "md" && "h-8",
                    size === "lg" && "h-10",
                    size === "xl" && "h-12"
                  )}
                />
              )}
              
              {!hideStatus && cardStatusText && (
                <Badge 
                  className={cn(
                    statusColors[cardStatus],
                    "text-xs font-semibold"
                  )}
                >
                  {cardStatusText}
                </Badge>
              )}
            </div>
            
            {/* Card content based on variant */}
            {variant === "horizontal" ? (
              <>
                {/* Card Number */}
                <div className={cn(
                  "font-mono tracking-wider",
                  size === "sm" && "text-base",
                  size === "md" && "text-lg",
                  size === "lg" && "text-xl",
                  size === "xl" && "text-2xl"
                )}>
                  {formattedNumber}
                </div>
                
                {/* Account Holder Name */}
                <div className={cn(
                  "font-semibold uppercase",
                  size === "sm" && "text-sm",
                  size === "md" && "text-base",
                  size === "lg" && "text-lg",
                  size === "xl" && "text-xl"
                )}>
                  {accountHolderName}
                </div>
                
                {/* Card Balance */}
                {cardBalance && (
                  <div className={cn(
                    "font-medium",
                    size === "sm" && "text-xs",
                    size === "md" && "text-sm",
                    size === "lg" && "text-base",
                    size === "xl" && "text-lg"
                  )}>
                    {balancePrefix} {cardBalance} {currencyCode}
                  </div>
                )}
                
                {/* Bottom row */}
                <div className="flex items-end justify-between">
                  <div className="flex gap-6">
                    {/* Validity */}
                    <div>
                      <div className={cn(
                        "text-[10px] uppercase tracking-wider opacity-70",
                        size === "xl" && "text-xs"
                      )}>
                        {validityLabel}
                      </div>
                      <div className={cn(
                        "font-mono font-semibold",
                        size === "sm" && "text-xs",
                        size === "md" && "text-sm",
                        size === "lg" && "text-base",
                        size === "xl" && "text-lg"
                      )}>
                        {displayValidity}
                      </div>
                    </div>
                    
                    {/* CVV */}
                    <div>
                      <div className={cn(
                        "text-[10px] uppercase tracking-wider opacity-70",
                        size === "xl" && "text-xs"
                      )}>
                        {cvvLabel}
                      </div>
                      <div className={cn(
                        "font-mono font-semibold",
                        size === "sm" && "text-xs",
                        size === "md" && "text-sm",
                        size === "lg" && "text-base",
                        size === "xl" && "text-lg"
                      )}>
                        {displayCVV}
                      </div>
                    </div>
                  </div>
                  
                  {/* Program Name */}
                  {programName && (
                    <div className={cn(
                      "max-w-[40%] text-right font-medium",
                      size === "sm" && "text-[10px]",
                      size === "md" && "text-xs",
                      size === "lg" && "text-sm",
                      size === "xl" && "text-base"
                    )}>
                      {programName}
                    </div>
                  )}
                  
                  {/* Card Type Logo */}
                  {cardType && (
                    <div className={cn(
                      "font-bold uppercase opacity-80",
                      size === "sm" && "text-xs",
                      size === "md" && "text-sm",
                      size === "lg" && "text-base",
                      size === "xl" && "text-lg"
                    )}>
                      {cardType.name}
                    </div>
                  )}
                </div>
              </>
            ) : (
              // Vertical variant
              <>
                {/* Card Number */}
                <div className={cn(
                  "mt-4 font-mono tracking-wider",
                  size === "sm" && "text-sm",
                  size === "md" && "text-base",
                  size === "lg" && "text-lg",
                  size === "xl" && "text-xl"
                )}>
                  {formattedNumber.split(' ').map((part, index) => (
                    <div key={index}>{part}</div>
                  ))}
                </div>
                
                {/* Account Holder Name */}
                <div className={cn(
                  "mt-6 font-semibold uppercase",
                  size === "sm" && "text-xs",
                  size === "md" && "text-sm",
                  size === "lg" && "text-base",
                  size === "xl" && "text-lg"
                )}>
                  {accountHolderName}
                </div>
                
                {/* Card Balance */}
                {cardBalance && (
                  <div className={cn(
                    "mt-2 font-medium",
                    size === "sm" && "text-xs",
                    size === "md" && "text-sm",
                    size === "lg" && "text-base",
                    size === "xl" && "text-lg"
                  )}>
                    {balancePrefix} {cardBalance} {currencyCode}
                  </div>
                )}
                
                {/* Validity and CVV */}
                <div className="mt-6 flex gap-6">
                  {/* Validity */}
                  <div>
                    <div className={cn(
                      "text-[10px] uppercase tracking-wider opacity-70",
                      size === "xl" && "text-xs"
                    )}>
                      {validityLabel}
                    </div>
                    <div className={cn(
                      "mt-1 font-mono font-semibold",
                      size === "sm" && "text-xs",
                      size === "md" && "text-sm",
                      size === "lg" && "text-base",
                      size === "xl" && "text-lg"
                    )}>
                      {displayValidity}
                    </div>
                  </div>
                  
                  {/* CVV */}
                  <div>
                    <div className={cn(
                      "text-[10px] uppercase tracking-wider opacity-70",
                      size === "xl" && "text-xs"
                    )}>
                      {cvvLabel}
                    </div>
                    <div className={cn(
                      "mt-1 font-mono font-semibold",
                      size === "sm" && "text-xs",
                      size === "md" && "text-sm",
                      size === "lg" && "text-base",
                      size === "xl" && "text-lg"
                    )}>
                      {displayCVV}
                    </div>
                  </div>
                </div>
                
                {/* Program Name */}
                {programName && (
                  <div className={cn(
                    "mt-4 font-medium",
                    size === "sm" && "text-[10px]",
                    size === "md" && "text-xs",
                    size === "lg" && "text-sm",
                    size === "xl" && "text-base"
                  )}>
                    {programName}
                  </div>
                )}
                
                {/* Card Type */}
                {cardType && (
                  <div className={cn(
                    "mt-auto font-bold uppercase opacity-80",
                    size === "sm" && "text-xs",
                    size === "md" && "text-sm",
                    size === "lg" && "text-base",
                    size === "xl" && "text-lg"
                  )}>
                    {cardType.name}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </PaymentCardProvider>
    )
  }
)

PaymentCard.displayName = "PaymentCard"
