import type {Meta, StoryObj} from "@storybook/react";
import React from "react";
import {
    MultiStepRoot,
    MultiStepRouter,
    MultiStepList,
    MultiStepItem,
    MultiStepPanels,
    MultiStepPanel,
    MultiStepContent,
    MultiStepFooter,
    MobileStepper,
    useMultiStepContext,
} from "@c4/reactui/components/custom/index";
import {Button} from '@c4/reactui/components/ui/Button';
import {User, CreditCard, CheckCircle, Settings, Mail, Lock} from "@c4/shad-icons";

const meta: Meta<typeof MultiStepRoot> = {
    title: "Components/Custom/MultiStep",
    component: MultiStepRoot,
    tags: ["autodocs"],
    parameters: {
        layout: "padded",
        docs: {
            description: {
                component: "A comprehensive multi-step component system supporting horizontal, vertical, and mobile layouts with linear/non-linear navigation patterns.",
            },
        },
    },
    argTypes: {
        totalSteps: {
            control: {type: "number", min: 2, max: 6},
            description: "Total number of steps in the flow",
            table: {
                defaultValue: {summary: "3"},
            },
        },
        orientation: {
            control: "select",
            options: ["horizontal", "vertical"],
            description: "Orientation of stepper layout",
            table: {
                defaultValue: {summary: "horizontal"},
            },
        },
        variant: {
            control: "select",
            options: ["default", "alternative-label"],
            description: "Label positioning variant",
            table: {
                defaultValue: {summary: "default"},
            },
        },
        linear: {
            control: "boolean",
            description: "Allow only sequential navigation",
            table: {
                defaultValue: {summary: "true"},
            },
        },
        color: {
            control: "select",
            options: ["default", "primary", "secondary", "success", "destructive"],
            description: "Color theme for active step and progress",
            table: {
                defaultValue: {summary: "primary"},
            },
        },
        size: {
            control: "select",
            options: ["sm", "md", "lg"],
            description: "Size of step indicators",
            table: {
                defaultValue: {summary: "md"},
            },
        },
        activeStyle: {
            control: "select",
            options: ["outlined", "filled"],
            description: "Style of active step indicator - outlined (border only) or filled (background color)",
            table: {
                defaultValue: {summary: "filled"},
            },
        },
    },
    args: {
        totalSteps: 3,
        orientation: "horizontal",
        variant: "default",
        linear: true,
        color: "primary",
        size: "md",
        activeStyle: "filled",
    },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * Interactive playground to test all stepper configurations and behaviors
 */
export const Playground: Story = {
    render: (args) => {
        const [activeStep, setActiveStep] = React.useState(0)

        return (
            <div className="w-full max-w-3xl space-y-6">
                <MultiStepRoot
                    {...args}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                    totalSteps={args.totalSteps}
                >
                    <MultiStepList>
                        {Array.from({length: args.totalSteps}).map((_, i) => (
                            <MultiStepItem
                                key={i}
                                step={i}
                                label={`Step ${i + 1}`}
                                description={`Description for step ${i + 1}`}
                            />
                        ))}
                    </MultiStepList>

                    <MultiStepPanels>
                        {Array.from({length: args.totalSteps}).map((_, i) => (
                            <MultiStepPanel key={i} step={i}>
                                <div className="p-6 bg-gray-50 dark:bg-transparent rounded-lg">
                                    <h3 className="text-lg font-semibold mb-2">Step {i + 1} Content</h3>
                                    <p className="text-muted-foreground">
                                        This is the content area for step {i + 1}. You can place forms,
                                        information, or any interactive content here.
                                    </p>
                                </div>
                            </MultiStepPanel>
                        ))}
                    </MultiStepPanels>

                    <MultiStepFooter/>
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * Basic horizontal linear stepper - most common use case
 */
export const HorizontalLinear: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)

        return (
            <div className="w-full max-w-3xl">
                <MultiStepRoot
                    totalSteps={4}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                    linear={true}
                >
                    <MultiStepList>
                        <MultiStepItem step={0} label="Account Setup"/>
                        <MultiStepItem step={1} label="Personal Info"/>
                        <MultiStepItem step={2} label="Verification"/>
                        <MultiStepItem step={3} label="Complete"/>
                    </MultiStepList>

                    <MultiStepPanels>
                        <MultiStepPanel step={0}>
                            <div className="p-6 space-y-4">
                                <h3 className="text-xl font-semibold">Create Your Account</h3>
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="w-full px-4 py-2 border rounded-md"
                                />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="w-full px-4 py-2 border rounded-md"
                                />
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={1}>
                            <div className="p-6 space-y-4">
                                <h3 className="text-xl font-semibold">Personal Information</h3>
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full px-4 py-2 border rounded-md"
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone Number"
                                    className="w-full px-4 py-2 border rounded-md"
                                />
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={2}>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-4">Verify Your Email</h3>
                                <p className="text-muted-foreground">
                                    We've sent a verification code to your email address.
                                </p>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={3}>
                            <div className="p-6 text-center">
                                <CheckCircle className="w-16 h-16 mx-auto text-green-600 mb-4"/>
                                <h3 className="text-xl font-semibold">All Done!</h3>
                                <p className="text-muted-foreground mt-2">
                                    Your account has been created successfully.
                                </p>
                            </div>
                        </MultiStepPanel>
                    </MultiStepPanels>

                    <MultiStepFooter/>
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * Non-linear stepper allows clicking any step for navigation
 */
export const HorizontalNonLinear: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)

        return (
            <div className="w-full max-w-3xl">
                <MultiStepRoot
                    totalSteps={4}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                    linear={false}
                >
                    <MultiStepList>
                        <MultiStepItem
                            step={0}
                            label="Campaign Settings"
                            description="Configure your campaign"
                        />
                        <MultiStepItem
                            step={1}
                            label="Ad Group"
                            description="Create ad group"
                            optional
                        />
                        <MultiStepItem
                            step={2}
                            label="Ad Creative"
                            description="Design your ad"
                        />
                        <MultiStepItem
                            step={3}
                            label="Review"
                            description="Launch campaign"
                        />
                    </MultiStepList>

                    <MultiStepPanels>
                        {[0, 1, 2, 3].map((step) => (
                            <MultiStepPanel key={step} step={step}>
                                <div className="p-6 bg-gray-50 dark:bg-transparent rounded-lg">
                                    <p className="text-sm text-muted-foreground mb-4">
                                        Click any step above to navigate. This is non-linear mode.
                                    </p>
                                    <h3 className="text-lg font-semibold">
                                        Step {step + 1} Content
                                    </h3>
                                </div>
                            </MultiStepPanel>
                        ))}
                    </MultiStepPanels>

                    <MultiStepFooter showSkip/>
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * Alternative label variant with labels positioned below step icons
 */
export const AlternativeLabel: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)

        return (
            <div className="w-full max-w-3xl">
                <MultiStepRoot
                    totalSteps={3}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                    variant="alternative-label"
                    size="lg"
                >
                    <MultiStepList>
                        <MultiStepItem
                            step={0}
                            label="Shipping Address"
                            icon={<User className="w-5 h-5"/>}
                        />
                        <MultiStepItem
                            step={1}
                            label="Payment Details"
                            icon={<CreditCard className="w-5 h-5"/>}
                        />
                        <MultiStepItem
                            step={2}
                            label="Order Review"
                            icon={<CheckCircle className="w-5 h-5"/>}
                        />
                    </MultiStepList>

                    <MultiStepPanels>
                        <MultiStepPanel step={0}>
                            <div className="p-6 space-y-4">
                                <h3 className="text-xl font-semibold">Shipping Information</h3>
                                <input
                                    type="text"
                                    placeholder="Street Address"
                                    className="w-full px-4 py-2 border rounded-md"
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="City"
                                        className="px-4 py-2 border rounded-md"
                                    />
                                    <input
                                        type="text"
                                        placeholder="ZIP Code"
                                        className="px-4 py-2 border rounded-md"
                                    />
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={1}>
                            <div className="p-6 space-y-4">
                                <h3 className="text-xl font-semibold">Shipping Information</h3>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={2}>
                            <div className="p-6 space-y-4">
                                <h3 className="text-xl font-semibold">Shipping Information</h3>
                                <input
                                    type="text"
                                    placeholder="Street Address"
                                    className="w-full px-4 py-2 border rounded-md"
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="City"
                                        className="px-4 py-2 border rounded-md"
                                    />
                                    <input
                                        type="text"
                                        placeholder="ZIP Code"
                                        className="px-4 py-2 border rounded-md"
                                    />
                                </div>
                            </div>
                        </MultiStepPanel>
                    </MultiStepPanels>

                    <MultiStepFooter/>
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * Vertical stepper ideal for narrow screens or detailed step content
 */
export const VerticalStepper: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)

        const stepData = [
            {
                label: "Select campaign settings",
                description: "For each ad campaign that you create, you can control how much you're willing to spend on clicks and conversions, which networks and geographical locations you want your ads to show on, and more."
            },
            {
                label: "Create an ad group",
                description: "An ad group contains one or more ads which target a shared set of keywords."
            },
            {
                label: "Create an ad",
                description: "Try out different ad text to see what brings in the most customers, and learn how to enhance your ads using features like ad extensions."
            }
        ]

        return (
            <div className="w-full max-w-2xl">
                <MultiStepRoot
                    totalSteps={stepData.length}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                    orientation="vertical"
                    linear={true}
                >
                    <MultiStepList>
                        {stepData.map((step, index) => (
                            <MultiStepItem
                                key={index}
                                step={index}
                                label={step.label}
                            >
                                <MultiStepContent step={index}>
                                    <div className="space-y-4">
                                        <p className="text-sm text-muted-foreground">
                                            {step.description}
                                        </p>

                                        {/* Step-specific content */}
                                        {index === 0 && (
                                            <div className="space-y-3">
                                                <div>
                                                    <label htmlFor="campaign-name" className="block text-sm font-medium mb-1">Campaign Name</label>
                                                    <input
                                                        id="campaign-name"
                                                        type="text"
                                                        placeholder="Campaign Name"
                                                        className="w-full px-3 py-2 text-sm border rounded-md bg-white dark:bg-transparent"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="campaign-network" className="block text-sm font-medium mb-1">Network</label>
                                                    <select id="campaign-network" className="w-full px-3 py-2 text-sm border rounded-md bg-white dark:bg-transparent">
                                                        <option>Google Search</option>
                                                        <option>Google Display</option>
                                                        <option>YouTube</option>
                                                    </select>
                                                </div>
                                            </div>
                                        )}

                                        {index === 1 && (
                                            <div className="space-y-3">
                                                <div>
                                                    <label htmlFor="ad-group-name" className="block text-sm font-medium mb-1">Ad Group Name</label>
                                                    <input
                                                        id="ad-group-name"
                                                        type="text"
                                                        placeholder="Ad Group Name"
                                                        className="w-full px-3 py-2 text-sm border rounded-md bg-white dark:bg-transparent"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="keywords" className="block text-sm font-medium mb-1">Keywords</label>
                                                    <input
                                                        id="keywords"
                                                        type="text"
                                                        placeholder="Keywords (comma separated)"
                                                        className="w-full px-3 py-2 text-sm border rounded-md bg-white dark:bg-transparent"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {index === 2 && (
                                            <div className="space-y-3">
                                                <div>
                                                    <label htmlFor="ad-headline" className="block text-sm font-medium mb-1">Ad Headline</label>
                                                    <input
                                                        id="ad-headline"
                                                        type="text"
                                                        placeholder="Ad Headline"
                                                        className="w-full px-3 py-2 text-sm border rounded-md bg-white dark:bg-transparent"
                                                    />
                                                </div>
                                                <div>
                                                    <label htmlFor="ad-description" className="block text-sm font-medium mb-1">Ad Description</label>
                                                    <textarea
                                                        id="ad-description"
                                                        placeholder="Ad Description"
                                                        rows={3}
                                                        className="w-full px-3 py-2 text-sm border rounded-md bg-white dark:bg-transparent"
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setActiveStep(Math.max(0, index - 1))}
                                                disabled={index === 0}
                                            >
                                                Back
                                            </Button>
                                            <Button
                                                size="sm"
                                                onClick={() => {
                                                    if (index < stepData.length - 1) {
                                                        setActiveStep(index + 1)
                                                    } else {
                                                        alert("Campaign created successfully!")
                                                    }
                                                }}
                                            >
                                                {index === stepData.length - 1 ? "Finish" : "Continue"}
                                            </Button>
                                        </div>
                                    </div>
                                </MultiStepContent>
                            </MultiStepItem>
                        ))}
                    </MultiStepList>
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * Mobile stepper with dots variant - compact and touch-friendly
 */
export const MobileStepperDots: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)
        const steps = 5

        return (
            <div className="w-full max-w-md mx-auto border rounded-lg overflow-hidden">
                <div className="p-6 min-h-[400px] bg-white dark:bg-transparent">
                    <h2 className="text-2xl font-bold mb-4">Step {activeStep + 1}</h2>
                    <p className="text-muted-foreground">
                        This is a mobile-optimized stepper using dots variant.
                        Swipe or use arrows to navigate between steps.
                    </p>
                    <div className="mt-8 p-4 bg-gray-50 rounded-lg dark:bg-transparent">
                        <p className="text-sm">Current Step: {activeStep + 1} of {steps}</p>
                    </div>
                </div>

                <MobileStepper
                    steps={steps}
                    activeStep={activeStep}
                    variant="dots"
                    position="static"
                    onBack={() => setActiveStep(prev => Math.max(0, prev - 1))}
                    onNext={() => setActiveStep(prev => Math.min(steps - 1, prev + 1))}
                />
            </div>
        )
    },
}

/**
 * Mobile stepper with text variant showing "Step X of Y"
 */
export const MobileStepperText: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)
        const steps = 4

        return (
            <div className="w-full max-w-md mx-auto border rounded-lg overflow-hidden">
                <div className="p-6 min-h-[400px] bg-white dark:bg-transparent">
                    <h2 className="text-2xl font-bold mb-4">Onboarding</h2>
                    <p className="text-muted-foreground mb-6">
                        Welcome to our platform! Let's get you set up.
                    </p>
                    <div className="space-y-4">
                        {activeStep === 0 && <p>≡ƒæï Welcome! Let's start your journey.</p>}
                        {activeStep === 1 && <p>≡ƒôº Please verify your email address.</p>}
                        {activeStep === 2 && <p>≡ƒæñ Tell us a bit about yourself.</p>}
                        {activeStep === 3 && <p>Γ£à You're all set! Let's go.</p>}
                    </div>
                </div>

                <MobileStepper
                    steps={steps}
                    activeStep={activeStep}
                    variant="text"
                    position="static"
                    onBack={() => setActiveStep(prev => Math.max(0, prev - 1))}
                    onNext={() => setActiveStep(prev => Math.min(steps - 1, prev + 1))}
                />
            </div>
        )
    },
}

/**
 * Mobile stepper with progress bar variant
 */
export const MobileStepperProgress: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)
        const steps = 6

        return (
            <div className="w-full max-w-md mx-auto border rounded-lg overflow-hidden">
                <div className="p-6 min-h-[400px] bg-white dark:bg-transparent">
                    <h2 className="text-2xl font-bold mb-4">Survey</h2>
                    <p className="text-muted-foreground mb-6">
                        Help us understand your needs better.
                    </p>
                    <div className="space-y-4">
                        <p className="font-medium">Question {activeStep + 1}:</p>
                        <p className="text-sm text-muted-foreground">
                            This is a multi-step survey with {steps} questions.
                            Progress is shown in the bar below.
                        </p>
                    </div>
                </div>

                <MobileStepper
                    steps={steps}
                    activeStep={activeStep}
                    variant="progress"
                    position="static"
                    onBack={() => setActiveStep(prev => Math.max(0, prev - 1))}
                    onNext={() => setActiveStep(prev => Math.min(steps - 1, prev + 1))}
                    aria-label={`Survey progress: question ${activeStep + 1} of ${steps}`}
                />
            </div>
        )
    },
}

/**
 * Stepper with optional steps that can be skipped
 */
export const WithOptionalSteps: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)

        return (
            <div className="w-full max-w-3xl">
                <MultiStepRoot
                    totalSteps={4}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                >
                    <MultiStepList>
                        <MultiStepItem step={0} label="Required Step 1"/>
                        <MultiStepItem step={1} label="Optional Step" optional/>
                        <MultiStepItem step={2} label="Required Step 2"/>
                        <MultiStepItem step={3} label="Final Step"/>
                    </MultiStepList>

                    <MultiStepPanels>
                        {[0, 1, 2, 3].map((step) => (
                            <MultiStepPanel key={step} step={step}>
                                <div className="p-6 bg-gray-50 dark:bg-transparent rounded-lg">
                                    <h3 className="text-lg font-semibold mb-2">
                                        {step === 1 ? "Optional" : "Required"} Step {step + 1}
                                    </h3>
                                    <p className="text-muted-foreground">
                                        {step === 1
                                            ? "This step can be skipped using the Skip button below."
                                            : "This is a required step in the flow."}
                                    </p>
                                </div>
                            </MultiStepPanel>
                        ))}
                    </MultiStepPanels>

                    <MultiStepFooter showSkip/>
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * Stepper with error states for validation feedback
 */
export const WithErrorStates: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(1)
        const [errors, setErrors] = React.useState<Record<number, boolean>>({1: true})

        return (
            <div className="w-full max-w-3xl">
                <MultiStepRoot
                    totalSteps={3}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                    linear={false}
                >
                    <MultiStepList>
                        <MultiStepItem
                            step={0}
                            label="Personal Info"
                            completed={true}
                        />
                        <MultiStepItem
                            step={1}
                            label="Payment Method"
                            error={errors[1]}
                        />
                        <MultiStepItem
                            step={2}
                            label="Confirmation"
                        />
                    </MultiStepList>

                    <MultiStepPanels>
                        <MultiStepPanel step={0}>
                            <div className="p-6 bg-green-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-lg font-semibold text-green-900">Γ£ô Completed</h3>
                                <p className="text-green-700 mt-2">This step has been completed successfully.</p>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={1}>
                            <div className="p-6 bg-red-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-lg font-semibold text-red-900 mb-2">Payment Error</h3>
                                <p className="text-red-700 mb-4">
                                    Please fix the following errors:
                                </p>
                                <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                                    <li>Invalid card number</li>
                                    <li>Expiration date has passed</li>
                                </ul>
                                <Button
                                    className="mt-4"
                                    onClick={() => setErrors({...errors, 1: false})}
                                >
                                    Fix Errors
                                </Button>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={2}>
                            <div className="p-6 bg-gray-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-lg font-semibold">Review Your Order</h3>
                                <p className="text-muted-foreground mt-2">
                                    Complete previous steps before proceeding.
                                </p>
                            </div>
                        </MultiStepPanel>
                    </MultiStepPanels>

                    <MultiStepFooter/>
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * Customized stepper with different sizes and colors
 */
export const CustomStyling: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)

        return (
            <div className="w-full max-w-3xl space-y-8">
                {/* Small Primary */}
                <div>
                    <h3 className="text-sm font-semibold mb-4 text-muted-foreground">Small - Primary</h3>
                    <MultiStepRoot
                        totalSteps={3}
                        activeStep={activeStep}
                        onStepChange={setActiveStep}
                        size="sm"
                        color="primary"
                    >
                        <MultiStepList>
                            <MultiStepItem step={0} label="Step 1"/>
                            <MultiStepItem step={1} label="Step 2"/>
                            <MultiStepItem step={2} label="Step 3"/>
                        </MultiStepList>
                    </MultiStepRoot>
                </div>

                {/* Medium Success */}
                <div>
                    <h3 className="text-sm font-semibold mb-4 text-muted-foreground">Medium - Success</h3>
                    <MultiStepRoot
                        totalSteps={3}
                        activeStep={activeStep}
                        onStepChange={setActiveStep}
                        size="md"
                        color="success"
                    >
                        <MultiStepList>
                            <MultiStepItem step={0} label="Step 1" completed/>
                            <MultiStepItem step={1} label="Step 2"/>
                            <MultiStepItem step={2} label="Step 3"/>
                        </MultiStepList>
                    </MultiStepRoot>
                </div>

                {/* Large Secondary */}
                <div>
                    <h3 className="text-sm font-semibold mb-4 text-muted-foreground">Large - Secondary</h3>
                    <MultiStepRoot
                        totalSteps={3}
                        activeStep={activeStep}
                        onStepChange={setActiveStep}
                        size="lg"
                        color="secondary"
                    >
                        <MultiStepList>
                            <MultiStepItem step={0} label="Step 1" icon={<Mail className="w-5 h-5"/>}/>
                            <MultiStepItem step={1} label="Step 2" icon={<Lock className="w-5 h-5"/>}/>
                            <MultiStepItem step={2} label="Step 3" icon={<Settings className="w-5 h-5"/>}/>
                        </MultiStepList>
                    </MultiStepRoot>
                </div>
            </div>
        )
    },
}

/**
 * Form wizard with validation example
 */
export const FormWizard: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)
        const [formData, setFormData] = React.useState({
            email: "",
            password: "",
            name: "",
            phone: "",
        })
        const [canProceed, setCanProceed] = React.useState(false)

        const validateStep = (step: number) => {
            switch (step) {
                case 0:
                    return formData.email.includes("@") && formData.password.length >= 6
                case 1:
                    return formData.name.length > 0 && formData.phone.length > 0
                default:
                    return true
            }
        }

        React.useEffect(() => {
            setCanProceed(validateStep(activeStep))
        }, [formData, activeStep])

        return (
            <div className="w-full max-w-2xl">
                <MultiStepRoot
                    totalSteps={3}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                >
                    <MultiStepList>
                        <MultiStepItem step={0} label="Account"/>
                        <MultiStepItem step={1} label="Profile"/>
                        <MultiStepItem step={2} label="Complete"/>
                    </MultiStepList>

                    <MultiStepPanels>
                        <MultiStepPanel step={0}>
                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        className="w-full px-4 py-2 border rounded-md"
                                        placeholder="you@example.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Password</label>
                                    <input
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                                        className="w-full px-4 py-2 border rounded-md"
                                        placeholder="Min 6 characters"
                                    />
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={1}>
                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        className="w-full px-4 py-2 border rounded-md"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                        className="w-full px-4 py-2 border rounded-md"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={2}>
                            <div className="p-6 text-center">
                                <CheckCircle className="w-16 h-16 mx-auto text-green-600 mb-4"/>
                                <h3 className="text-2xl font-bold mb-2">Registration Complete!</h3>
                                <p className="text-muted-foreground mb-6">
                                    Welcome aboard, {formData.name || "User"}!
                                </p>
                                <div className="text-left bg-gray-50 dark:bg-transparent p-4 rounded-lg">
                                    <p className="text-sm font-medium mb-2">Your Details:</p>
                                    <ul className="text-sm space-y-1 text-muted-foreground">
                                        <li>Email: {formData.email}</li>
                                        <li>Name: {formData.name}</li>
                                        <li>Phone: {formData.phone}</li>
                                    </ul>
                                </div>
                            </div>
                        </MultiStepPanel>
                    </MultiStepPanels>

                    <MultiStepFooter
                        nextDisabled={!canProceed}
                        onFinish={() => alert("Form submitted successfully!")}
                    />
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * Using the context hook for custom controls
 */
export const WithContextHook: Story = {
    render: () => {
        const CustomControls = () => {
            const {
                activeStep,
                totalSteps,
                goToNext,
                goToPrevious,
                completeStep,
                completedSteps
            } = useMultiStepContext()

            return (
                <div className="p-6 bg-blue-50 rounded-lg dark:bg-transparent">
                    <h3 className="font-semibold mb-4">Custom Controls Using Context</h3>
                    <div className="space-y-2 text-sm mb-4">
                        <p>Active Step: {activeStep + 1} of {totalSteps}</p>
                        <p>Completed: {completedSteps.size} steps</p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={goToPrevious}
                            disabled={activeStep === 0}
                        >
                            Previous
                        </Button>
                        <Button
                            size="sm"
                            onClick={() => {
                                completeStep(activeStep)
                                goToNext()
                            }}
                            disabled={activeStep === totalSteps - 1}
                        >
                            Complete & Next
                        </Button>
                    </div>
                </div>
            )
        }

        return (
            <div className="w-full max-w-3xl">
                <MultiStepRoot totalSteps={3}>
                    <MultiStepList>
                        <MultiStepItem step={0} label="Step 1"/>
                        <MultiStepItem step={1} label="Step 2"/>
                        <MultiStepItem step={2} label="Step 3"/>
                    </MultiStepList>

                    <MultiStepPanels>
                        <MultiStepPanel step={0}>
                            <CustomControls/>
                        </MultiStepPanel>
                        <MultiStepPanel step={1}>
                            <CustomControls/>
                        </MultiStepPanel>
                        <MultiStepPanel step={2}>
                            <CustomControls/>
                        </MultiStepPanel>
                    </MultiStepPanels>
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * E-commerce checkout flow example
 */
export const CheckoutFlow: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)

        return (
            <div className="w-full max-w-4xl">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold">Checkout</h2>
                    <p className="text-muted-foreground">Complete your purchase in 4 easy steps</p>
                </div>

                <MultiStepRoot
                    totalSteps={4}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                    color="success"
                >
                    <MultiStepList>
                        <MultiStepItem
                            step={0}
                            label="Cart Review"
                            icon={<Settings className="w-4 h-4"/>}
                        />
                        <MultiStepItem
                            step={1}
                            label="Shipping"
                            icon={<User className="w-4 h-4"/>}
                        />
                        <MultiStepItem
                            step={2}
                            label="Payment"
                            icon={<CreditCard className="w-4 h-4"/>}
                        />
                        <MultiStepItem
                            step={3}
                            label="Confirm"
                            icon={<CheckCircle className="w-4 h-4"/>}
                        />
                    </MultiStepList>

                    <MultiStepPanels>
                        <MultiStepPanel step={0}>
                            <div className="p-6 bg-gray-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-lg font-semibold mb-4">Shopping Cart</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center p-3 bg-white rounded dark:bg-transparent">
                                        <span>Product 1</span>
                                        <span className="font-semibold">$29.99</span>
                                    </div>
                                    <div className="flex justify-between items-center p-3 bg-white rounded dark:bg-transparent">
                                        <span>Product 2</span>
                                        <span className="font-semibold">$49.99</span>
                                    </div>
                                    <div className="pt-3 border-t flex justify-between font-bold">
                                        <span>Total:</span>
                                        <span>$79.98</span>
                                    </div>
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={1}>
                            <div className="p-6 bg-gray-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-lg font-semibold mb-4">Shipping Address</h3>
                                <div className="space-y-3">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        className="w-full px-4 py-2 border rounded-md bg-white dark:bg-transparent"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Address Line 1"
                                        className="w-full px-4 py-2 border rounded-md bg-white dark:bg-transparent"
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            placeholder="City"
                                            className="px-4 py-2 border rounded-md bg-white dark:bg-transparent"
                                        />
                                        <input
                                            type="text"
                                            placeholder="ZIP"
                                            className="px-4 py-2 border rounded-md bg-white dark:bg-transparent"
                                        />
                                    </div>
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={2}>
                            <div className="p-6 bg-gray-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-lg font-semibold mb-4">Payment Information</h3>
                                <div className="space-y-3">
                                    <input
                                        type="text"
                                        placeholder="Card Number"
                                        className="w-full px-4 py-2 border rounded-md bg-white dark:bg-transparent"
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            placeholder="MM/YY"
                                            className="px-4 py-2 border rounded-md bg-white dark:bg-transparent"
                                        />
                                        <input
                                            type="text"
                                            placeholder="CVV"
                                            className="px-4 py-2 border rounded-md bg-white dark:bg-transparent"
                                        />
                                    </div>
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={3}>
                            <div className="p-6 bg-green-50 rounded-lg text-center dark:bg-transparent">
                                <CheckCircle className="w-16 h-16 mx-auto text-green-600 mb-4"/>
                                <h3 className="text-xl font-bold text-green-900 mb-2">
                                    Order Confirmed!
                                </h3>
                                <p className="text-green-700">
                                    Thank you for your purchase. You'll receive a confirmation email shortly.
                                </p>
                            </div>
                        </MultiStepPanel>
                    </MultiStepPanels>

                    <MultiStepFooter
                        nextLabel={activeStep === 3 ? "Place Order" : "Continue"}
                        onFinish={() => alert("Order placed!")}
                    />
                </MultiStepRoot>
            </div>
        )
    },
}

/**
 * Test backward navigation - active state should reset when going back to completed steps
 */
export const BackwardNavigation: Story = {
    render: () => {
        const [activeStep, setActiveStep] = React.useState(0)

        return (
            <div className="w-full max-w-3xl">
                <div className="mb-6 p-4 bg-blue-50 rounded-lg dark:bg-transparent">
                    <h3 className="font-semibold mb-2">≡ƒöº Bug Fix Test: Backward Navigation</h3>
                    <p className="text-sm text-muted-foreground">
                        1. Click "Next" to complete steps and move forward<br/>
                        2. Click "Back" to return to completed steps<br/>
                        3. Γ£à The step should show as ACTIVE (not completed) when you go back to it
                    </p>
                </div>

                <MultiStepRoot
                    totalSteps={4}
                    activeStep={activeStep}
                    onStepChange={setActiveStep}
                >
                    <MultiStepList>
                        <MultiStepItem step={0} label="Account Setup"/>
                        <MultiStepItem step={1} label="Personal Info"/>
                        <MultiStepItem step={2} label="Verification"/>
                        <MultiStepItem step={3} label="Complete"/>
                    </MultiStepList>

                    <MultiStepPanels>
                        <MultiStepPanel step={0}>
                            <div className="p-6 bg-gray-50 dark:bg-transparent rounded-lg">
                                <h3 className="text-xl font-semibold mb-4">Step 1: Account Setup</h3>
                                <p className="text-muted-foreground mb-4">
                                    Current Step: {activeStep + 1}
                                </p>
                                <div className="space-y-3">
                                    <input
                                        type="email"
                                        placeholder="Email address"
                                        className="w-full px-4 py-2 border rounded-md bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder-gray-400"
                                    />
                                    <input
                                        type="password"
                                        placeholder="Password"
                                        className="w-full px-4 py-2 border rounded-md bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder-gray-400"
                                    />
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={1}>
                            <div className="p-6 bg-gray-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-xl font-semibold mb-4">Step 2: Personal Information</h3>
                                <p className="text-muted-foreground mb-4">
                                    Current Step: {activeStep + 1}
                                </p>
                                <div className="space-y-3">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        className="w-full px-4 py-2 border rounded-md bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder-gray-400"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone Number"
                                        className="w-full px-4 py-2 border rounded-md bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder-gray-400"
                                    />
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={2}>
                            <div className="p-6 bg-gray-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-xl font-semibold mb-4">Step 3: Verify Your Email</h3>
                                <p className="text-muted-foreground mb-4">
                                    Current Step: {activeStep + 1}
                                </p>
                                <p className="text-muted-foreground">
                                    We've sent a verification code to your email address.
                                </p>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={3}>
                            <div className="p-6 bg-green-50  rounded-lg text-center dark:bg-transparent">
                                <CheckCircle className="w-16 h-16 mx-auto text-green-600 dark:text-green-400 mb-4"/>
                                <h3 className="text-xl font-semibold mb-2">All Done!</h3>
                                <p className="text-muted-foreground">
                                    Your account has been created successfully.
                                </p>
                            </div>
                        </MultiStepPanel>
                    </MultiStepPanels>

                    <MultiStepFooter/>
                </MultiStepRoot>

                <div className="mt-6 p-4 bg-gray-100 rounded-lg dark:bg-transparent">
                    <h4 className="text-sm font-semibold mb-2">Debug Info:</h4>
                    <p className="text-xs text-muted-foreground">
                        Active Step: {activeStep + 1} / 4
                    </p>
                </div>
            </div>
        )
    },
}

/**
 * Router integration example - simulates Next.js route-based navigation
 */
export const RouterIntegration: Story = {
    render: () => {
        // Simulate Next.js router
        const [currentRoute, setCurrentRoute] = React.useState("/account")
        const routes = ["/account", "/profile", "/verification", "/complete"]

        return (
            <div className="w-full max-w-3xl">
                <div className="mb-6 p-4 bg-purple-50 rounded-lg dark:bg-transparent">
                    <h3 className="font-semibold mb-2">≡ƒÜÇ Next.js Router Integration</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                        Each step corresponds to a different route. Navigation updates the URL.
                    </p>
                    <div className="flex items-center gap-2 text-xs font-mono bg-white p-2 rounded border dark:bg-transparent">
                        <span className="text-muted-foreground">Current Route:</span>
                        <span className="font-bold text-primary">{currentRoute}</span>
                    </div>
                </div>

                <MultiStepRouter
                    totalSteps={4}
                    routes={routes}
                    basePath=""
                    getCurrentRoute={() => currentRoute}
                    navigateToRoute={(route) => {
                        console.log("Navigating to:", route)
                        setCurrentRoute(route)
                    }}
                    onRouteChange={(route, step) => {
                        console.log("Route changed:", route, "Step:", step)
                    }}
                >
                    <MultiStepList>
                        <MultiStepItem step={0} label="Account" description="/account"/>
                        <MultiStepItem step={1} label="Profile" description="/profile"/>
                        <MultiStepItem step={2} label="Verify" description="/verification"/>
                        <MultiStepItem step={3} label="Done" description="/complete"/>
                    </MultiStepList>

                    <MultiStepPanels>
                        <MultiStepPanel step={0}>
                            <div className="p-6 bg-gray-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-xl font-semibold mb-2">Account Setup</h3>
                                <p className="text-sm text-muted-foreground mb-4">Route: /account</p>
                                <div className="space-y-3">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="w-full px-4 py-2 border rounded-md"
                                    />
                                    <input
                                        type="password"
                                        placeholder="Password"
                                        className="w-full px-4 py-2 border rounded-md"
                                    />
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={1}>
                            <div className="p-6 bg-gray-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-xl font-semibold mb-2">Profile Information</h3>
                                <p className="text-sm text-muted-foreground mb-4">Route: /profile</p>
                                <div className="space-y-3">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        className="w-full px-4 py-2 border rounded-md"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone"
                                        className="w-full px-4 py-2 border rounded-md"
                                    />
                                </div>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={2}>
                            <div className="p-6 bg-gray-50 rounded-lg dark:bg-transparent">
                                <h3 className="text-xl font-semibold mb-2">Email Verification</h3>
                                <p className="text-sm text-muted-foreground mb-4">Route: /verification</p>
                                <p className="text-muted-foreground">
                                    Check your email for the verification code.
                                </p>
                            </div>
                        </MultiStepPanel>

                        <MultiStepPanel step={3}>
                            <div className="p-6 bg-green-50 rounded-lg text-center dark:bg-transparent">
                                <CheckCircle className="w-16 h-16 mx-auto text-green-600 mb-4"/>
                                <h3 className="text-xl font-semibold mb-2">Registration Complete!</h3>
                                <p className="text-sm text-muted-foreground mb-4">Route: /complete</p>
                                <p className="text-muted-foreground">
                                    Your account is ready to use.
                                </p>
                            </div>
                        </MultiStepPanel>
                    </MultiStepPanels>

                    <MultiStepFooter/>
                </MultiStepRouter>

                <div className="mt-6 space-y-3">
                    <div className="p-4 bg-gray-100 rounded-lg dark:bg-transparent">
                        <h4 className="text-sm font-semibold mb-2">How to use with Next.js App Router:</h4>
                        <pre className="text-xs bg-white p-3 rounded border overflow-x-auto !bg-background">
{`import { useRouter, usePathname } from "next/navigation"
import { MultiStepRouter } from "@c4/reactui"

export default function OnboardingLayout() {
  const router = useRouter()
  const pathname = usePathname()

  return (
    <MultiStepRouter
      totalSteps={4}
      routes={["/account", "/profile", "/verification", "/complete"]}
      basePath="/onboarding"
      getCurrentRoute={() => pathname}
      navigateToRoute={(route) => router.push(route)}
    >
      {/* Your step content */}
    </MultiStepRouter>
  )
}`}
            </pre>
                    </div>

                    <div className="p-4 bg-gray-100 rounded-lg bg-background">
                        <h4 className="text-sm font-semibold mb-2">Quick Test:</h4>
                        <div className="flex flex-wrap gap-2">
                            {routes.map((route, index) => (
                                <Button
                                    key={route}
                                    size="sm"
                                    variant={currentRoute === route ? "default" : "outline"}
                                    onClick={() => setCurrentRoute(route)}
                                >
                                    Go to {route}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    },
}


