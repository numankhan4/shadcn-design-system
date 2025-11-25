export function generatePaymentCardCode(props: any): string {
  const {
    variant = 'horizontal',
    size = 'md',
    cardMaskType = 'partial',
    cardStatus = 'success',
    maskCVV = false,
    maskValidity = false,
    hideStatus = false,
    hideLogo = false,
    cardColor = 'bg-neutral-800',
  } = props;

  const propsString = [
    `brandLogo="https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg"`,
    `cardNumber="5400225544662234"`,
    `accountHolderName="Stephen Diamond"`,
    `cardBalance="$2,345.09"`,
    `validity="06/25"`,
    `cvv="123"`,
    `programName="Consumer Cashback Signature"`,
    variant !== 'horizontal' ? `variant="${variant}"` : null,
    size !== 'md' ? `size="${size}"` : null,
    cardMaskType !== 'partial' ? `cardMaskType="${cardMaskType}"` : null,
    cardStatus !== 'success' ? `cardStatus="${cardStatus}"` : null,
    `cardStatusText="Active"`,
    hideStatus ? `hideStatus={${hideStatus}}` : null,
    hideLogo ? `hideLogo={${hideLogo}}` : null,
    maskCVV ? `maskCVV={${maskCVV}}` : null,
    maskValidity ? `maskValidity={${maskValidity}}` : null,
    cardColor !== 'bg-neutral-800' ? `cardColor="${cardColor}"` : null,
  ]
    .filter(Boolean)
    .join('\n  ');

  return `<PaymentCard
  ${propsString}
/>`;
}
