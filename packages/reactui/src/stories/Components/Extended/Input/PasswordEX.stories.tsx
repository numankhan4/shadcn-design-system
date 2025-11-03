/**
 * @file Password.stories.tsx
 * @description Storybook stories for the Password component
 * @generated 2025-10-24
 */

import type {Meta, StoryObj} from "@storybook/react";
import * as React from "react";
import {PasswordEX} from "../../../../components/extended/input/PasswordEX";

const meta: Meta<typeof PasswordEX> = {
    title: "Components/Extended/Input/Password",
    component: PasswordEX,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component:
                    "An enhanced `<InputPassword />` component featuring a password strength indicator, visibility toggle, and error message display.",
            },
        },
    },
    args: {
        label: "Password",
        placeholder: "Enter your password",
    },
    argTypes: {
        label: {
            control: "text",
            description: "Label displayed above the password field.",
        },
        error: {
            control: "text",
            description: "Optional error message displayed below the field.",
        },
        showStrength: {
            control: "boolean",
            description: "Displays a strength meter when enabled.",
        },
    },
};

export default meta;
type Story = StoryObj<typeof PasswordEX>;

// ============================================================================
// Stories
// ============================================================================

/**
 * Basic password field with strength indicator.
 */
export const Default: Story = {};

/**
 * Password field showing error message.
 */
export const WithError: Story = {
    args: {
        error: "Password must be at least 12 characters long",
    },
};

/**
 * Password field without strength meter.
 */
export const WithoutStrength: Story = {
    args: {
        showStrength: false,
    },
};

/**
 * Password field with ref example (useful for testing forwardRef behavior).
 */
export const WithRef: Story = {
    render: (args) => {
        const ref = React.useRef<HTMLInputElement>(null);
        return (
            <div className="space-y-4">
                <PasswordEX size={'lg'} ref={ref} {...args} />
                <button
                    type="button"
                    onClick={() => ref.current?.focus()}
                    className="text-sm text-blue-600 underline"
                >
                    Focus Password Field
                </button>
            </div>
        );
    },
};
