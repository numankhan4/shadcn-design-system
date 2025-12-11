'use client';

import React from 'react';
import { 
  PaymentCardProGroup,
  PaymentCardProHeader,
  PaymentCardProNumber,
  PaymentCardProHolder,
  PaymentCardProValidity,
  PaymentCardProCVV
} from '@/app/c4-variants/payment-card-pro';

interface InteractivePaymentCardProps {
  variant?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  cardMaskType?: 'full' | 'partial' | 'last-four' | 'custom' | 'cvv' | 'none';
  cardStatus?: 'success' | 'warning' | 'error' | 'info' | 'default';
  maskCVV?: boolean;
  maskValidity?: boolean;
  hideStatus?: boolean;
  hideLogo?: boolean;
  cardColor?: string;
}

export function InteractivePaymentCard({
  variant = 'horizontal',
  size = 'md',
  cardMaskType = 'partial',
  cardStatus = 'success',
  maskCVV = false,
  maskValidity = false,
  hideStatus = false,
  hideLogo = false,
  cardColor = 'bg-gradient-to-br from-blue-600 to-purple-600'
}: Readonly<InteractivePaymentCardProps>) {
  return (
    <div className="flex justify-center items-center p-8">
      <PaymentCardProGroup
        variant={variant}
        size={size}
        cardMaskType={cardMaskType}
        maskCVV={maskCVV}
        maskValidity={maskValidity}
        hideStatus={hideStatus}
        hideLogo={hideLogo}
        cardColor={cardColor}
      >
        <PaymentCardProHeader 
          brandLogo="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
          cardStatus={cardStatus}
          cardStatusText={cardStatus.charAt(0).toUpperCase() + cardStatus.slice(1)}
        />
        <div className="space-y-3">
          <PaymentCardProNumber cardNumber="4532015112830366" />
          <div className="flex justify-between items-end">
            <div>
              <div className="text-xs opacity-70 mb-1">Card Holder</div>
              <PaymentCardProHolder accountHolderName="John Doe" />
            </div>
            <div>
              <div className="text-xs opacity-70 mb-1">Expires</div>
              <PaymentCardProValidity validity="12/25" />
            </div>
            {!maskCVV && (
              <div>
                <div className="text-xs opacity-70 mb-1">CVV</div>
                <PaymentCardProCVV cvv="123" />
              </div>
            )}
          </div>
        </div>
      </PaymentCardProGroup>
    </div>
  );
}
