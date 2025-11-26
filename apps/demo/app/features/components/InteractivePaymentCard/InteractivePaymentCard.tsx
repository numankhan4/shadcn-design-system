'use client';

import React from 'react';
import { PaymentCard } from '@c4/reactui';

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
  cardColor = 'bg-neutral-800',
}: InteractivePaymentCardProps) {
  return (
    <div className="flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-900 rounded-lg min-h-[400px]">
      <PaymentCard
        brandLogo="https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg"
        cardNumber="5400225544662234"
        accountHolderName="Stephen Diamond"
        cardBalance="$2,345.09"
        validity="06/25"
        cvv="123"
        programName="Consumer Cashback Signature"
        cardMaskType={cardMaskType}
        variant={variant}
        size={size}
        cardStatus={cardStatus}
        cardStatusText="Active"
        hideStatus={hideStatus}
        hideLogo={hideLogo}
        maskCVV={maskCVV}
        maskValidity={maskValidity}
        cardColor={cardColor}
      />
    </div>
  );
}
