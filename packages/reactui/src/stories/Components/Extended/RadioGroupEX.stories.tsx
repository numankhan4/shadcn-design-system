/**
 * @file RadioGroupEX.stories.tsx
 * @description Storybook stories for the extended RadioGroupEX component
 * @generated 2025-11-03
 */

import type {Meta, StoryObj} from "@storybook/react";
import * as React from "react";
import {Label} from '../../../components/ui/label';
import {RadioGroupEX} from "../../../components/extended/RadioGroupEX";
import {RadioGroupItem} from "../../../components/ui/radio-group";

// ============================================================================
// Meta
// ============================================================================

const meta: Meta<typeof RadioGroupEX> = {
    title: "Components/Extended/RadioGroup/Base",
    component: RadioGroupEX,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component:
                    "An enhanced `<RadioGroupEX />` component extending the base RadioGroup with size and orientation variants, label support, and error message display.",
            },
        },
    },
    args: {
        orientation: "vertical",
    },
    argTypes: {
        size: {
            control: "radio",
            options: ["sm", "default", "lg"],
            description: "Controls the size of radio items and labels.",
        },
        orientation: {
            control: "radio",
            options: ["vertical", "horizontal"],
            description: "Defines whether radios are stacked vertically or horizontally.",
        },
        error: {
            control: "text",
            description: "Optional error message displayed below the radio group.",
        },
    },
};

export default meta;
type Story = StoryObj<typeof RadioGroupEX>;

// ============================================================================
// Helper Options
// ============================================================================

const OPTIONS = [
    {value: "option1", label: "Option 1"},
    {value: "option2", label: "Option 2"},
    {value: "option3", label: "Option 3"},
];

// ============================================================================
// Stories
// ============================================================================

/**
 * Default radio group.
 */
export const Default: Story = {
    render: (args) => (
        <div className="space-y-2">
            <RadioGroupEX {...args} defaultValue="option1">
                {OPTIONS.map((opt) => (
                    <div key={opt.value} className="flex items-center space-x-2">
                        <RadioGroupItem value={opt.value} id={opt.value} data-slot="radio-group-item" />
                        <Label htmlFor={opt.value} data-slot="label">
                            {opt.label}
                        </Label>
                    </div>
                ))}
            </RadioGroupEX>
        </div>
    ),
};

/**
 * Radio group with an error message.
 */
export const WithError: Story = {
    args: {
        error: "Please select one of the options.",
    },
    render: Default.render,
};

/**
 * Horizontal orientation variant.
 */
export const Horizontal: Story = {
    args: {
        orientation: "horizontal",
    },
    render: Default.render,
};

/**
 * Large-sized radio group.
 */
export const Large: Story = {
    args: {
        size: "lg",
    },
    render: Default.render,
};

/**
 * Small-sized radio group.
 */
export const Small: Story = {
    args: {
        size: "sm",
    },
    render: Default.render,
};

/**
 * Controlled example with internal state.
 */
export const Controlled: Story = {
    render: (args) => {
        const [value, setValue] = React.useState<string>("option2");

        return (
            <div className="space-y-2 w-64">
                <RadioGroupEX value={value} onValueChange={setValue} {...args}>
                    {OPTIONS.map((opt) => (
                        <div key={opt.value} className="flex items-center space-x-2">
                            <RadioGroupItem value={opt.value} id={opt.value} data-slot="radio-group-item" />
                            <Label htmlFor={opt.value} data-slot="label">
                                {opt.label}
                            </Label>
                        </div>
                    ))}
                </RadioGroupEX>
                <p className="text-xs text-muted-foreground">Selected: {value}</p>
            </div>
        );
    },
};
