/**
 * @file field.stories.tsx
 * @description Storybook stories for Field and FieldGroup components.
 * @generated 2025-10-24
 */

import type {Meta, StoryObj} from "@storybook/react";

import React from "react";
import {
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet
} from "../../../components/ui/field";
import {Button} from "../../../components/ui/Button";
import {Checkbox} from "../../../components/ui/checkbox";
import {Input} from "../../../components/ui/Input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "../../../components/ui/select";
import {Textarea} from "../../../components/ui/textarea";
import {FieldEX} from "../../../components/extended/FieldEX";

// ============================================================================
// Meta
// ============================================================================

const meta: Meta<typeof FieldGroup> = {
    title: "Components/Extended/Field",
    component: FieldGroup,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component:
                    "A composable form field system using `<FieldEX>`, `<FieldGroup>`, `<FieldSet>`, and `<FieldLabel>` primitives.",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof FieldGroup>;

// ============================================================================
// Stories
// ============================================================================

export const Basic: Story = {
    render: () => (
        <div className="w-96">
            <form className="space-y-6">
                <FieldGroup>
                    <FieldEX size={'lg'}>
                        <FieldLabel htmlFor="name">Full Name</FieldLabel>
                        <Input id="name" placeholder="John Doe" required/>
                    </FieldEX>
                    <FieldEX size={'lg'}>
                        <FieldLabel htmlFor="email">Email Address</FieldLabel>
                        <Input id="email" type="email" placeholder="john@example.com" required/>
                        <FieldDescription>We’ll never share your email.</FieldDescription>
                    </FieldEX>
                    <FieldEX size={'lg'} orientation="horizontal">
                        <Checkbox id="terms"/>
                        <FieldLabel htmlFor="terms" className="font-normal">
                            I agree to the terms and conditions
                        </FieldLabel>
                    </FieldEX>
                    <FieldEX size={'lg'} orientation="horizontal">
                        <Button type="submit">Submit</Button>
                        <Button variant="outline" type="button">
                            Cancel
                        </Button>
                    </FieldEX>
                </FieldGroup>
            </form>
        </div>
    ),
};

export const PaymentForm: Story = {
    render: () => (
        <div className="w-96">
            <form>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend>Payment Method</FieldLegend>
                        <FieldDescription>
                            All transactions are secure and encrypted
                        </FieldDescription>
                        <FieldGroup>
                            <FieldEX>
                                <FieldLabel htmlFor="checkout-7j9-card-name-43j">
                                    Name on Card
                                </FieldLabel>
                                <Input
                                    id="checkout-7j9-card-name-43j"
                                    placeholder="Evil Rabbit"
                                    required
                                />
                            </FieldEX>
                            <FieldEX>
                                <FieldLabel htmlFor="checkout-7j9-card-number-uw1">
                                    Card Number
                                </FieldLabel>
                                <Input
                                    id="checkout-7j9-card-number-uw1"
                                    placeholder="1234 5678 9012 3456"
                                    required
                                />
                                <FieldDescription>
                                    Enter your 16-digit card number
                                </FieldDescription>
                            </FieldEX>
                            <div className="grid grid-cols-3 gap-4">
                                <FieldEX>
                                    <FieldLabel htmlFor="checkout-exp-month-ts6">
                                        Month
                                    </FieldLabel>
                                    <Select defaultValue="">
                                        <SelectTrigger id="checkout-exp-month-ts6">
                                            <SelectValue placeholder="MM"/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="01">01</SelectItem>
                                            <SelectItem value="02">02</SelectItem>
                                            <SelectItem value="03">03</SelectItem>
                                            <SelectItem value="04">04</SelectItem>
                                            <SelectItem value="05">05</SelectItem>
                                            <SelectItem value="06">06</SelectItem>
                                            <SelectItem value="07">07</SelectItem>
                                            <SelectItem value="08">08</SelectItem>
                                            <SelectItem value="09">09</SelectItem>
                                            <SelectItem value="10">10</SelectItem>
                                            <SelectItem value="11">11</SelectItem>
                                            <SelectItem value="12">12</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FieldEX>
                                <FieldEX>
                                    <FieldLabel htmlFor="checkout-7j9-exp-year-f59">
                                        Year
                                    </FieldLabel>
                                    <Select defaultValue="">
                                        <SelectTrigger id="checkout-7j9-exp-year-f59">
                                            <SelectValue placeholder="YYYY"/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="2024">2024</SelectItem>
                                            <SelectItem value="2025">2025</SelectItem>
                                            <SelectItem value="2026">2026</SelectItem>
                                            <SelectItem value="2027">2027</SelectItem>
                                            <SelectItem value="2028">2028</SelectItem>
                                            <SelectItem value="2029">2029</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FieldEX>
                                <FieldEX>
                                    <FieldLabel htmlFor="checkout-7j9-cvv">CVV</FieldLabel>
                                    <Input id="checkout-7j9-cvv" placeholder="123" required/>
                                </FieldEX>
                            </div>
                        </FieldGroup>
                    </FieldSet>
                    <FieldSeparator/>
                    <FieldSet>
                        <FieldLegend>Billing Address</FieldLegend>
                        <FieldDescription>
                            The billing address associated with your payment method
                        </FieldDescription>
                        <FieldGroup>
                            <FieldEX orientation="horizontal">
                                <Checkbox
                                    id="checkout-7j9-same-as-shipping-wgm"
                                    defaultChecked
                                />
                                <FieldLabel
                                    htmlFor="checkout-7j9-same-as-shipping-wgm"
                                    className="font-normal"
                                >
                                    Same as shipping address
                                </FieldLabel>
                            </FieldEX>
                        </FieldGroup>
                    </FieldSet>
                    <FieldSet>
                        <FieldGroup>
                            <FieldEX>
                                <FieldLabel htmlFor="checkout-7j9-optional-comments">
                                    Comments
                                </FieldLabel>
                                <Textarea
                                    id="checkout-7j9-optional-comments"
                                    placeholder="Add any additional comments"
                                    className="resize-none"
                                />
                            </FieldEX>
                        </FieldGroup>
                    </FieldSet>
                    <FieldEX orientation="horizontal">
                        <Button type="submit">Submit</Button>
                        <Button variant="outline" type="button">
                            Cancel
                        </Button>
                    </FieldEX>
                </FieldGroup>
            </form>
        </div>
    ),
};
