import type {Meta, StoryObj} from "@storybook/react";
import {AvatarEX} from "../../../components/extended/AvatarEX";
import {AvatarFallback, AvatarImage} from "../../../components";

const meta = {
    title: "Components/Extended/Avatar",
    component: AvatarEX,
    parameters: {
        layout: "centered",
        docs: {
            description: {
                component:
                    "Extended Avatar component with built-in support for labels, info text, and size variants. Combines Avatar, AvatarImage, and AvatarFallback with additional layout options.",
            },
        },
    },
    tags: ["autodocs"],
    argTypes: {
        src: {
            control: "text",
            description: "Image source URL",
        },
        alt: {
            control: "text",
            description: "Alt text for the image",
        },
        fallback: {
            control: "text",
            description: "Fallback text (usually initials)",
        },
        label: {
            control: "text",
            description: "Label text displayed next to avatar (usually name)",
        },
        info: {
            control: "text",
            description: "Info text displayed below label (usually email or subtitle)",
        },
        size: {
            control: "select",
            options: ["xs", "sm", "md", "lg", "xl", "2xl"],
            description: "Size variant",
            table: {
                defaultValue: {summary: "md"},
            },
        },
        variant: {
            control: "select",
            options: ["default", "square", "rounded"],
            description: "Avatar variant",
            table: {
                defaultValue: {summary: "rounded"},
            },
        },
        className: {
            control: "text",
            description: "Custom class for the wrapper",
        },
    },
} satisfies Meta<typeof AvatarEX>;

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// Stories
// ============================================================================

/**
 * Interactive playground to test all Avatar props and variants.
 */
export const Playground: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        size: "md",
        variant: "default",
    },
};

/**
 * Default avatar with image, label, and info.
 */
export const Default: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
    },
};

/**
 * Avatar with fallback (no image).
 */
export const WithFallback: Story = {
    args: {
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
    },
};

/**
 * Avatar only (no label or info).
 */
export const AvatarOnly: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
    },
};

/**
 * Avatar with label only (no info).
 */
export const WithLabelOnly: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
        label: "Olivia Rhye",
    },
};

/**
 * Extra small size variant.
 */
export const SizeXS: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        size: "xs",
    },
};

/**
 * Small size variant.
 */
export const SizeSmall: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        size: "sm",
    },
};

/**
 * Medium size variant (default).
 */
export const SizeMedium: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        size: "md",
    },
};

/**
 * Large size variant.
 */
export const SizeLarge: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        size: "lg",
    },
};

/**
 * Extra large size variant.
 */
export const SizeXL: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        size: "xs",
    },
};

/**
 * 2XL size variant.
 */
export const Size2XL: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        alt: "@shadcn",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        size: "2xl",
    },
};

/**
 * All size variants comparison.
 */
export const AllSizes: Story = {
    render: () => (
        <div className="flex flex-col gap-6 items-start">
            <AvatarEX
                src="https://github.com/shadcn.png"
                label="Extra Small"
                info="olivia@untitledui.com"
                size="xs"
            />
            <AvatarEX
                src="https://github.com/shadcn.png"
                label="Small"
                info="olivia@untitledui.com"
                size="sm"
            />
            <AvatarEX
                src="https://github.com/shadcn.png"
                label="Medium (default)"
                info="olivia@untitledui.com"
                size="md"
            />
            <AvatarEX
                src="https://github.com/shadcn.png"
                label="Large"
                info="olivia@untitledui.com"
                size="lg"
            />
            <AvatarEX
                src="https://github.com/shadcn.png"
                label="Extra Large"
                info="olivia@untitledui.com"
                size="xl"
            />
            <AvatarEX
                src="https://github.com/shadcn.png"
                label="2X Large"
                info="olivia@untitledui.com"
                size="2xl"
            />
        </div>
    ),
};

/**
 * Circle variant (default).
 */
export const ShapeCircle: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        variant: "default",
        size: "md",
    },
};

/**
 * Square variant.
 */
export const ShapeSquare: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        variant: "square",
        size: "lg",
    },
};

/**
 * Rounded square variant.
 */
export const ShapeRounded: Story = {
    args: {
        src: "https://github.com/shadcn.png",
        label: "Olivia Rhye",
        info: "olivia@untitledui.com",
        size: "lg",
    },
};

/**
 * All variant variants comparison.
 */
export const AllShapes: Story = {
    render: () => (
        <div className="flex gap-6">
            <AvatarEX
                src="https://github.com/shadcn.png"

                label="Circle"
                info="Default variant"
                variant="default"
                size="lg"
            />
            <AvatarEX
                src="https://github.com/shadcn.png"

                label="Square"
                info="No border radius"
                variant="square"
                size="lg"
            />
            <AvatarEX
                src="https://github.com/shadcn.png"

                label="Rounded"
                info="Rounded corners"
                variant="rounded"
                size="lg"
            />
        </div>
    ),
};

/**
 * List of avatars (like in the provided image).
 */
export const AvatarList: Story = {
    render: () => (
        <div className="flex flex-col gap-4 w-[320px]">
            <AvatarEX
                src="https://github.com/shadcn.png"

                label="Olivia Rhye"
                info="olivia@untitledui.com"
                size="sm"
            />
            <AvatarEX
                src="https://github.com/maxleiter.png"

                label="Olivia Rhye"
                info="olivia@untitledui.com"
                size="sm"
            />
            <AvatarEX
                src="https://github.com/evilrabbit.png"

                label="Olivia Rhye"
                info="olivia@untitledui.com"
                size="sm"
            />
            <AvatarEX

                label="Olivia Rhye"
                info="olivia@untitledui.com"
                size="sm"
            />
            <AvatarEX

                label="Olivia Rhye"
                info="olivia@untitledui.com"
                size="sm"
            />
        </div>
    ),
};

/**
 * User profile header example.
 */
export const UserProfile: Story = {
    render: () => (
        <div className="flex flex-col gap-6 p-6 border rounded-lg w-[400px]">
            <AvatarEX
                src="https://github.com/shadcn.png"

                label="Olivia Rhye"
                info="Product Designer"
                size="xl"
            />
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Email:</span>
                    <span className="text-sm">olivia@untitledui.com</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Location:</span>
                    <span className="text-sm">San Francisco, CA</span>
                </div>
            </div>
        </div>
    ),
};

/**
 * Team members list example.
 */
export const TeamMembers: Story = {
    render: () => (
        <div className="flex flex-col gap-4 p-6 border rounded-lg w-[400px]">
            <h3 className="text-lg font-semibold mb-2">Team Members</h3>

            <AvatarEX
                src="https://github.com/shadcn.png"

                label="Olivia Rhye"
                info="Product Designer"
                size="md"
            />

            <AvatarEX
                src="https://github.com/maxleiter.png"

                label="Max Leiter"
                info="Software Engineer"
                size="md"
            />

            <AvatarEX
                src="https://github.com/evilrabbit.png"

                label="Evil Rabbit"
                info="Frontend Developer"
                size="md"
            />

            <AvatarEX

                label="John Doe"
                info="Backend Developer"
                size="md"
            />
        </div>
    ),
};

/**
 * Compact sidebar user menu.
 */
export const SidebarUser: Story = {
    render: () => (
        <div className="flex flex-col gap-3 p-4 border rounded-lg w-[280px] bg-muted/30">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                Account
            </div>

            <AvatarEX
                src="https://github.com/shadcn.png"

                label="Olivia Rhye"
                info="olivia@untitledui.com"
                size="sm"
            />

            <div className="h-px bg-border"/>

            <button className="text-sm text-left hover:text-primary py-1">Settings</button>
            <button className="text-sm text-left hover:text-primary py-1">Profile</button>
            <button className="text-sm text-left hover:text-destructive py-1">Logout</button>
        </div>
    ),
};

/**
 * Multiple avatars without text (avatar group).
 */
export const AvatarGroup: Story = {
    render: () => (
        <div className="flex -space-x-4">
            <AvatarEX
                src="https://github.com/shadcn.png"
                size="md"
            />
            <AvatarEX
                src="https://github.com/maxleiter.png"
                size="md"
            />
            <AvatarEX
                src="https://github.com/evilrabbit.png"
                size="md"
            />
            <AvatarEX
                size="md"
            />
        </div>
    ),
};

/**
 * Custom styling with className prop.
 */
export const CustomStyling: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <AvatarEX
                size="2xl"
                className="border-2 border-primary shadow-lg"
            >
            </AvatarEX>
            <AvatarEX
                size="lg"
                className="bg-secondary/10 p-3 rounded-lg"
            />
        </div>
    ),
};
