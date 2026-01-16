import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, AlertTitle, AlertDescription } from '@c4/reactui/components/ui/alert';
import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "@c4/shad-icons"

const meta: Meta<typeof Alert> = {
    title: 'Components/Basic/Alert',
    component: Alert,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Displays a callout for user attention.'
            }
        },
        // Visual testing configuration
        visualTest: {
            disable: false,
            viewport: {
                width: 1280,
                height: 720,
            },
            threshold: 0.01, // Allow 1% visual difference
        },
    },
    tags: ['autodocs'],
    argTypes: {
        variant: { control: 'select', options: ['default', 'destructive'], defaultValue: 'default' },
    },
    args: {
        variant: 'default',
    }
};

export default meta;
type Story = StoryObj<typeof Alert>;

// Default alert component function
const AlertDefaultComponent = () => (
    <div className="grid w-full max-w-xl items-start gap-4">
        <Alert variant="default">
            <CheckCircle2Icon />
            <AlertTitle>Success! Your changes have been saved</AlertTitle>
            <AlertDescription>
                This is an alert with icon, title and description.
            </AlertDescription>
        </Alert>
        <Alert variant="default">
            <PopcornIcon />
            <AlertTitle>
                This Alert has a title and an icon. No description.
            </AlertTitle>
        </Alert>
        <Alert variant="default">
            <AlertCircleIcon />
            <AlertTitle>Unable to process your payment.</AlertTitle>
            <AlertDescription>
                <p>Please verify your billing information and try again.</p>
                <ul className="list-inside list-disc text-sm">
                    <li>Check your card details</li>
                    <li>Ensure sufficient funds</li>
                    <li>Verify billing address</li>
                </ul>
            </AlertDescription>
        </Alert>
    </div>
);

// Destructive alert component function
const AlertDestructiveComponent = () => (
    <Alert variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>Unable to process your payment.</AlertTitle>
        <AlertDescription>
            <p>Please verify your billing information and try again.</p>
            <ul className="list-inside list-disc text-sm">
                <li>Check your card details</li>
                <li>Ensure sufficient funds</li>
                <li>Verify billing address</li>
            </ul>
        </AlertDescription>
    </Alert>
);

export const Default: Story = {
    render: () => <AlertDefaultComponent />,
    tags: ['core'],
    parameters: {
        docs: {
            description: {
                story: 'Default alert variant with various content configurations.',
            },
            source: {
                code: `import { Alert, AlertTitle, AlertDescription } from '@c4/reactui/components/ui/alert';
import { CheckCircle2Icon, PopcornIcon, AlertCircleIcon } from "@c4/shad-icons";

export default function AlertDefault() {
    return (
        <div className="grid w-full max-w-xl items-start gap-4">
            <Alert variant="default">
                <CheckCircle2Icon />
                <AlertTitle>Success! Your changes have been saved</AlertTitle>
                <AlertDescription>
                    This is an alert with icon, title and description.
                </AlertDescription>
            </Alert>
            <Alert variant="default">
                <PopcornIcon />
                <AlertTitle>
                    This Alert has a title and an icon. No description.
                </AlertTitle>
            </Alert>
            <Alert variant="default">
                <AlertCircleIcon />
                <AlertTitle>Unable to process your payment.</AlertTitle>
                <AlertDescription>
                    <p>Please verify your billing information and try again.</p>
                    <ul className="list-inside list-disc text-sm">
                        <li>Check your card details</li>
                        <li>Ensure sufficient funds</li>
                        <li>Verify billing address</li>
                    </ul>
                </AlertDescription>
            </Alert>
        </div>
    );
}`,
            },
        },
    },
};

export const Destructive: Story = {
    render: () => <AlertDestructiveComponent />,
    tags: ['edge-cases'],
    args: { variant: 'destructive' },
    parameters: {
        docs: {
            description: {
                story: 'Destructive alert variant for error states and warnings.',
            },
            source: {
                code: `import { Alert, AlertTitle, AlertDescription } from '@c4/reactui/components/ui/alert';
import { AlertCircleIcon } from "@c4/shad-icons";

export default function AlertDestructive() {
    return (
        <Alert variant="destructive">
            <AlertCircleIcon />
            <AlertTitle>Unable to process your payment.</AlertTitle>
            <AlertDescription>
                <p>Please verify your billing information and try again.</p>
                <ul className="list-inside list-disc text-sm">
                    <li>Check your card details</li>
                    <li>Ensure sufficient funds</li>
                    <li>Verify billing address</li>
                </ul>
            </AlertDescription>
        </Alert>
    );
}`,
            },
        },
    },
};