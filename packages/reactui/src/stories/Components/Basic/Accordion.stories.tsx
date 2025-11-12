import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "../../../components/ui/collapsible"
import { ChevronRightIcon, SettingsIcon, UsersIcon } from "@c4/shad-icons"
import { useState } from "react"
interface AccordionStoryProps {
    type: string,
    collapsible: boolean,
    defaultValue: string,
    disabled?: boolean,
    onValueChange?(value: string): void,
}
const meta: Meta<AccordionStoryProps> = {
    title: 'Components/Basic/Accordion',
    component: Accordion,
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
        type: {
            control: 'select',
            description: 'Type of the accordion, single or nested.',
            options: ['single', 'nested'],
        },
        collapsible: {
            control: 'boolean',
            description: 'Allow closing all items (single mode only).',
        },
        disabled: {
            control: 'boolean',
            description: 'Disable the accordion and its items.',
        }
    },
    args: {
        type: "single",
        collapsible: true,
        disabled: false
    }
};

export default meta;
type Story = StoryObj<typeof meta>;


function AccordionNested({ args }: { args?: Partial<AccordionStoryProps> }) {
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({})
    const toggleSection = (section: string) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
    }
    return (
        <div className="w-full
 p-6 flex justify-center">
            <Accordion
                disabled={args?.disabled}
                type="single"
                collapsible={args?.collapsible}
                className="w-full
"
                defaultValue={args?.defaultValue}
            >
                <AccordionItem value="item-1">
                    <AccordionTrigger className="text-left">
                        <div className="flex items-center gap-3">
                            <SettingsIcon className="h-4 w-4 text-gray-600" />
                            <span>Account Settings</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pl-7">
                        {args?.type === "nested" ?
                            <div className="space-y-2">
                                <Collapsible
                                    open={openSections.profile}
                                    onOpenChange={() => toggleSection('profile')}
                                >
                                    <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                                        <ChevronRightIcon className={`h-3 w-3 transition-transform ${openSections.profile ? 'rotate-90' : ''}`} />
                                        Profile Information
                                    </CollapsibleTrigger>
                                    <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                                        Update your name, email, and profile picture. Changes are saved automatically.
                                    </CollapsibleContent>
                                </Collapsible>
                                <Collapsible
                                    open={openSections.password}
                                    onOpenChange={() => toggleSection('password')}
                                >
                                    <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                                        <ChevronRightIcon className={`h-3 w-3 transition-transform ${openSections.password ? 'rotate-90' : ''}`} />
                                        Password & Security
                                    </CollapsibleTrigger>
                                    <CollapsibleContent className="pl-5 text-sm text-muted-foreground break-words">
                                        Change your password, enable two-factor authentication, and manage login sessions.
                                    </CollapsibleContent>
                                </Collapsible>
                            </div> :
                            <div className="break-words">
                                <p>
                                    Our flagship product combines cutting-edge technology with sleek
                                    design. Built with premium materials, it offers unparalleled
                                    performance and reliability.
                                </p>
                                <p>
                                    Key features include advanced processing capabilities, and an
                                    intuitive user interface designed for both beginners and experts.
                                </p>
                            </div>
                        }
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                    <AccordionTrigger className="text-left">
                        <div className="flex items-center gap-3">
                            <UsersIcon className="h-4 w-4 text-gray-600" />
                            <span>Team Management</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pl-7 break-words">
                        {args?.type === "nested" ?
                            <div className="space-y-2">
                                <Collapsible
                                    open={openSections.members}
                                    onOpenChange={() => toggleSection('members')}
                                >
                                    <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                                        <ChevronRightIcon className={`h-3 w-3 transition-transform ${openSections.members ? 'rotate-90' : ''}`} />
                                        Team Members
                                    </CollapsibleTrigger>
                                    <CollapsibleContent className="pl-5 text-sm text-muted-foreground break-words">
                                        Invite new members, manage roles and permissions, and remove inactive users.
                                    </CollapsibleContent>
                                </Collapsible>
                                <Collapsible
                                    open={openSections.roles}
                                    onOpenChange={() => toggleSection('roles')}
                                >
                                    <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                                        <ChevronRightIcon className={`h-3 w-3 transition-transform ${openSections.roles ? 'rotate-90' : ''}`} />
                                        Roles & Permissions
                                    </CollapsibleTrigger>
                                    <CollapsibleContent className="pl-5 text-sm text-muted-foreground break-words">
                                        Create custom roles, assign permissions, and control access to different features.
                                    </CollapsibleContent>
                                </Collapsible>
                            </div> :
                            <div className="break-words">
                                <p>
                                    We offer worldwide shipping through trusted courier partners.
                                    Standard delivery takes 3-5 business days, while express shipping
                                    ensures delivery within 1-2 business days.
                                </p>
                                <p>
                                    All orders are carefully packaged and fully insured. Track your
                                    shipment in real-time through our dedicated tracking portal.
                                </p>
                            </div>
                        }
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    )
}


export const Default: Story = {
    render: (args) => (
        <AccordionNested args={args} />
    ),
    parameters: {
        docs: {
            source: {
                code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';
import { SettingsIcon, UsersIcon } from "@c4/shad-icons";

export default function AccordionDemo() {
    return (
        <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                    <div className="flex items-center gap-3">
                        <SettingsIcon className="h-4 w-4 text-gray-600" />
                        <span>Account Settings</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="pl-7">
                    <p>
                        Our flagship product combines cutting-edge technology with sleek
                        design. Built with premium materials, it offers unparalleled
                        performance and reliability.
                    </p>
                    <p>
                        Key features include advanced processing capabilities, and an
                        intuitive user interface designed for both beginners and experts.
                    </p>
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                    <div className="flex items-center gap-3">
                        <UsersIcon className="h-4 w-4 text-gray-600" />
                        <span>Team Management</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="pl-7">
                    <p>
                        We offer worldwide shipping through trusted courier partners.
                        Standard delivery takes 3-5 business days, while express shipping
                        ensures delivery within 1-2 business days.
                    </p>
                    <p>
                        All orders are carefully packaged and fully insured. Track your
                        shipment in real-time through our dedicated tracking portal.
                    </p>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}`,
            },
        },
    },
};

export const NestedAccordion: Story = {
    render: (args) => (
        <AccordionNested args={{ ...args, type: "nested" }} />
    ),
    parameters: {
        docs: {
            source: {
                code: `import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../../components/ui/collapsible";
import { ChevronRightIcon, SettingsIcon, UsersIcon } from "@c4/shad-icons";

export default function NestedAccordionDemo() {
    const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({});
    
    const toggleSection = (section: string) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    return (
        <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                    <div className="flex items-center gap-3">
                        <SettingsIcon className="h-4 w-4 text-gray-600" />
                        <span>Account Settings</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="pl-7">
                    <div className="space-y-2">
                        <Collapsible
                            open={openSections.profile}
                            onOpenChange={() => toggleSection('profile')}
                        >
                            <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                                <ChevronRightIcon className={\`h-3 w-3 transition-transform \${openSections.profile ? 'rotate-90' : ''}\`} />
                                Profile Information
                            </CollapsibleTrigger>
                            <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                                Update your name, email, and profile picture. Changes are saved automatically.
                            </CollapsibleContent>
                        </Collapsible>
                        <Collapsible
                            open={openSections.password}
                            onOpenChange={() => toggleSection('password')}
                        >
                            <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                                <ChevronRightIcon className={\`h-3 w-3 transition-transform \${openSections.password ? 'rotate-90' : ''}\`} />
                                Password & Security
                            </CollapsibleTrigger>
                            <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                                Change your password, enable two-factor authentication, and manage login sessions.
                            </CollapsibleContent>
                        </Collapsible>
                    </div>
                </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                    <div className="flex items-center gap-3">
                        <UsersIcon className="h-4 w-4 text-gray-600" />
                        <span>Team Management</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="pl-7">
                    <div className="space-y-2">
                        <Collapsible
                            open={openSections.members}
                            onOpenChange={() => toggleSection('members')}
                        >
                            <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                                <ChevronRightIcon className={\`h-3 w-3 transition-transform \${openSections.members ? 'rotate-90' : ''}\`} />
                                Team Members
                            </CollapsibleTrigger>
                            <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                                Invite new members, manage roles and permissions, and remove inactive users.
                            </CollapsibleContent>
                        </Collapsible>
                        <Collapsible
                            open={openSections.roles}
                            onOpenChange={() => toggleSection('roles')}
                        >
                            <CollapsibleTrigger className="flex items-center gap-2 py-2 text-sm hover:text-foreground">
                                <ChevronRightIcon className={\`h-3 w-3 transition-transform \${openSections.roles ? 'rotate-90' : ''}\`} />
                                Roles & Permissions
                            </CollapsibleTrigger>
                            <CollapsibleContent className="pl-5 text-sm text-muted-foreground">
                                Create custom roles, assign permissions, and control access to different features.
                            </CollapsibleContent>
                        </Collapsible>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}`,
            },
        },
    },
};


export const CollapsibleAccordion: Story = {
    render: (args) => (
        <AccordionNested args={{ ...args, collapsible: true }} />
    ),
};

export const NonCollapsibleAccordion: Story = {
    render: (args) => (
        <AccordionNested args={{ ...args, collapsible: false }} />
    ),
};

export const DisabledAccordion: Story = {
    render: (args) => (
        <AccordionNested args={{ ...args, disabled: true, defaultValue: "" }} />
    ),
};

/**
 * Simple FAQ accordion without icons
 */
export const WithoutIcons: Story = {
    render: () => {
        const items = [
            {
                title: 'How do I track my order?',
                content: `You can track your order by logging into your account and visiting the "Orders" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email.`
            },
            {
                title: 'What is your return policy?',
                content:
                    'We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard.'
            },
            {
                title: 'How can I contact customer support?',
                content:
                    'Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us.'
            }
        ];

        return (
            <Accordion type='single' collapsible className='w-full' defaultValue='item-1'>
                {items.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index + 1}`}>
                        <AccordionTrigger>{item.title}</AccordionTrigger>
                        <AccordionContent className='text-muted-foreground'>{item.content}</AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        );
    },
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                story: 'Simple FAQ accordion without icons, perfect for question and answer sections.'
            },
            source: {
                code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';

export default function FAQAccordion() {
    const items = [
        {
            title: 'How do I track my order?',
            content: \`You can track your order by logging into your account and visiting the "Orders" section. You'll receive tracking information via email once your order ships. For real-time updates, you can also use the tracking number provided in your shipping confirmation email.\`
        },
        {
            title: 'What is your return policy?',
            content: 'We offer a 30-day return policy for most items. Products must be unused and in their original packaging. To initiate a return, please contact our customer service team or use the return portal in your account dashboard.'
        },
        {
            title: 'How can I contact customer support?',
            content: 'Our customer support team is available 24/7. You can reach us via live chat, email at support@example.com, or by phone at 1-800-123-4567. For faster service, please have your order number ready when contacting us.'
        }
    ];

    return (
        <Accordion type='single' collapsible className='w-full' defaultValue='item-1'>
            {items.map((item, index) => (
                <AccordionItem key={index} value={\`item-\${index + 1}\`}>
                    <AccordionTrigger>{item.title}</AccordionTrigger>
                    <AccordionContent className='text-muted-foreground'>{item.content}</AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
}`,
            },
        }
    }
};
