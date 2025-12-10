export function generatePaymentCardCode(props: Record<string, any>): string {
  const {
    variant = 'horizontal',
    size = 'md',
    cardMaskType = 'partial',
    cardStatus = 'success',
    maskCVV = false,
    maskValidity = false,
    hideStatus = false,
    hideLogo = false,
    cardColor = 'bg-gradient-to-br from-blue-600 to-purple-600'
  } = props;

  const imports = `import { 
  PaymentCardProGroup,
  PaymentCardProHeader,
  PaymentCardProNumber,
  PaymentCardProHolder,
  PaymentCardProValidity,
  PaymentCardProCVV
} from '@/components/payment-card-pro';`;

  const propsArray: string[] = [];
  
  if (variant !== 'horizontal') propsArray.push(`variant="${variant}"`);
  if (size !== 'md') propsArray.push(`size="${size}"`);
  if (cardMaskType !== 'partial') propsArray.push(`cardMaskType="${cardMaskType}"`);
  if (maskCVV) propsArray.push('maskCVV={true}');
  if (maskValidity) propsArray.push('maskValidity={true}');
  if (hideStatus) propsArray.push('hideStatus={true}');
  if (hideLogo) propsArray.push('hideLogo={true}');
  if (cardColor !== 'bg-gradient-to-br from-blue-600 to-purple-600') {
    propsArray.push(`cardColor="${cardColor}"`);
  }

  const groupProps = propsArray.length > 0 
    ? `\n  ${propsArray.join('\n  ')}\n`
    : '';

  const headerBlock = `    <PaymentCardProHeader 
      brandLogo="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
      cardStatus="${cardStatus}"
      cardStatusText="${cardStatus.charAt(0).toUpperCase() + cardStatus.slice(1)}"
    />`;

  const cvvBlock = maskCVV ? '' : `      {!maskCVV && (
        <div>
          <div className="text-xs opacity-70 mb-1">CVV</div>
          <PaymentCardProCVV cvv="123" />
        </div>
      )}
`;

  return `${imports}

export function PaymentCardExample() {
  return (
    <PaymentCardProGroup${groupProps}>
${headerBlock}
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
${cvvBlock}        </div>
      </div>
    </PaymentCardProGroup>
  );
}`;
}
