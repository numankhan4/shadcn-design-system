import type { Meta, StoryObj } from "@storybook/react"
import React from "react"
import {
  PaymentCardPro,
  PaymentCardProGroup,
  PaymentCardProHeader,
  PaymentCardProHolder,
  PaymentCardProNumber,
  PaymentCardProBalance,
  PaymentCardProValidity,
  PaymentCardProCVV,
  PaymentCardProFooter,
} from "../../../../components/variants/payment-card/payment-card-pro"

const meta: Meta<typeof PaymentCardPro> = {
  title: 'Variants/PaymentCardPro',
  component: PaymentCardPro,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Enhanced payment card component with atomic building blocks and convenience component. Supports multiple orientations, sizes, and masking options. Automatically detects card types (Visa, Mastercard, Amex) and applies appropriate formatting. Part of the component-variants pattern with self-contained utilities.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "Card orientation",
      table: { defaultValue: { summary: "horizontal" } },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl"],
      description: "Card size",
      table: { defaultValue: { summary: "md" } },
    },
    cardMaskType: {
      control: "select",
      options: ["full", "partial", "last-four", "none"],
      description: "Card number masking type",
      table: { defaultValue: { summary: "partial" } },
    },
    cardStatus: {
      control: "select",
      options: ["success", "warning", "error", "info", "default"],
      description: "Card status badge color",
      table: { defaultValue: { summary: "default" } },
    },
    maskCVV: {
      control: "boolean",
      description: "Mask CVV number",
      table: { defaultValue: { summary: "false" } },
    },
    maskValidity: {
      control: "boolean",
      description: "Mask validity date",
      table: { defaultValue: { summary: "false" } },
    },
    hideStatus: {
      control: "boolean",
      description: "Hide status badge",
      table: { defaultValue: { summary: "false" } },
    },
    hideLogo: {
      control: "boolean",
      description: "Hide brand logo",
      table: { defaultValue: { summary: "false" } },
    },
    cardColor: {
      control: "text",
      description: "Card background color (Tailwind classes)",
      table: { defaultValue: { summary: "bg-gradient-to-br from-indigo-500 to-purple-600" } },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Interactive playground to test all PaymentCardPro configurations
 */
export const Default: Story = {
  args: {
    brandLogo: "https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg",
    cardNumber: "5400225544662234",
    accountHolderName: "Stephen Diamond",
    cardBalance: "2,345.09",
    validity: "06/25",
    cvv: "123",
    programName: "Consumer Cashback Signature",
    cardMaskType: "partial",
    variant: "horizontal",
    size: "md",
    cardStatus: "success",
    cardStatusText: "Active",
    hideStatus: false,
    hideLogo: false,
    maskCVV: false,
    maskValidity: false,
    cardColor: "bg-[#242424]",
    currencyCode: "USD",
    balancePrefix: "Balance",
  },
}

/**
 * Card orientation variations
 */
export const CardOrientationVariants: Story = {
  render: () => (
    <div className="">
      <p>Horizontal</p>
      <PaymentCardPro
        brandLogo="https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg"
        cardNumber="5400225544662234"
        accountHolderName="Stephen Diamond"
        cardBalance="2,345.09"
        validity="06/25"
        cvv="123"
        programName="Consumer Cashback Signature"
        variant="horizontal"
        size="md"
        cardStatus="success"
        cardStatusText="Active"
        cardColor="bg-[#242424]"
      />
      <div className="">
        <p>Vertical</p>
        <PaymentCardPro
          brandLogo="https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg"
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          cardBalance="2,345.09"
          validity="06/25"
          cvv="123"
          programName="Consumer Cashback Signature"
          variant="vertical"
          size="md"
          cardStatus="success"
          cardStatusText="Active"
          cardColor="bg-[#242424]"
        />
      </div>
    </div>
  ),
}

/**
 * All available card sizes
 */
export const Sizes: Story = {
  render: () => (
    <div className="space-y-8 ">
      <div>
        <p className="text-sm font-semibold mb-4">Horizontal Sizes</p>
        <div className="flex flex-wrap gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-2">Small (280px)</p>
            <PaymentCardPro
              brandLogo="https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg"
              cardNumber="4111111111111111"
              accountHolderName="John Doe"
              validity="12/25"
              cvv="123"
              variant="horizontal"
              size="sm"
              cardColor="bg-[#242424]"
               programName="Consumer Cashback Signature"
            />
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Medium (324px)</p>
            <PaymentCardPro
              brandLogo="https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg"
              cardNumber="4111111111111111"
              accountHolderName="John Doe"
              validity="12/25"
              cvv="123"
              variant="horizontal"
              size="md"
              cardColor="bg-[#242424]"
               programName="Consumer Cashback Signature"
            />
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Large (360px)</p>
            <PaymentCardPro
              brandLogo="https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg"
              cardNumber="4111111111111111"
              accountHolderName="John Doe"
              validity="12/25"
              cvv="123"
              variant="horizontal"
              size="lg"
              cardColor="bg-[#242424]"
               programName="Consumer Cashback Signature"
            />
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Extra Large (400px)</p>
            <PaymentCardPro
              brandLogo="https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg"
              cardNumber="4111111111111111"
              accountHolderName="John Doe"
              validity="12/25"
              cvv="123"
              variant="horizontal"
              size="xl"
              cardColor="bg-[#242424]"
               programName="Consumer Cashback Signature"
            />
          </div>
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold mb-4">Vertical Sizes</p>
        <div className="flex flex-wrap gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-2">Small (200px)</p>
            <PaymentCardPro
              cardNumber="4111111111111111"
              accountHolderName="John Doe"
              validity="12/25"
              cvv="123"
              variant="vertical"
              size="sm"
              cardColor="bg-[#242424]"
               programName="Consumer Cashback Signature"
            />
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Medium (220px)</p>
            <PaymentCardPro
              cardNumber="4111111111111111"
              accountHolderName="John Doe"
              validity="12/25"
              cvv="123"
              variant="vertical"
              size="md"
              cardColor="bg-[#242424]"
               programName="Consumer Cashback Signature"
            />
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Large (240px)</p>
            <PaymentCardPro
              cardNumber="4111111111111111"
              accountHolderName="John Doe"
              validity="12/25"
              cvv="123"
              variant="vertical"
              size="lg"
              cardColor="bg-[#242424]"
               programName="Consumer Cashback Signature"
            />
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Extra Large (260px)</p>
            <PaymentCardPro
              cardNumber="4111111111111111"
              accountHolderName="John Doe"
              validity="12/25"
              cvv="123"
              variant="vertical"
              size="xl"
              cardColor="bg-[#242424]"
               programName="Consumer Cashback Signature"
            />
          </div>
        </div>
      </div>
    </div>
  ),
}

/**
 * Minimal card without optional elements
 */
export const MinimalCard: Story = {
  render: () => (
    <div className="">
      <PaymentCardPro
        cardNumber="4111111111111111"
        accountHolderName="John Doe"
        validity="12/25"
        cvv="123"
        hideStatus={true}
        hideLogo={true}
        variant="horizontal"
        size="md"
        cardColor="bg-[#242424]"
      />
    </div>
  ),
}

/**
 * Status badge variations
 */
export const StatusBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4 ">
      <PaymentCardPro
        cardNumber="4111111111111111"
        accountHolderName="John Doe"
        validity="12/25"
        cvv="123"
        cardStatus="success"
        cardStatusText="Active"
        size="md"
        cardColor="bg-[#242424]"
        programName="Consumer Cashback Signature"
      />
      <PaymentCardPro
        cardNumber="4111111111111111"
        accountHolderName="John Doe"
        validity="12/25"
        cvv="123"
        cardStatus="warning"
        cardStatusText="Expiring Soon"
        size="md"
        cardColor="bg-[#242424]"
        programName="Consumer Cashback Signature"
      />
      <PaymentCardPro
        cardNumber="4111111111111111"
        accountHolderName="John Doe"
        validity="12/25"
        cvv="123"
        cardStatus="error"
        cardStatusText="Blocked"
        size="md"
        cardColor="bg-[#242424]"
        programName="Consumer Cashback Signature"
      />
      <PaymentCardPro
        cardNumber="4111111111111111"
        accountHolderName="John Doe"
        validity="12/25"
        cvv="123"
        cardStatus="info"
        cardStatusText="Pending"
        size="md"
        cardColor="bg-[#242424]"
        programName="Consumer Cashback Signature"
      />
    </div>
  ),
}


/**
 * Custom layout using atomic components
 */
export const AtomicComponents: Story = {
  render: () => (
    <div className="">
      <PaymentCardProGroup
        variant="horizontal"
        size="md"
        cardColor="bg-[#242424]"
      >
          <PaymentCardProHeader
            brandLogo="https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg"
            cardStatus="success"
            cardStatusText="Premium"
          />
          <PaymentCardProNumber cardNumber="5500000000000004" />
          <PaymentCardProHolder accountHolderName="Jane Smith" />
          <PaymentCardProBalance cardBalance="10,500.00" currencyCode="EUR" balancePrefix="Available" />
          <PaymentCardProCVV cvv="789" cvvLabel="CVV" />
          <PaymentCardProValidity validity="10/26" validityLabel="EXPIRES" />
        <PaymentCardProFooter programName="Business Elite" cardNumber="5500000000000004" />
      </PaymentCardProGroup>
    </div>
  ),
}
