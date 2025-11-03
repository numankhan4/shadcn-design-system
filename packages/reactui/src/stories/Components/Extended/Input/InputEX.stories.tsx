/**
 * @file Input.stories.tsx
 * @description Storybook stories for the Input component
 * @generated 2025-11-03
 */

import type {Meta, StoryObj} from "@storybook/react";
import * as React from "react";
import {InputEX} from "../../../../components/extended/input/InputEX";
import {FieldEX} from "../../../../components/extended/FieldEX";
import {FieldDescription, FieldGroup, FieldLabel, FieldSet} from "../../../../components/ui/field";

// ============================================================================
// Meta
// ============================================================================

const meta: Meta<typeof InputEX> = {
    title: "Components/Extended/Input/Base",
    component: InputEX,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component:
                    "An enhanced `<InputEX />` component that supports variant sizes, optional filled and pill styles, and error message display.",
            },
        },
    },
    args: {
        placeholder: "Enter text here",
    },
    argTypes: {
        placeholder: {
            control: "text",
            description: "Placeholder text displayed inside the input field.",
        },
        error: {
            control: "text",
            description: "Optional error message displayed below the field.",
        },
        size: {
            control: "radio",
            options: ["sm", "md", "lg"],
            description: "Controls the input height and font size.",
        },
        filled: {
            control: "boolean",
            description: "Applies a subtle background fill for the input field.",
        },
        pill: {
            control: "boolean",
            description: "Rounds the input fully into a pill shape.",
        },
        disabled: {
            control: "boolean",
            description: "Disables the input field when true.",
        },
    },
};

export default meta;
type Story = StoryObj<typeof InputEX>;

// ============================================================================
// Stories
// ============================================================================

/**
 * Default input field.
 */
export const Default: Story = {};

/**
 * Input field with a label above it.
 */
export const WithLabel: Story = {
    render: (args) => (
        <div className="space-y-2 w-64">
            <form>
                <FieldSet>
                    <FieldGroup>
                        <FieldEX>
                            <FieldLabel htmlFor="username">Username</FieldLabel>
                            <InputEX id="username" type="text" placeholder="Max Leiter" />
                            <FieldDescription>
                                Choose a unique username for your account.
                            </FieldDescription>
                        </FieldEX>
                        <FieldEX>
                            <FieldLabel htmlFor="password">Password</FieldLabel>
                            <FieldDescription>
                                Must be at least 8 characters long.
                            </FieldDescription>
                            <InputEX id="password" type="password" placeholder="••••••••" />
                        </FieldEX>
                    </FieldGroup>
                </FieldSet>
            </form>
        </div>
    ),
};

/**
 * Input field showing an error message.
 */
export const WithError: Story = {
    args: {
        error: "This field is required.",
    },
};

/**
 * Filled variant input field.
 */
export const Filled: Story = {
    args: {
        filled: true,
    },
};

/**
 * Pill-shaped input field.
 */
export const Pill: Story = {
    args: {
        pill: true,
        placeholder: "Rounded pill input",
    },
};

/**
 * Large-sized input field.
 */
export const Large: Story = {
    args: {
        size: "lg",
        placeholder: "Large input",
    },
};

/**
 * Small-sized input field.
 */
export const Small: Story = {
    args: {
        size: "sm",
        placeholder: "Small input",
    },
};

/**
 * Disabled input field.
 */
export const Disabled: Story = {
    args: {
        disabled: true,
        placeholder: "Disabled input",
    },
};

/**
 * Input with ref example (testing forwardRef behavior).
 */
export const WithRef: Story = {
    render: (args) => {
        const ref = React.useRef<HTMLInputElement>(null);
        return (
            <div className="space-y-4">
                <InputEX ref={ref} {...args} />
                <button
                    type="button"
                    onClick={() => ref.current?.focus()}
                    className="text-sm text-blue-600 underline"
                >
                    Focus Input Field
                </button>
            </div>
        );
    },
};
