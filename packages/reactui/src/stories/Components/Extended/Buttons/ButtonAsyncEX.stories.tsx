/**
 * @file AsyncButton Storybook Stories
 * @description Comprehensive stories for AsyncButton component
 * @storybook 8.6.14
 *
 * Installation:
 * npm install --save-dev @storybook/react @storybook/react-vite storybook
 *
 * Usage:
 * npx storybook init
 * npm run storybook
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
import type {Meta, StoryObj} from "@storybook/react";
import * as React from "react";
import {ButtonAsyncEX} from "../../../../components/extended/ButtonAsyncEX";
import {Input} from "../../../../components/ui/Input";

// ============================================================================
// Meta Configuration
// ============================================================================

const meta = {
    title: "Components/Extended/Buttons/ButtonAsync",
    component: ButtonAsyncEX,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component:
                    "An async button component with automatic loading state management, success/error feedback, and full accessibility support. Built with React best practices using useEffect for timer management.",
            },
        },
    },
    tags: ["autodocs"],
    argTypes: {
        variant: {
            control: "select",
            options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
            description: "Button style variant",
        },
        size: {
            control: "select",
            options: ["default", "sm", "lg", "icon", "icon-sm", "icon-lg"],
            description: "Button size",
        },
        loadingText: {
            control: "text",
            description: "Text to show during loading state",
        },
        successText: {
            control: "text",
            description: "Text to show on success",
        },
        successDuration: {
            control: "number",
            description: "Duration (ms) to show success state",
        },
        errorResetDuration: {
            control: "number",
            description: "Duration (ms) before resetting error state",
        },
        debounceMs: {
            control: "number",
            description: "Debounce delay in milliseconds",
        },
        disableOnLoading: {
            control: "boolean",
            description: "Disable button during loading",
        },
        isLoading: {
            control: "boolean",
            description: "External loading state control",
        },
    },
} satisfies Meta<typeof ButtonAsyncEX>;

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// Helper Functions for Stories
// ============================================================================

const simulateApiCall = (duration = 2000): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, duration));
};

const simulateApiSuccess = async () => {
    await simulateApiCall(2000);
    return {success: true, data: {id: 123, message: "Success!"}};
};

const simulateApiError = async () => {
    await simulateApiCall(1500);
    return {
        success: false,
        error: new Error("Operation failed"),
    };
};

const simulateRandomResult = async () => {
    await simulateApiCall(1500);
    const isSuccess = Math.random() > 0.5;

    if (isSuccess) {
        return {success: true, data: {result: "Winner!"}};
    } else {
        return {success: false, error: new Error("Random failure")};
    }
};

// ============================================================================
// Stories
// ============================================================================

/**
 * Default button with basic async operation
 */
export const Default: Story = {
    args: {
        children: "Click Me",
        onClickAsync: async () => {
            await simulateApiCall(2000);
            console.log("Operation completed");
        },
    },
};

/**
 * Button with loading text displayed during async operation
 */
export const WithLoadingText: Story = {
    args: {
        children: "Submit Form",
        loadingText: "Submitting...",
        onClickAsync: async () => {
            await simulateApiCall(2000);
        },
    },
};

/**
 * Button with success feedback after completion
 */
export const WithSuccessFeedback: Story = {
    args: {
        children: "Save Data",
        loadingText: "Saving...",
        successText: "Saved!",
        successDuration: 3000,
        onClickAsync: simulateApiSuccess,
        onSuccess: (data: unknown) => {
            console.log("Success callback:", data);
        },
    },
};

/**
 * Button that simulates an error scenario
 */
export const WithErrorHandling: Story = {
    args: {
        children: "Process",
        loadingText: "Processing...",
        errorResetDuration: 3000,
        onClickAsync: simulateApiError,
        onError: (error: Error) => {
            console.error("Error callback:", error.message);
        },
    },
};

/**
 * Random success or failure outcome
 */
export const RandomResult: Story = {
    args: {
        children: "Try Your Luck",
        loadingText: "Processing...",
        successText: "You Won!",
        variant: "secondary",
        onClickAsync: simulateRandomResult,
        onSuccess: (data: unknown) => console.log("Won:", data),
        onError: (error: Error) => console.error("Lost:", error.message),
    },
};

/**
 * Debounced button prevents rapid clicks
 */
export const Debounced: Story = {
    args: {
        children: "Click Rapidly",
        loadingText: "Processing...",
        debounceMs: 500,
        variant: "outline",
        onClickAsync: async () => {
            await simulateApiCall(1000);
            console.log("Debounced click executed");
        },
    },
    parameters: {
        docs: {
            description: {
                story: "Try clicking rapidly - the operation only executes after 500ms of no clicks.",
            },
        },
    },
};

/**
 * Form submission example with validation
 */
export const FormSubmission: Story = {
    render: function FormSubmissionComponent() {
        const [email, setEmail] = React.useState("");
        const [error, setError] = React.useState("");

        const handleSubmit = async () => {
            if (!email?.includes("@")) {
                setError("Please enter a valid email");
                return {
                    success: false,
                    error: new Error("Invalid email"),
                };
            }

            await simulateApiCall(2000);
            setError("");
            return {success: true};
        };

        return (
            <div className="flex flex-col gap-3 w-80">
                <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="px-3 py-2 border rounded-md"
                />
                <ButtonAsyncEX
                    onClickAsync={handleSubmit}
                    error={error}
                    loadingText="Subscribing..."
                    successText="Subscribed!"
                    variant="default"
                >
                    Subscribe
                </ButtonAsyncEX>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: "Complete form example with client-side validation and error display.",
            },
        },
    },
};

/**
 * Multistep sequential operation
 */
export const SequentialOperations: Story = {
    args: {
        children: "Multi-Step Process",
        loadingText: "Processing...",
        successText: "Complete!",
        successDuration: 2000,
        onClickAsync: async () => {
            // Step 1
            await simulateApiCall(500);
            console.log("Step 1 complete");

            // Step 2
            await simulateApiCall(1000);
            console.log("Step 2 complete");

            // Step 3
            await simulateApiCall(500);
            console.log("Step 3 complete");

            return {success: true};
        },
    },
};

/**
 * External loading control example
 */
export const ExternalLoadingControl: Story = {
    render: function ExternalLoadingComponent() {
        const [isLoading, setIsLoading] = React.useState(false);

        const handleClick = async () => {
            setIsLoading(true);
            try {
                await simulateApiCall(3000);
            } finally {
                setIsLoading(false);
            }
        };

        return (
            <div className="flex gap-3 items-center">
                <ButtonAsyncEX
                    onClickAsync={handleClick}
                    isLoading={isLoading}
                    loadingText="Please wait..."
                >
                    External Control
                </ButtonAsyncEX>
                <button
                    onClick={() => setIsLoading(!isLoading)}
                    className="px-3 py-2 border rounded-md text-sm"
                >
                    Toggle Loading
                </button>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: "Loading state can be controlled externally via the isLoading prop.",
            },
        },
    },
};

/**
 * Retry logic with attempt counter
 */
export const RetryWithCounter: Story = {
    render: function RetryComponent() {
        const [attemptCount, setAttemptCount] = React.useState(0);

        const handleRetry = async () => {
            setAttemptCount((prev) => prev + 1);

            // Fail first 2 attempts
            if (attemptCount < 2) {
                throw new Error(`Failed (attempt ${attemptCount + 1})`);
            }

            return {success: true};
        };

        return (
            <div className="flex flex-col gap-3">
                <ButtonAsyncEX
                    onClickAsync={handleRetry}
                    onError={(error: Error) => console.log(error.message)}
                    errorResetDuration={2000}
                    successText="Success!"
                    loadingText="Attempting..."
                >
                    Retry Operation (Attempt {attemptCount + 1})
                </ButtonAsyncEX>
                <button
                    onClick={() => setAttemptCount(0)}
                    className="px-3 py-2 border rounded-md text-sm"
                >
                    Reset Attempts
                </button>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: "Error handling with automatic retry logic. Succeeds on 3rd attempt.",
            },
        },
    },
};

// ============================================================================
// Variant Stories
// ============================================================================

/**
 * All button variants
 */
export const AllVariants: Story = {
    render: function VariantsComponent() {
        const handleClick = async () => {
            await simulateApiCall(1500);
        };

        return (
            <div className="flex flex-col gap-4">
                <div className="flex gap-2 flex-wrap">
                    <ButtonAsyncEX
                        onClickAsync={handleClick}
                        variant="default"
                        loadingText="Loading..."
                    >
                        Default
                    </ButtonAsyncEX>
                    <ButtonAsyncEX
                        onClickAsync={handleClick}
                        variant="secondary"
                        loadingText="Loading..."
                    >
                        Secondary
                    </ButtonAsyncEX>
                    <ButtonAsyncEX
                        onClickAsync={handleClick}
                        variant="destructive"
                        loadingText="Loading..."
                    >
                        Destructive
                    </ButtonAsyncEX>
                    <ButtonAsyncEX
                        onClickAsync={handleClick}
                        variant="outline"
                        loadingText="Loading..."
                    >
                        Outline
                    </ButtonAsyncEX>
                    <ButtonAsyncEX
                        onClickAsync={handleClick}
                        variant="ghost"
                        loadingText="Loading..."
                    >
                        Ghost
                    </ButtonAsyncEX>
                    <ButtonAsyncEX
                        onClickAsync={handleClick}
                        variant="link"
                        loadingText="Loading..."
                    >
                        Link
                    </ButtonAsyncEX>
                </div>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: "All available button style variants with async functionality.",
            },
        },
    },
};

/**
 * All button sizes
 */
export const AllSizes: Story = {
    render: function SizesComponent() {
        const handleClick = async () => {
            await simulateApiCall(1500);
        };

        return (
            <div className="flex gap-3 items-center flex-wrap">
                <ButtonAsyncEX
                    onClickAsync={handleClick}
                    size="sm"
                    loadingText="Loading..."
                >
                    Small
                </ButtonAsyncEX>
                <ButtonAsyncEX
                    onClickAsync={handleClick}
                    size="default"
                    loadingText="Loading..."
                >
                    Default
                </ButtonAsyncEX>
                <ButtonAsyncEX
                    onClickAsync={handleClick}
                    size="lg"
                    loadingText="Loading..."
                >
                    Large
                </ButtonAsyncEX>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: "Different button sizes with async operations.",
            },
        },
    },
};

// ============================================================================
// Edge Cases & Advanced Stories
// ============================================================================

/**
 * Long-running operation (5 seconds)
 */
export const LongOperation: Story = {
    args: {
        children: "Long Process",
        loadingText: "Please wait...",
        successText: "Finally done!",
        onClickAsync: async () => {
            await simulateApiCall(5000);
            return {success: true};
        },
    },
    parameters: {
        docs: {
            description: {
                story: "Simulates a 5-second operation to test loading state persistence.",
            },
        },
    },
};

/**
 * Disabled during loading vs enabled
 */
export const DisableBehavior: Story = {
    render: function DisableBehaviorComponent() {
        const handleClick = async () => {
            await simulateApiCall(3000);
        };

        return (
            <div className="flex gap-3">
                <ButtonAsyncEX
                    onClickAsync={handleClick}
                    disableOnLoading={true}
                    loadingText="Disabled..."
                >
                    Disabled While Loading
                </ButtonAsyncEX>
                <ButtonAsyncEX
                    onClickAsync={handleClick}
                    disableOnLoading={false}
                    loadingText="Can click..."
                >
                    Enabled While Loading
                </ButtonAsyncEX>
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: "Compare behavior when disableOnLoading is true vs false.",
            },
        },
    },
};

/**
 * API Integration example
 */
export const ApiIntegration: Story = {
    args: {
        children: "Fetch Data",
        loadingText: "Fetching...",
        successText: "Data received!",
        disableOnLoading: true,
        onClickAsync: async () => {
            // Simulating fetch call
            const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }

            const data = await response.json();
            return {success: true, data};
        },
        onSuccess: (data: unknown) => {
            console.log("Received data:", data);
        },
        onError: (error: Error) => {
            console.error("Fetch failed:", error);
        },
    },
    parameters: {
        docs: {
            description: {
                story: "Real API call example using fetch. Check console for response.",
            },
        },
    },
};

/**
 * Custom error message
 */
export const CustomErrorMessage: Story = {
    render: function CustomErrorComponent() {
        const [error, setError] = React.useState("");

        const handleClick = async () => {
            setError("Custom error: Something went wrong!");
            return {
                success: false,
                error: new Error("Operation failed"),
            };
        };

        return (
            <ButtonAsyncEX
                onClickAsync={handleClick}
                error={error}
                variant="destructive"
            >
                Trigger Error
            </ButtonAsyncEX>
        );
    },
    parameters: {
        docs: {
            description: {
                story: "Display custom error messages using the error prop.",
            },
        },
    },
};

/**
 * With custom loader
 */
export const CustomLoader: Story = {
    args: {
        children: "Custom Loader",
        loader: (
            <div className="size-4 rounded-full border-2 border-current border-t-transparent animate-spin"/>
        ),
        loadingText: "Processing...",
        onClickAsync: async () => {
            await simulateApiCall(2000);
        },
    },
    parameters: {
        docs: {
            description: {
                story: "Use a custom loader component instead of the default.",
            },
        },
    },
};

/**
 * Playground for testing
 */
export const Playground: Story = {
    args: {
        children: "Playground Button",
        variant: "default",
        size: "default",
        loadingText: "Loading...",
        successText: "Success!",
        successDuration: 2000,
        errorResetDuration: 3000,
        debounceMs: 0,
        disableOnLoading: true,
        onClickAsync: simulateApiSuccess,
    },
    parameters: {
        docs: {
            description: {
                story: "Interactive playground to test all props and configurations.",
            },
        },
    },
};
