import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../components/ui/accordion';
 
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "../../../components/ui/collapsible"
import { ChevronRightIcon, SettingsIcon, UsersIcon } from "@c4/icons/lucide-icon"
import { useState } from "react"
interface AccordianStoryProps {
    type: string,
    collapsible: boolean,
    defaultValue: string,
    disabled?: boolean,
    onValueChange?(value: string): void,
}
const meta: Meta<AccordianStoryProps> = {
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
 
 
function AccordionNested({ args }) {
    const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({})
    const toggleSection = (section: string) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
    }
    return (
        <div className="w-full p-6 flex justify-center">
            <div className="w-[512px]">
                <Accordion
                    disabled={args?.disabled}
                    type="single"
                    collapsible={args?.collapsible}
                    className="w-full"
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
        </div>
    )
}
 
 
export const Default: Story = {
    render: (args) => (
        <AccordionNested args={args} />
    )
};
 
 
 
export const SingleAccordian: Story = {
    render: (args) => (
        <AccordionNested args={{ ...args, type: "single" }} />
    )
};
 
export const NestedAccordian: Story = {
    render: (args) => (
        <AccordionNested args={{ ...args, type: "nested" }} />
    )
};
 
 
export const CollapsibleAccordian: Story = {
    render: (args) => (
        <AccordionNested args={{ ...args, collapsible: true }} />
    ),
};
 
export const NonCollapsibleAccordian: Story = {
    render: (args) => (
        <AccordionNested args={{ ...args, collapsible: false }} />
    ),
};
 
export const DisabledAccordian: Story = {
    render: (args) => (
        <AccordionNested args={{ ...args, disabled: true, defaultValue: "" }} />
    ),
};
 