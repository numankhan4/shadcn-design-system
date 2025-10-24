/**
 * @file InputPassword.stories.tsx
 * @description Storybook stories for the InputPassword component
 * @generated 2025-10-24
 */

import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import {InputPassword} from "../../../components/extended/input-password";

const meta: Meta<typeof InputPassword> = {
    title: "Components/Extended/InputPassword",
    component: InputPassword,
    tags: ["autodocs"],
    args: {
        label: "Password",
        placeholder: "Enter your password",
    },
    argTypes: {
        label: { control: "text" },
        error: { control: "text" },
        showStrength: { control: "boolean" },
    },
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component:
                    "An extended password input field with strength indicator, visibility toggle, and error handling.",
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof InputPassword>;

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
                <InputPassword ref={ref} {...args} />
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
