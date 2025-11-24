import type { Meta, StoryObj } from "@storybook/react"
import React from "react"
import { PaymentCard } from "../../../components/custom/payment-card"

const meta: Meta<typeof PaymentCard> = {
  title: "Components/Custom/PaymentCard",
  component: PaymentCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A customizable payment card component displaying card information with support for multiple orientations, sizes, and masking options. Automatically detects card type and applies appropriate formatting.",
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
      options: ["full", "partial", "last-four", "custom", "cvv", "none"],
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
  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Interactive playground to test all PaymentCard configurations
 */
export const Playground: Story = {
  args: {
    brandLogo: "https://webcomponents-qa.mycardplace.com/assets/images/i2c_logo_white.svg",
    cardNumber: "5400225544662234",
    accountHolderName: "Stephen Diamond",
    cardBalance: "$2,345.09",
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
    cardColor:"bg-neutral-800"
  },
}

/**
 * Horizontal card layout
 */
export const HorizontalCard: Story = {
  render: () => (
    <div className="p-8 bg-gray-50">
      <PaymentCard
        brandLogo="https://via.placeholder.com/80x40?text=Logo"
        cardNumber="5400225544662234"
        accountHolderName="Stephen Diamond"
        cardBalance="$2,345.09"
        validity="06/25"
        cvv="123"
        programName="Consumer Cashback Signature"
        cardMaskType="partial"
        variant="horizontal"
        size="md"
        cardStatus="success"
        cardStatusText="Active"
        cardColor="bg-neutral-800"
      />
    </div>
  ),
}

/**
 * Vertical card layout
 */
export const VerticalCard: Story = {
  render: () => (
    <div className="p-8 bg-gray-50">
      <PaymentCard
        brandLogo="https://via.placeholder.com/80x40?text=Logo"
        cardNumber="5400225544662234"
        accountHolderName="Stephen Diamond"
        cardBalance="$2,345.09"
        validity="06/25"
        cvv="123"
        programName="Consumer Cashback Signature"
        cardMaskType="partial"
        variant="vertical"
        size="md"
        cardStatus="success"
        cardStatusText="Active"
        cardColor="bg-neutral-800"
      />
    </div>
  ),
}

/**
 * Different card sizes
 */
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8 p-8 bg-gray-50">
      <div>
        <p className="text-sm font-semibold mb-2">Small</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          variant="horizontal"
          size="sm"
          cardStatus="success"
          cardStatusText="Active"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Medium</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          variant="horizontal"
          size="md"
          cardStatus="success"
          cardStatusText="Active"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Large</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          variant="horizontal"
          size="lg"
          cardStatus="success"
          cardStatusText="Active"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Extra Large</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          variant="horizontal"
          size="xl"
          cardStatus="success"
          cardStatusText="Active"
        />
      </div>
    </div>
  ),
}

/**
 * Different mask types
 */
export const MaskTypes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8 p-8 bg-gray-50">
      <div>
        <p className="text-sm font-semibold mb-2">No Masking</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardMaskType="none"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Partial Masking</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardMaskType="partial"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Last Four</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardMaskType="last-four"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Full Masking</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardMaskType="full"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Custom Range (6-11)</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardMaskType="custom"
          cardMaskCustomRange="6-11"
          size="sm"
        />
      </div>
    </div>
  ),
}

/**
 * Different card types (auto-detected)
 */
export const CardTypes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8 p-8 bg-gray-50">
      <div>
        <p className="text-sm font-semibold mb-2">Visa</p>
        <PaymentCard
          cardNumber="4111111111111111"
          accountHolderName="John Doe"
          validity="12/25"
          cvv="123"
          cardMaskType="partial"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Mastercard</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Jane Smith"
          validity="06/26"
          cvv="456"
          cardMaskType="partial"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">American Express</p>
        <PaymentCard
          cardNumber="378282246310005"
          accountHolderName="Bob Johnson"
          validity="09/24"
          cvv="789"
          cardMaskType="partial"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Discover</p>
        <PaymentCard
          cardNumber="6011111111111117"
          accountHolderName="Alice Brown"
          validity="03/27"
          cvv="321"
          cardMaskType="partial"
          size="sm"
        />
      </div>
    </div>
  ),
}

/**
 * Card status variants
 */
export const StatusVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8 p-8 bg-gray-50">
      <div>
        <p className="text-sm font-semibold mb-2">Active (Success)</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardStatus="success"
          cardStatusText="Active"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Expiring Soon (Warning)</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardStatus="warning"
          cardStatusText="Expiring Soon"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Blocked (Error)</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardStatus="error"
          cardStatusText="Blocked"
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Pending (Info)</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardStatus="info"
          cardStatusText="Pending"
          size="sm"
        />
      </div>
    </div>
  ),
}

/**
 * Masked sensitive data
 */
export const MaskedData: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8 p-8 bg-gray-50">
      <div>
        <p className="text-sm font-semibold mb-2">Masked CVV</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          maskCVV={true}
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">Masked Validity</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          maskValidity={true}
          size="sm"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-2">All Masked</p>
        <PaymentCard
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          validity="06/25"
          cvv="123"
          cardMaskType="full"
          maskCVV={true}
          maskValidity={true}
          size="sm"
        />
      </div>
    </div>
  ),
}

/**
 * With full details
 */
export const WithFullDetails: Story = {
  render: () => (
    <div className="p-8 bg-gray-50">
      <PaymentCard
        brandLogo="https://via.placeholder.com/100x50?text=Bank+Logo"
        cardNumber="5400225544662234"
        accountHolderName="Stephen Diamond"
        cardBalance="$2,345.09"
        validity="06/25"
        cvv="123"
        programName="Consumer Cashback Signature"
        cardMaskType="partial"
        variant="horizontal"
        size="xl"
        cardStatus="success"
        cardStatusText="Active"
        balancePrefix="Balance"
        currencyCode="USD"
        validityLabel="VALID THRU"
        cvvLabel="CVV"
      />
    </div>
  ),
}

/**
 * Comparison of both variants
 */
export const VariantComparison: Story = {
  render: () => (
    <div className="flex gap-8 p-8 bg-gray-50">
      <div>
        <p className="text-sm font-semibold mb-4">Horizontal</p>
        <PaymentCard
          brandLogo="https://via.placeholder.com/80x40?text=Logo"
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          cardBalance="$2,345.09"
          validity="06/25"
          cvv="123"
          programName="Consumer Cashback Signature"
          variant="horizontal"
          size="md"
          cardStatus="success"
          cardStatusText="Active"
        />
      </div>
      
      <div>
        <p className="text-sm font-semibold mb-4">Vertical</p>
        <PaymentCard
          brandLogo="https://via.placeholder.com/80x40?text=Logo"
          cardNumber="5400225544662234"
          accountHolderName="Stephen Diamond"
          cardBalance="$2,345.09"
          validity="06/25"
          cvv="123"
          programName="Consumer Cashback Signature"
          variant="vertical"
          size="md"
          cardStatus="success"
          cardStatusText="Active"
        />
      </div>
    </div>
  ),
}
