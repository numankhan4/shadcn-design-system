"use client"

import * as React from "react"
import { cn } from "../../../utils/cn"
import { cva, type VariantProps } from "class-variance-authority"
import { detectCardType, maskCardNumber, formatCardNumber } from "../../../utils/card-utils"
import { PaymentCardProvider, type PaymentCardVariant, type PaymentCardSize, type PaymentCardMaskType, type PaymentCardStatus } from "./payment-card-context"
import { Badge } from "../../ui/badge"
import { Card } from "../../ui/card"
import { console } from "inspector"

const paymentCardVariants = cva(
  "relative overflow-hidden text-white shadow-2xl transition-all duration-300 hover:shadow-3xl border-0",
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
        className: "w-[324px] h-[200px] rounded-xl",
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
        className: "w-[196px] h-[268px] rounded-xl",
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

export interface PaymentCardProps extends React.ComponentProps<typeof Card>, VariantProps<typeof paymentCardVariants> {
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
  /** Card background color classes (Tailwind classes like 'bg-blue-500' or 'bg-gradient-to-r from-blue-500 to-purple-600') */
  cardColor?: string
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
      cardColor = "bg-gradient-to-br from-indigo-500 to-purple-600",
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
      success: "bg-success text-white",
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
        <Card
          ref={ref}
          className={cn(
            paymentCardVariants({ variant, size }), 
            cardColor,
            customCardImage || cardImage ? "bg-blend-overlay" : "",
            "p-4", 
            className
          )}
          style={{
            ...(customCardImage || cardImage ? {
              backgroundImage: `url(${customCardImage || cardImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            } : {}),
          }}
          {...props}
        >
          {/* Content */}
          <div className="relative flex h-full flex-col justify-between ">
            {/* Header */}
            <div className="flex items-center justify-between">
              {!hideLogo && brandLogo && (
                <img
                  src={brandLogo}
                  alt="Brand logo"
                  className={cn(
                    "object-contain",
                    size === "sm" && "w-10 h-6",
                    size === "md" && "w-12 h-8",
                    size === "lg" && "w-16 h-10",
                    size === "xl" && "w-20 h-12"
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

                {/* Account Holder Name */}
                <div className={cn(
                  "",
                  size === "sm" && "text-sm",
                  size === "md" && "text-sm",
                  size === "lg" && "text-base",
                  size === "xl" && "text-lg"
                )}>
                  {accountHolderName}
                </div>

                {/* Card Number */}
                <div className={cn(
                  "tracking-wider",
                  size === "sm" && "text-base",
                  size === "md" && "text-lg",
                  size === "lg" && "text-xl",
                  size === "xl" && "text-2xl"
                )}>
                  {formattedNumber}
                </div>

                {/* Card Balance */}
                {cardBalance && (
                  <div className={cn(
                    "font-normal",
                    size === "sm" && "text-xs",
                    size === "md" && "text-sm",
                    size === "lg" && "text-base",
                    size === "xl" && "text-lg"
                  )}>
                    {balancePrefix} {cardBalance} {currencyCode}
                  </div>
                )}


                <div className="flex items-end justify-between">
                  <div className="flex gap-6">
                    {/* Validity */}
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "text-[10px] uppercase tracking-wider opacity-70",
                        size === "xl" && "text-xs"
                      )}>
                        {validityLabel}
                      </div>
                      <div className={cn(
                        "font-semibold",
                        size === "sm" && "text-xs",
                        size === "md" && "text-sm",
                        size === "lg" && "text-base",
                        size === "xl" && "text-lg"
                      )}>
                        {displayValidity}
                      </div>
                    </div>

                    {/* CVV */}
                    <div className="flex items-center gap-2">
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
                </div>
                {/* Bottom row */}
                <div className="flex items-center justify-between">
                  {/* Program Name */}
                  {programName && (
                    <div className={cn(
                      "font-medium",
                      size === "sm" && "text-[10px]",
                      size === "md" && "text-sm",
                      size === "lg" && "text-md",
                      size === "xl" && "text-base"
                    )}>
                      {programName}
                    </div>
                  )}

                  {/* Card Type Logo */}
                  {cardType?.logo && (
                    <img
                      src={cardType.logo}
                      alt={cardType.name}
                      className={cn(
                        "object-contain",
                        size === "sm" && "h-4",
                        size === "md" && "h-8",
                        size === "lg" && "h-10",
                        size === "xl" && "h-12"
                      )}
                    />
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
                    "mt-2 font-normal",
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

                {/* Card Type Logo */}
                {cardType?.logo && (
                  <img
                    src={cardType.logo}
                    alt={cardType.name}
                    className={cn(
                      "mt-auto object-contain",
                      size === "sm" && "h-4",
                      size === "md" && "h-8",
                      size === "lg" && "h-10",
                      size === "xl" && "h-12"
                    )}
                  />
                )}
              </>
            )}
          </div>
        </Card>
      </PaymentCardProvider>
    )
  }
)

PaymentCard.displayName = "PaymentCard"
