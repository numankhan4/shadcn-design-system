"use client"

import * as React from "react"
import { Card } from '@c4/reactui/components/ui/card'
import { Badge } from '@c4/reactui/components/ui/badge'
import {
  getCardType,
  formatCardNumber,
  maskCardNumber,
  VisaIcon,
  MastercardIcon,
  AmexIcon,
  DinersIcon,
  DiscoverIcon,
  JcbIcon,
  MaestroIcon,
  UnionpayIcon,
  EloIcon,
  HipercardIcon,
  MirIcon,
  GenericIcon
} from "react-svg-credit-card-payment-icons"

// Type definition for card information
interface CardInfo {
  type: string
  lengths: number[]
}

// Simple class name utility for self-contained component
function cn(...classes: (string | boolean | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ")
}

// Context for payment card state
export type PaymentCardProVariant = "horizontal" | "vertical"
export type PaymentCardProSize = "sm" | "md" | "lg" | "xl"
export type PaymentCardProMaskType = "full" | "partial" | "last-four" | "custom" | "cvv" | "none"
export type PaymentCardProStatus = "success" | "warning" | "error" | "info" | "default"

interface PaymentCardProContextValue {
  variant: PaymentCardProVariant
  size: PaymentCardProSize
  cardMaskType: PaymentCardProMaskType
  cardMaskCustomRange?: string
  maskCVV: boolean
  maskValidity: boolean
  hideStatus: boolean
  hideLogo: boolean
}

const PaymentCardProContext = React.createContext<PaymentCardProContextValue | undefined>(undefined)

function usePaymentCardProContext() {
  const context = React.useContext(PaymentCardProContext)
  if (!context) {
    throw new Error("PaymentCardPro components must be used within PaymentCardProGroup")
  }
  return context
}

// Component interfaces
export interface PaymentCardProBaseProps {
  variant?: PaymentCardProVariant
  size?: PaymentCardProSize
  cardMaskType?: PaymentCardProMaskType
  cardMaskCustomRange?: string
  maskCVV?: boolean
  maskValidity?: boolean
  hideStatus?: boolean
  hideLogo?: boolean
}

export interface PaymentCardProGroupProps extends PaymentCardProBaseProps {
  children: React.ReactNode
  className?: string
  cardColor?: string
  customCardImage?: string
  cardImage?: string
}

export interface PaymentCardProHeaderProps {
  brandLogo?: string
  cardStatus?: PaymentCardProStatus
  cardStatusText?: string
  className?: string
}

export interface PaymentCardProHolderProps {
  accountHolderName: string
  className?: string
}

export interface PaymentCardProNumberProps {
  cardNumber: string
  className?: string
}

export interface PaymentCardProBalanceProps {
  cardBalance: string
  currencyCode?: string
  balancePrefix?: string
  className?: string
}

export interface PaymentCardProValidityProps {
  validity: string
  validityLabel?: string
  className?: string
}

export interface PaymentCardProCVVProps {
  cvv: string
  cvvLabel?: string
  className?: string
}

export interface PaymentCardProFooterProps {
  programName?: string
  cardNumber: string
  className?: string
}

// Full PaymentCardPro props (convenience component)
export interface PaymentCardProProps extends PaymentCardProBaseProps {
  brandLogo?: string
  cardNumber: string
  accountHolderName: string
  cardBalance?: string
  validity: string
  cvv: string
  programName?: string
  validityLabel?: string
  cvvLabel?: string
  cardStatus?: PaymentCardProStatus
  cardStatusText?: string
  currencyCode?: string
  balancePrefix?: string
  cardColor?: string
  customCardImage?: string
  cardImage?: string
  className?: string
}

// Style classes
const sizeClasses = {
  horizontal: {
    sm: "w-[280px] rounded-md",
    md: "w-[324px] rounded-md",
    lg: "w-[360px] rounded-md",
    xl: "w-[400px] rounded-md",
  },
  vertical: {
    sm: "w-[200px] rounded-md",
    md: "w-[220px] rounded-md",
    lg: "w-[240px] rounded-md",
    xl: "w-[260px] rounded-md",
  },
}


const textSizeClasses = {
  sm: "text-sm",
  md: "text-sm",
  lg: "text-base",
  xl: "text-lg",
}

const numberSizeClasses = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
  xl: "text-xl",
}

const logoSizeClasses = {
  sm: "w-10 h-6",
  md: "w-12 h-8",
  lg: "w-16 h-10",
  xl: "w-20 h-12",
}

const statusColors: Record<PaymentCardProStatus, string> = {
  success: "bg-success text-white",
  warning: "bg-amber-500 text-white",
  error: "bg-red-500 text-white",
  info: "bg-blue-500 text-white",
  default: "bg-gray-400 text-white",
}

// PaymentCardProGroup - Root component with context
export const PaymentCardProGroup = React.forwardRef<HTMLDivElement, PaymentCardProGroupProps>(
  (
    {
      variant = "horizontal",
      size = "md",
      cardMaskType = "partial",
      cardMaskCustomRange,
      maskCVV = false,
      maskValidity = false,
      hideStatus = false,
      hideLogo = false,
      cardColor = "bg-[#242424]",
      customCardImage,
      cardImage,
      children,
      className,
    },
    ref
  ) => {
    const contextValue: PaymentCardProContextValue = {
      variant,
      size,
      cardMaskType,
      cardMaskCustomRange,
      maskCVV,
      maskValidity,
      hideStatus,
      hideLogo,
    }

    return (
      <PaymentCardProContext.Provider value={contextValue}>
        <Card
          ref={ref}
          className={cn(
            "relative overflow-hidden text-white transition-all duration-300 border-0",
            variant === "horizontal" ? "flex flex-col justify-between p-6" : "flex flex-col justify-between p-5",
            sizeClasses[variant][size],
            customCardImage || cardImage ? "bg-blend-overlay" : "",
            "p-4",
            cardColor,
            className
          )}
          style={{
            ...(customCardImage || cardImage
              ? {
                  backgroundImage: `url(${customCardImage || cardImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : {}),
          }}
        >
          <div className="relative flex h-full flex-col justify-between">{children}</div>
        </Card>
      </PaymentCardProContext.Provider>
    )
  }
)
PaymentCardProGroup.displayName = "PaymentCardProGroup"

// PaymentCardProHeader - Header with logo and status
export const PaymentCardProHeader = React.forwardRef<HTMLDivElement, PaymentCardProHeaderProps>(
  ({ brandLogo, cardStatus = "default", cardStatusText, className }, ref) => {
    const { size, hideStatus, hideLogo } = usePaymentCardProContext()

    return (
      <div ref={ref} className={cn("flex items-start justify-between mb-4", className)}>
        {!hideLogo && brandLogo && (
          <img src={brandLogo} alt="Brand logo" className={cn("object-contain", logoSizeClasses[size])} />
        )}

        {!hideStatus && cardStatusText && (
          <Badge className={cn(statusColors[cardStatus], "text-xs font-medium")}>{cardStatusText}</Badge>
        )}
      </div>
    )
  }
)
PaymentCardProHeader.displayName = "PaymentCardProHeader"

// PaymentCardProHolder - Account holder name
export const PaymentCardProHolder = React.forwardRef<HTMLDivElement, PaymentCardProHolderProps>(
  ({ accountHolderName, className }, ref) => {
    const { size } = usePaymentCardProContext()

    return (
      <div ref={ref} className={cn(textSizeClasses[size], "mb-0.5",className)}>
        {accountHolderName}
      </div>
    )
  }
)
PaymentCardProHolder.displayName = "PaymentCardProHolder"

// PaymentCardProNumber - Card number
export const PaymentCardProNumber = React.forwardRef<HTMLDivElement, PaymentCardProNumberProps>(
  ({ cardNumber, className }, ref) => {
    const { size, cardMaskType, cardMaskCustomRange } = usePaymentCardProContext()

    const effectiveMaskType = cardMaskType === "cvv" ? "full" : cardMaskType
    
    // For partial masking, we'll render differently
    if (effectiveMaskType === "partial" && cardNumber.length >= 10) {
      const first6 = cardNumber.substring(0, 6)
      const last4 = cardNumber.substring(cardNumber.length - 4)
      const middleMaskCount = cardNumber.length - 10
      
      // Calculate how to split middle dots (2 + 4 for 6 dots, adjust for other counts)
      let middleDotsFormatted = ""
      if (middleMaskCount > 0) {
        const dots = Array(middleMaskCount).fill("â€¢").join("")
        // Split as 2 + remaining (typically 2 + 4 for 16-digit cards)
        const firstGroup = dots.substring(0, 2)
        const secondGroup = dots.substring(2)
        middleDotsFormatted = secondGroup ? `${firstGroup} ${secondGroup}` : firstGroup
      }
      
      // Format with spacing
      const formattedFirst6 = first6.replace(/.{4}/g, "$& ").trim()
      const formattedLast4 = last4.replace(/.{4}/g, "$& ").trim()
      
      return (
        <div ref={ref} className={cn(numberSizeClasses[size], "mb-1", className)}>
          {formattedFirst6}
          {middleDotsFormatted && ` ${middleDotsFormatted}`}
          {" "}
          {formattedLast4}
        </div>
      )
    }
    
    // Custom masking logic to support all other mask types
    let displayNumber = cardNumber
    
    switch (effectiveMaskType) {
      case "full":
        displayNumber = cardNumber.replace(/./g, "â€¢")
        break
      case "last-four":
        // Mask all but last 4 digits
        if (cardNumber.length > 4) {
          const last4 = cardNumber.substring(cardNumber.length - 4)
          const maskLength = cardNumber.length - 4
          displayNumber = "â€¢".repeat(maskLength) + last4
        }
        break
      case "custom":
        // Custom range masking
        if (cardMaskCustomRange) {
          const [start, end] = cardMaskCustomRange.split("-").map(Number)
          if (!isNaN(start) && !isNaN(end)) {
            displayNumber =
              cardNumber.substring(0, start) +
              "â€¢".repeat(end - start) +
              cardNumber.substring(end)
          }
        }
        break
      case "none":
      default:
        // No masking, just format
        displayNumber = cardNumber
        break
    }
    
    // Format the card number with proper spacing - group into chunks of 4
    const formattedNumber = displayNumber.replace(/.{4}/g, "$& ").trim()

    return (
      <div ref={ref} className={cn(numberSizeClasses[size], className)}>
        {formattedNumber}
      </div>
    )
  }
)
PaymentCardProNumber.displayName = "PaymentCardProNumber"

// PaymentCardProBalance - Card balance
export const PaymentCardProBalance = React.forwardRef<HTMLDivElement, PaymentCardProBalanceProps>(
  ({ cardBalance, currencyCode = "USD", balancePrefix = "Balance", className }, ref) => {
    const { size } = usePaymentCardProContext()

    const balanceSizeClasses = {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
      xl: "text-lg",
    }

    return (
      <div ref={ref} className={cn("font-normal", balanceSizeClasses[size], className)}>
        {balancePrefix} {cardBalance} {currencyCode}
      </div>
    )
  }
)
PaymentCardProBalance.displayName = "PaymentCardProBalance"

// PaymentCardProValidity - Validity date
export const PaymentCardProValidity = React.forwardRef<HTMLDivElement, PaymentCardProValidityProps>(
  ({ validity, validityLabel = "VALID THRU", className }, ref) => {
    const { size, maskValidity, variant } = usePaymentCardProContext()

    const displayValidity = maskValidity ? "â€¢â€¢/â€¢â€¢" : validity

    const labelSizeClasses = {
      sm: "text-xs",
      md: "text-xs",
      lg: "text-xs",
      xl: "text-xs",
    }

    const valueSizeClasses = {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
      xl: "text-lg",
    }

    return (
      <div ref={ref} className={cn(
        variant === "vertical" ? "flex flex-col gap-2" : "flex items-center gap-2 flex-wrap",
        className
      )}>
        <div className={cn("uppercase font-medium opacity-70", labelSizeClasses[size])}>{validityLabel}</div>
        <div className={cn("font-medium", valueSizeClasses[size])}>{displayValidity}</div>
      </div>
    )
  }
)
PaymentCardProValidity.displayName = "PaymentCardProValidity"

// PaymentCardProCVV - CVV
export const PaymentCardProCVV = React.forwardRef<HTMLDivElement, PaymentCardProCVVProps>(
  ({ cvv, cvvLabel = "CVV", className }, ref) => {
    const { size, maskCVV, variant } = usePaymentCardProContext()

    const displayCVV = maskCVV ? "â€¢â€¢â€¢" : cvv

    const labelSizeClasses = {
      sm: "text-xs",
      md: "text-xs",
      lg: "text-xs",
      xl: "text-xs",
    }

    const valueSizeClasses = {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
      xl: "text-lg",
    }

    return (
      <div ref={ref} className={cn(
        variant === "vertical" ? "flex flex-col gap-2" : "flex items-center gap-2 flex-wrap",
        className
      )}>
        <div className={cn("uppercase font-medium opacity-70", labelSizeClasses[size])}>{cvvLabel}</div>
        <div className={cn("font-medium", valueSizeClasses[size])}>{displayCVV}</div>
      </div>
    )
  }
)
PaymentCardProCVV.displayName = "PaymentCardProCVV"

// Helper function to get the appropriate icon component
function getCardIcon(cardNumber: string) {
  const cardType = getCardType(cardNumber)
  if (!cardType) return GenericIcon
  
  const iconMap: Record<string, React.ComponentType<{ format?: 'flat' | 'flatRounded' | 'logo' | 'logoBorder' | 'mono' | 'monoOutline'; width?: number; className?: string }>> = {
    Visa: VisaIcon,
    Mastercard: MastercardIcon,
    AmericanExpress: AmexIcon,
    Amex: AmexIcon,
    DinersClub: DinersIcon,
    Diners: DinersIcon,
    Discover: DiscoverIcon,
    JCB: JcbIcon,
    Jcb: JcbIcon,
    Maestro: MaestroIcon,
    UnionPay: UnionpayIcon,
    Unionpay: UnionpayIcon,
    Elo: EloIcon,
    Hipercard: HipercardIcon,
    Mir: MirIcon,
  }
  
  return iconMap[cardType] || GenericIcon
}

// PaymentCardProFooter - Program name and card type logo
export const PaymentCardProFooter = React.forwardRef<HTMLDivElement, PaymentCardProFooterProps>(
  ({ programName, cardNumber, className }, ref) => {
    const { size, variant } = usePaymentCardProContext()

    const programSizeClasses = {
      horizontal: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-md",
        xl: "text-base",
      },
      vertical: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-md",
        xl: "text-base",
      },
    }

    // Fixed card logo size: 50x32 for all variants and sizes
    const cardLogoWidth = 50
    const cardLogoHeight = 32

    const IconComponent = getCardIcon(cardNumber)

    return (
      <div ref={ref} className={cn("flex items-center justify-between", className)}>
        <div className={cn("font-normal", programSizeClasses[variant][size])}>
          {programName}
        </div>

          <IconComponent
            format="logo"
            width={30}
            className="object-contain absolute right-0"
            style={{ minWidth: cardLogoWidth}}
          />
      </div>
    )
  }
)
PaymentCardProFooter.displayName = "PaymentCardProFooter"

// PaymentCardPro - Convenience component with all features
export const PaymentCardPro = React.forwardRef<HTMLDivElement, PaymentCardProProps>(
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
      cardColor = "bg-[#242424]",
      customCardImage,
      cardImage,
      className,
    },
    ref
  ) => {
    return (
      <PaymentCardProGroup
        ref={ref}
        variant={variant}
        size={size}
        cardMaskType={cardMaskType}
        cardMaskCustomRange={cardMaskCustomRange}
        maskCVV={maskCVV}
        maskValidity={maskValidity}
        hideStatus={hideStatus}
        hideLogo={hideLogo}
        cardColor={cardColor}
        customCardImage={customCardImage}
        cardImage={cardImage}
        className={className}
      >
        <PaymentCardProHeader brandLogo={brandLogo} cardStatus={cardStatus} cardStatusText={cardStatusText} />

        {variant === "horizontal" ? (
          <>
            <PaymentCardProHolder accountHolderName={accountHolderName} />
            <PaymentCardProNumber cardNumber={cardNumber} />
            {cardBalance && (
              <PaymentCardProBalance
                cardBalance={cardBalance}
                currencyCode={currencyCode}
                balancePrefix={balancePrefix}
              />
            )}
            <div className="flex gap-5 my-1">
                <PaymentCardProValidity validity={validity} validityLabel={validityLabel} />
                <PaymentCardProCVV cvv={cvv} cvvLabel={cvvLabel} />
              </div>
            <PaymentCardProFooter programName={programName} cardNumber={cardNumber} />
          </>
        ) : (
          <>
            <PaymentCardProHolder accountHolderName={accountHolderName} className="text-sm font-normal mb-0.5" />
            <PaymentCardProNumber cardNumber={cardNumber} className="font-medium mb-0.5 whitespace-nowrap" />
            {cardBalance && (
              <PaymentCardProBalance
                cardBalance={cardBalance}
                currencyCode={currencyCode}
                balancePrefix={balancePrefix}
              />
            )}
            <div className="my-5 flex gap-5">
              <PaymentCardProValidity validity={validity} validityLabel={validityLabel} />
              <PaymentCardProCVV cvv={cvv} cvvLabel={cvvLabel} />
            </div>
            <PaymentCardProFooter programName={programName} cardNumber={cardNumber} />
          </>
        )}
      </PaymentCardProGroup>
    )
  }
)
PaymentCardPro.displayName = "PaymentCardPro"

/*
Usage Examples:

// Simple usage with convenience component
<PaymentCardPro
  brandLogo="https://example.com/logo.png"
  cardNumber="4111111111111111"
  accountHolderName="John Doe"
  validity="12/25"
  cvv="123"
  cardBalance="1,234.56"
  variant="horizontal"
  size="md"
/>

// Advanced usage with atomic components
<PaymentCardProGroup variant="horizontal" size="lg" cardColor="bg-gradient-to-br from-blue-500 to-purple-600">
  <PaymentCardProHeader brandLogo="logo.png" cardStatus="success" cardStatusText="Active" />
  <PaymentCardProHolder accountHolderName="Jane Smith" />
  <PaymentCardProNumber cardNumber="5500000000000004" />
  <PaymentCardProBalance cardBalance="5,000.00" currencyCode="EUR" />
  <div className="flex gap-6">
    <PaymentCardProValidity validity="10/26" />
    <PaymentCardProCVV cvv="456" />
  </div>
  <PaymentCardProFooter programName="Premium" cardNumber="5500000000000004" />
</PaymentCardProGroup>
*/


