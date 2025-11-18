import type { Meta, StoryObj } from '@storybook/react';
import { Alert, AlertTitle, AlertDescription } from '../../../components/ui/alert';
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
type Story = StoryObj<typeof meta>;
type AlertStoryArgs = Partial<React.ComponentProps<typeof Alert>>;

const getVariant = (args: AlertStoryArgs) => args.variant ?? 'default';

const AlertVariants = ({ args }: { args: AlertStoryArgs }) => {
    const variant = getVariant(args);
    return (
        <Alert variant={variant}>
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
    )
}

const AlertPlayground = ({ args }: { args: AlertStoryArgs }) => {
    const variant = getVariant(args);
    return (
        <div className="grid w-full max-w-xl items-start gap-4">
            <Alert variant={variant}>
                <CheckCircle2Icon />
                <AlertTitle>Success! Your changes have been saved</AlertTitle>
                <AlertDescription>
                    This is an alert with icon, title and description.
                </AlertDescription>
            </Alert>
            <Alert variant={variant}>
                <PopcornIcon />
                <AlertTitle>
                    This Alert has a title and an icon. No description.
                </AlertTitle>
            </Alert>
            <Alert variant={variant}>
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
    )
}

export const Playground: Story = {
    render: (args) => {
        return (
            <AlertPlayground args={args} />
        )
    },
    parameters: {
        docs: {
            source: {
                code: `import { Alert, AlertTitle, AlertDescription } from '../../../components/ui/alert';
import { CheckCircle2Icon, PopcornIcon, AlertCircleIcon } from "@c4/shad-icons";

export default function AlertPlayground() {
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

export const Default: Story = {
    render: (args) => (
        <AlertVariants args={args} />
    ), 
    args: { variant: 'default' },
    parameters: {
        docs: {
            source: {
                code: `import { Alert, AlertTitle, AlertDescription } from '../../../components/ui/alert';
import { AlertCircleIcon } from "@c4/shad-icons";

export default function DefaultAlert() {
    return (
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
    );
}`,
            },
        },
    },
};

export const Destructive: Story = {
    render: (args) => (
        <AlertVariants args={args} />

    ), 
    args: { variant: 'destructive' },
    parameters: {
        docs: {
            source: {
                code: `import { Alert, AlertTitle, AlertDescription } from '../../../components/ui/alert';
import { AlertCircleIcon } from "@c4/shad-icons";

export default function DestructiveAlert() {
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