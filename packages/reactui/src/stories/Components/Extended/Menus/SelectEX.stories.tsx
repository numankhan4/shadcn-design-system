/**
 * @file SelectEX.stories.tsx
 * @description Storybook stories for the extended SelectEX component
 * @generated 2025-11-03
 */

import type {Meta, StoryObj} from "@storybook/react";
import * as React from "react";
import {
    SelectEX,
} from "../../../../components/extended/SelectEX";
import {
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "../../../../components/ui/select";
import {Label} from "../../../../components/ui/label";

// ============================================================================
// Meta
// ============================================================================

const meta: Meta<typeof SelectEX> = {
    title: "Components/Extended/Menus/Select/Base",
    component: SelectEX,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component:
                    "An enhanced `<SelectEX />` component extending the base Select with size variants, label support, and error message display.",
            },
        },
    },
    args: {
       
    },
    argTypes: {
        error: {
            control: "text",
            description: "Optional error message displayed below the field.",
        },
        size: {
            control: "radio",
            options: ["sm", "default", "lg"],
            description: "Adjusts the select trigger size.",
        },
        disabled: {
            control: "boolean",
            description: "Disables the select when true.",
        },
    },
};

export default meta;
type Story = StoryObj<typeof SelectEX>;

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
 * Default select example.
 */
export const Default: Story = {
    render: (args) => (
        <div className="space-y-2 w-64">
            <Label className="text-sm font-medium text-foreground">Label</Label>
            <SelectEX {...args}>
                <SelectTrigger  className="w-full">
                    <SelectValue placeholder={'Placeholder'}/>
                </SelectTrigger>
                <SelectContent>
                    {OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </SelectEX>
        </div>
    ),
};

/**
 * Select with an error message.
 */
export const WithError: Story = {
    args: {
        error: "Please select an option.",
    },
    render: (args) => (
        <div className="space-y-2 w-64">
            <Label className="text-sm font-medium text-foreground">Label</Label>
            <SelectEX {...args}>
                <SelectTrigger  className="w-full">
                    <SelectValue placeholder={'Placeholder'}/>
                </SelectTrigger>
                <SelectContent>
                    {OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </SelectEX>
        </div>
    ),
};

/**
 * Large select variant.
 */
export const Large: Story = {
    args: {
        size: "lg",
    },
    render: Default.render,
};

/**
 * Small select variant.
 */
export const Small: Story = {
    args: {
        size: "sm",
    },
    render: Default.render,
};

/**
 * Disabled select example.
 */
export const Disabled: Story = {
    args: {
        disabled: true,
    },
    render: Default.render,
};

/**
 * Controlled example with state (for interactive testing).
 */
export const Controlled: Story = {
    render: (args) => {
        const [value, setValue] = React.useState<string | undefined>(undefined);

        return (
            <div className="space-y-2 w-xs">
                <Label className="text-sm font-medium text-foreground">Label</Label>
                <SelectEX value={value} onValueChange={setValue} {...args}>
                    <SelectTrigger  className="w-full">
                        <SelectValue placeholder={'Placeholder'}/>
                    </SelectTrigger>
                    <SelectContent>
                        {OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </SelectEX>

                <p className="text-xs text-muted-foreground">
                    Selected: {value ?? "None"}
                </p>
            </div>
        );
    },
};
