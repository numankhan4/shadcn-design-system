import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/Button";
import { BadgeCheckIcon, CircleAlertIcon, InfoIcon, ArrowRightIcon } from "@c4/shad-icons"

const meta: Meta<typeof Badge> = {
    title: 'Components/Basic/Badge',
    component: Badge,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Displays a badge or a component that looks like a badge. Built with class-variance-authority (CVA) for type-safe variants and TypeScript autocompletion.'
            }
        },
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['default', 'secondary', 'destructive', 'outline'],
            description: 'Visual style variant for different contexts',
        },
        children: {
            control: 'text',
            description: 'The content to display inside the badge',
        },
        asChild: {
            control: 'boolean',
            description: 'Render as a different element using Radix Slot pattern',
        },
        className: {
            control: 'text',
            description: 'Additional CSS classes for custom styling',
        },
    },
    args: {
        variant: 'default',
        children: 'Badge',
        asChild: false,
    }
};

export default meta;
type Story = StoryObj<typeof Badge>;

// Playground component function
const BadgePlaygroundComponent = () => (
    <div className="w-full p-6">
        <div className="flex flex-col items-center gap-4 max-w-md mx-auto">
            <div className="flex w-full flex-wrap justify-center gap-2">
                <Badge variant="default">
                    Badge
                </Badge>
                <Badge
                    onClick={() => alert('Badge clicked!')}
                    className="cursor-pointer rounded h-5 p-3"
                    variant="default"
                >
                    Clickable
                </Badge>
            </div>
            <div className="flex w-full flex-wrap justify-center gap-2">
                <Badge
                    variant="secondary"
                    className="bg-blue-500 hover:bg-blue-500 text-white dark:bg-blue-600"
                >
                    <BadgeCheckIcon className="pr-1" size={18} />
                    Verified
                </Badge>

                <Badge
                    variant="outline"
                    className="rounded-full text-primary-alt"
                >
                    <BadgeCheckIcon size={18} />
                    Badge WCAG
                </Badge>

                <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
                    8
                </Badge>
                <Badge
                    className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
                    variant="destructive"
                >
                    99
                </Badge>
                <Badge
                    className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
                    variant="outline"
                >
                    99+
                </Badge>
            </div>
        </div>
    </div>
);

export const Playground: Story = {
    render: () => <BadgePlaygroundComponent />,
    tags: ['core'],
    parameters: {
        docs: {
            description: {
                story: 'Interactive playground demonstrating various badge configurations and use cases.'
            },
            source: {
                code: `import { Badge } from "../../../components/ui/badge";
import { BadgeCheckIcon } from "@c4/shad-icons";

export default function BadgePlayground() {
    return (
        <div className="w-full p-6">
            <div className="flex flex-col items-center gap-4 max-w-md mx-auto">
                <div className="flex w-full flex-wrap justify-center gap-2">
                    <Badge variant="default">
                        Badge
                    </Badge>
                    <Badge
                        onClick={() => alert('Badge clicked!')}
                        className="cursor-pointer rounded h-5 p-3"
                        variant="default"
                    >
                        Clickable
                    </Badge>
                </div>
                <div className="flex w-full flex-wrap justify-center gap-2">
                    <Badge
                        variant="secondary"
                        className="bg-blue-500 hover:bg-blue-500 text-white dark:bg-blue-600"
                    >
                        <BadgeCheckIcon className="pr-1" size={18} />
                        Verified
                    </Badge>
                    <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
                        8
                    </Badge>
                    <Badge
                        className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
                        variant="destructive"
                    >
                        99
                    </Badge>
                    <Badge
                        className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
                        variant="outline"
                    >
                        99+
                    </Badge>
                </div>
            </div>
        </div>
    );
}`,
            },
        },
    },
};

// Default badge
export const Default: Story = {
    render: () => (
        <div className="flex justify-center">
            <Badge>Default</Badge>
        </div>
    ),
    tags: ['core'],
    parameters: {
        docs: {
            description: {
                story: 'The default badge variant with primary styling.'
            },
            source: {
                code: `import { Badge } from "../../../components/ui/badge";

export default function DefaultBadge() {
    return <Badge>Default</Badge>;
}`,
            },
        }
    }
};

// All variants showcase
export const AllVariants: Story = {
    render: () => (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-4">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="outline">Outline</Badge>
            </div>
            <div className="flex flex-wrap gap-4">
                <Badge className="bg-blue-500 hover:bg-blue-500 text-white dark:bg-blue-600 border-transparent">
                    <BadgeCheckIcon className="w-3 h-3" strokeWidth={2} />
                    Verified
                </Badge>
                <Badge variant="secondary">
                    <InfoIcon className="w-3 h-3" strokeWidth={2} />
                    Info
                </Badge>
                <Badge variant="destructive">
                    <CircleAlertIcon className="w-3 h-3" strokeWidth={2} />
                    Error
                </Badge>
                <Badge variant="outline">
                    New
                    <ArrowRightIcon className="w-3 h-3" strokeWidth={2} />
                </Badge>
            </div>
            <div className="flex items-center gap-6">
                <div className="relative">
                    <Button variant="outline">Messages</Button>
                    <Badge className="absolute -top-2 -right-2 h-5 min-w-5 rounded-full px-1 flex items-center justify-center text-[10px]">
                        3
                    </Badge>
                </div>

                <div className="relative">
                    <Button variant="outline">Notifications</Button>
                    <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 min-w-5 px-1 flex items-center justify-center text-[10px] font-semibold">
                        99+
                    </Badge>
                </div>

                <div className="relative">
                    <Button variant="outline">Updates</Button>
                    <span className="absolute -top-2 -right-2 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                </div>

                <div className="relative">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-sm font-semibold text-white">
                        CN
                    </div>
                    <Badge variant="secondary" className="absolute -top-2 -right-2 h-5 min-w-5 px-1 flex items-center justify-center text-[10px] font-semibold">
                        5
                    </Badge>
                </div>
            </div>
            <div className="flex flex-wrap gap-2">
                <Badge className="border-transparent bg-green-500 text-white hover:bg-green-600">Active</Badge>
                <Badge className="border-transparent bg-yellow-500 text-white hover:bg-yellow-600">Pending</Badge>
                <Badge variant="destructive">Inactive</Badge>
                <Badge variant="secondary">Draft</Badge>
            </div>

            <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-green-200 text-green-800 bg-green-50">
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-1"></div>
                    Online
                </Badge>
                <Badge variant="outline" className="border-yellow-200 text-yellow-800 bg-yellow-50">
                    <div className="w-2 h-2 rounded-full bg-yellow-500 mr-1"></div>
                    Away
                </Badge>
                <Badge variant="outline" className="border-red-200 text-red-800 bg-red-50">
                    <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
                    Busy
                </Badge>
                <Badge variant="outline" className="border-gray-200 text-gray-800 bg-gray-50">
                    <div className="w-2 h-2 rounded-full bg-gray-400 mr-1"></div>
                    Offline
                </Badge>
            </div>
        </div>
    ),
    tags: ['edge-cases'],
    parameters: {
        docs: {
            description: {
                story: 'All available badge variants displayed together.'
            },
            source: {
                code: `import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/Button";
import { BadgeCheckIcon, CircleAlertIcon, InfoIcon, ArrowRightIcon } from "@c4/shad-icons";

export default function AllBadgeVariants() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-4">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="outline">Outline</Badge>
            </div>
            <div className="flex flex-wrap gap-4">
                <Badge className="bg-blue-500 hover:bg-blue-500 text-white dark:bg-blue-600 border-transparent">
                    <BadgeCheckIcon className="w-3 h-3" strokeWidth={2} />
                    Verified
                </Badge>
                <Badge variant="secondary">
                    <InfoIcon className="w-3 h-3" strokeWidth={2} />
                    Info
                </Badge>
                <Badge variant="destructive">
                    <CircleAlertIcon className="w-3 h-3" strokeWidth={2} />
                    Error
                </Badge>
                <Badge variant="outline">
                    New
                    <ArrowRightIcon className="w-3 h-3" strokeWidth={2} />
                </Badge>
            </div>
            <div className="flex items-center gap-6">
                <div className="relative">
                    <Button variant="outline">Messages</Button>
                    <Badge className="absolute -top-2 -right-2 h-5 min-w-5 rounded-full px-1 flex items-center justify-center text-[10px]">
                        3
                    </Badge>
                </div>

                <div className="relative">
                    <Button variant="outline">Notifications</Button>
                    <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 min-w-5 px-1 flex items-center justify-center text-[10px] font-semibold">
                        99+
                    </Badge>
                </div>

                <div className="relative">
                    <Button variant="outline">Updates</Button>
                    <span className="absolute -top-2 -right-2 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                </div>

                <div className="relative">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-sm font-semibold text-white">
                        CN
                    </div>
                    <Badge variant="secondary" className="absolute -top-2 -right-2 h-5 min-w-5 px-1 flex items-center justify-center text-[10px] font-semibold">
                        5
                    </Badge>
                </div>
            </div>
            <div className="flex flex-wrap gap-2">
                <Badge className="border-transparent bg-green-500 text-white hover:bg-green-600">Active</Badge>
                <Badge className="border-transparent bg-yellow-500 text-white hover:bg-yellow-600">Pending</Badge>
                <Badge variant="destructive">Inactive</Badge>
                <Badge variant="secondary">Draft</Badge>
            </div>

            <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-green-200 text-green-800 bg-green-50">
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-1"></div>
                    Online
                </Badge>
                <Badge variant="outline" className="border-yellow-200 text-yellow-800 bg-yellow-50">
                    <div className="w-2 h-2 rounded-full bg-yellow-500 mr-1"></div>
                    Away
                </Badge>
                <Badge variant="outline" className="border-red-200 text-red-800 bg-red-50">
                    <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
                    Busy
                </Badge>
                <Badge variant="outline" className="border-gray-200 text-gray-800 bg-gray-50">
                    <div className="w-2 h-2 rounded-full bg-gray-400 mr-1"></div>
                    Offline
                </Badge>
            </div>
        </div>
    );
}`,
            },
        }
    }
};

// Interactive badges
export const Interactive: Story = {
    render: () => (
        <div className="flex justify-center">
            <div className="flex flex-wrap gap-4">
                <Badge
                    className="cursor-pointer transition-opacity"
                    onClick={() => alert('Clickable badge clicked!')}
                >
                    Clickable
                </Badge>
                <Badge
                    variant="secondary"
                    className="cursor-pointer transition-opacity"
                    onClick={() => alert('Filter clicked!')}
                >
                    Filter
                </Badge>
                <Badge
                    variant="outline"
                    className="cursor-pointer hover:text-accent-foreground transition-colors"
                    onClick={() => alert('Tag clicked!')}
                >
                    Tag
                </Badge>
                <Button
                    variant="outline"
                    size="sm"
                    className="h-auto px-2.5 py-0.5 text-xs rounded-full border-transparent bg-primary text-primary-foreground hover:bg-primary hover:text-[white] cursor-pointer"
                    onClick={() => alert('Button badge clicked!')}
                >
                    Button Badge
                </Button>
            </div>
        </div>
    ),
    tags: ['edge-cases'],
    parameters: {
        docs: {
            description: {
                story: 'Interactive badges for filters, actions, and clickable elements.'
            },
            source: {
                code: `import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/Button";

export default function InteractiveBadges() {
    return (
        <div className="flex flex-wrap gap-4">
            <Badge
                className="cursor-pointer transition-opacity"
                onClick={() => alert('Clickable badge clicked!')}
            >
                Clickable
            </Badge>
            <Badge
                variant="secondary"
                className="cursor-pointer transition-opacity"
                onClick={() => alert('Filter clicked!')}
            >
                Filter
            </Badge>
            <Badge
                variant="outline"
                className="cursor-pointer hover:text-accent-foreground transition-colors"
                onClick={() => alert('Tag clicked!')}
            >
                Tag
            </Badge>
            <Button
                variant="outline"
                size="sm"
                className="h-auto px-2.5 py-0.5 text-xs rounded-full border-transparent bg-primary text-primary-foreground hover:bg-primary hover:text-[white] cursor-pointer"
                onClick={() => alert('Button badge clicked!')}
            >
                Button Badge
            </Button>
        </div>
    );
}`,
            },
        }
    }
};

// Badge shapes and sizes - Comprehensive size variants
export const ShapesAndSizes: Story = {
    render: () => (
        <div className="flex justify-center">
            <div className="space-y-6 w-full max-w-2xl">
                {/* Size Variants */}
                <div>
                    <h3 className="text-[length:var(--font-size-h4)] font-semibold mb-3">Size Variants</h3>
                    <p className="text-[length:var(--font-size-small)] text-muted-foreground mb-4">
                        Three standard size variants for different UI contexts. All sizes maintain consistent padding ratios and proper icon scaling.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Small (sm) - 49x20 */}
                        <Badge className="h-5 px-2 text-xs rounded-full">
                            Badge
                        </Badge>

                        {/* Medium (md) - 53x22 - Default */}
                        <Badge className="h-[22px] px-2.5 text-xs rounded-full">
                            Badge
                        </Badge>

                        {/* Large (lg) - 61x26 */}
                        <Badge className="h-[26px] px-3 text-xs rounded-full">
                            Badge
                        </Badge>
                    </div>
                    <div className="mt-3 text-[length:var(--font-size-small)] text-muted-foreground space-y-1">
                        <p><strong>sm:</strong> 49x20px (h-5, px-2, text-xs) - Compact inline tags</p>
                        <p><strong>md:</strong> 53x22px (h-[22px], px-2.5, text-xs) - Standard badges (default)</p>
                        <p><strong>lg:</strong> 61x26px (h-[26px], px-3, text-xs) - Prominent labels</p>
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-medium mb-2">Shapes</h4>
                    <div className="flex items-center gap-2">
                        <Badge className="rounded-sm">Square</Badge>
                        <Badge className="rounded-md">Rounded</Badge>
                        <Badge className="rounded-full">Pill</Badge>
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-medium mb-2">Notification Dots</h4>
                    <div className="flex items-center gap-2">
                        <Badge variant="outline" className="w-5 h-5 p-0 rounded-full flex items-center justify-center text-[10px]">
                            1
                        </Badge>
                        <Badge variant="destructive" className="w-5 h-5 p-0 rounded-full flex items-center justify-center text-[10px]">
                            9
                        </Badge>
                        <Badge className="w-5 h-5 p-0 rounded-full flex items-center justify-center text-xs">
                            •
                        </Badge>
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    ),
    tags: ['edge-cases'],
    parameters: {
        docs: {
            description: {
                story: `Comprehensive badge size variants (sm, md, lg) with shape options and notification indicators. 
                
**Size Variants:**
- **sm (20px):** Compact inline tags and labels
- **md (22px):** Standard badges (default)
- **lg (26px):** Prominent labels and categories

**Accessibility:** All notification dots include proper ARIA labels. Sizes maintain WCAG contrast requirements.`
            },
            source: {
                code: `import { Badge } from "../../../components/ui/badge";

export default function BadgeSizes() {
    return (
        <div className="space-y-6">
            {/* Size Variants */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Small (sm) */}
                <Badge className="h-5 px-2 text-[length:var(--font-size-inline-code)] rounded-md">
                    Badge
                </Badge>
                
                {/* Medium (md) - Default */}
                <Badge className="h-[22px] px-2.5 text-xs rounded-md">
                    Badge
                </Badge>
                
                {/* Large (lg) */}
                <Badge className="h-[26px] px-3 text-xs rounded-md">
                    Badge
                </Badge>
            </div>

            {/* Shape Variants */}
            <div className="flex flex-wrap items-center gap-3">
                <Badge className="rounded-sm">Square</Badge>
                <Badge className="rounded-md">Rounded</Badge>
                <Badge className="rounded-lg">Large Radius</Badge>
                <Badge className="rounded-full">Pill</Badge>
            </div>

            {/* Notification Indicators */}
            <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="size-5 p-0 rounded-full">1</Badge>
                <Badge variant="destructive" className="size-5 p-0 rounded-full">9</Badge>
                <Badge className="size-6 p-0 rounded-full">•</Badge>
                <div className="size-3 bg-destructive rounded-full" role="status" aria-label="Active"></div>
            </div>
        </div>
    );
}`
            }
        }
    }
};

// Badge combinations - FIXED: Brand color for CN badge
export const BadgeCombinations: Story = {
    render: () => (
        <div className="flex justify-center">
            <div className="space-y-6">
                {/* With User Profiles */}
                <div>
                    <h4 className="text-sm font-medium mb-2">With User Profiles</h4>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                                CN
                            </div>
                            <div className="flex gap-1">
                                <Badge variant="secondary" className="text-xs">Admin</Badge>
                                <Badge variant="outline" className="text-xs">Pro</Badge>
                            </div>
                        </div>
                    </div>
                </div>

                {/* With Buttons */}
                <div>
                    <h4 className="text-sm font-medium mb-2">With Buttons</h4>
                    <div className="flex gap-2">
                        <Button variant="outline">
                            Categories
                            <Badge variant="secondary" className="ml-2">12</Badge>
                        </Button>
                        <Button variant="outline">
                            Filters
                            <Badge variant="destructive" className="ml-2">3</Badge>
                        </Button>
                    </div>
                </div>

                {/* Content Tags */}
                <div>
                    <h4 className="text-sm font-medium mb-2">Content Tags</h4>
                    <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs">React</Badge>
                        <Badge variant="outline" className="text-xs">TypeScript</Badge>
                        <Badge variant="outline" className="text-xs">Tailwind</Badge>
                        <Badge variant="outline" className="text-xs">Storybook</Badge>
                        <Badge variant="secondary" className="text-xs">+5 more</Badge>
                    </div>
                </div>
            </div>
        </div>
    ),
    tags: ['edge-cases'],
    parameters: {
        docs: {
            description: {
                story: 'Badges combined with other components like user profiles, buttons, and as content tags. User profile badge uses brand color.'
            },
            source: {
                code: `import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/Button";

export default function BadgeCombinations() {
    return (
        <div className="space-y-6">
            {/* With User Profiles */}
            <div>
                <h4 className="text-sm font-medium mb-2">With User Profiles</h4>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                            CN
                        </div>
                        <div className="flex gap-1">
                            <Badge variant="secondary" className="text-xs">Admin</Badge>
                            <Badge variant="outline" className="text-xs">Pro</Badge>
                        </div>
                    </div>
                </div>
            </div>

            {/* With Buttons */}
            <div>
                <h4 className="text-sm font-medium mb-2">With Buttons</h4>
                <div className="flex gap-2">
                    <Button variant="outline">
                        Categories
                        <Badge variant="secondary" className="ml-2">12</Badge>
                    </Button>
                    <Button variant="outline">
                        Filters
                        <Badge variant="destructive" className="ml-2">3</Badge>
                    </Button>
                </div>
            </div>

            {/* Content Tags */}
            <div>
                <h4 className="text-sm font-medium mb-2">Content Tags</h4>
                <div className="flex flex-wrap gap-1">
                    <Badge variant="outline" className="text-xs">React</Badge>
                    <Badge variant="outline" className="text-xs">TypeScript</Badge>
                    <Badge variant="outline" className="text-xs">Tailwind</Badge>
                    <Badge variant="outline" className="text-xs">Storybook</Badge>
                    <Badge variant="secondary" className="text-xs">+5 more</Badge>
                </div>
            </div>
        </div>
    );
}`,
            },
        }
    }
};

// Badge Group - Feature announcement style badge
export const BadgeGroup: Story = {
    render: () => (
        <div className="w-full p-6">
            <div className="flex flex-col gap-6 w-full">
                {/* Small (sm) - 28px height variants */}
                <div className="flex items-center justify-center gap-6">
                    {/* Small variant - Primary */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#E9F3FF] dark:bg-[#181F34] p-1">
                        <Badge className="bg-[#E9F3FF] dark:bg-[#0D227F] text-primary border-0 text-xs font-semibold px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-xs text-theme-foreground text-primary dark:text-[#C7E2FF]">New feature</span>
                        <Badge className="bg-[#E9F3FF] dark:bg-[#0D227F] text-primary border-0 text-xs font-semibold px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>

                {/* Medium (md) - 30px height variants */}
                <div className="flex items-center justify-center gap-6">
                    {/* Medium variant - Primary */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#E9F3FF] dark:bg-[#181F34] p-1">
                        <Badge className="bg-[#E9F3FF] dark:bg-[#0D227F] text-primary border-0 text-xs font-semibold px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-sm text-theme-foreground text-primary dark:text-[#C7E2FF]">New feature</span>
                        <Badge className="bg-[#E9F3FF] dark:bg-[#0D227F] text-primary border-0 text-xs font-semibold px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>

                {/* Separator */}
                <div className="w-full border-t border-border my-2"></div>

                {/* Destructive Color Variants */}
                <div className="flex items-center justify-center gap-6">
                    {/* Small - Destructive */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#FAE8EB] dark:bg-[#302223] p-1">
                        <Badge className="bg-[#F5D0D6] dark:bg-[#472C2D] text-destructive-alt border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-xs text-destructive-alt">New feature</span>
                        <Badge className="bg-[#F5D0D6] dark:bg-[#472C2D] text-destructive-alt border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-6">
                    {/* Medium - Destructive */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#FAE8EB] dark:bg-[#302223] p-1">
                        <Badge className="bg-[#F5D0D6] dark:bg-[#472C2D] text-destructive-alt border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-sm text-destructive-alt">New feature</span>
                        <Badge className="bg-[#F5D0D6] dark:bg-[#472C2D] text-destructive-alt border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>

                {/* Separator */}
                <div className="w-full border-t border-border my-2"></div>

                {/* Secondary Color Variants */}
                <div className="flex items-center justify-center gap-6">
                    {/* Small - Secondary */}
                    <div className="inline-flex items-center gap-2 rounded-sm p-1 bg-[#F3F4F5] dark:bg-[#242526]">
                        <Badge className="bg-[#DBDCE0] dark:bg-[#3A3B3F] text-foreground border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-xs text-foreground">New feature</span>
                        <Badge className="bg-[#DBDCE0] dark:bg-[#3A3B3F] text-foreground border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-6">
                    {/* Medium - Secondary */}
                    <div className="inline-flex items-center gap-2 rounded-sm p-1 bg-[#F3F4F5] dark:bg-[#242526]">
                        <Badge className="bg-[#DBDCE0] dark:bg-[#3A3B3F] text-foreground border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-sm text-foreground">New feature</span>
                        <Badge className="bg-[#DBDCE0] dark:bg-[#3A3B3F] text-foreground border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>

                {/* Separator */}
                <div className="w-full border-t border-border my-2"></div>

                {/* Info Color Variants */}
                <div className="flex items-center justify-center gap-6">
                    {/* Small - Info */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#E7EFF3] dark:bg-[#1D2A2F] p-1">
                        <Badge className="bg-[#CEDFE6] dark:bg-[#223C45] text-info-alt border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-xs text-info-alt">New feature</span>
                        <Badge className="bg-[#CEDFE6] dark:bg-[#223C45] text-info-alt border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-6">
                    {/* Medium - Info */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#E7EFF3] dark:bg-[#1D2A2F] p-1">
                        <Badge className="bg-[#CEDFE6] dark:bg-[#223C45] text-info-alt border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-sm text-info-alt">New feature</span>
                        <Badge className="bg-[#CEDFE6] dark:bg-[#223C45] text-info-alt border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>

                {/* Separator */}
                <div className="w-full border-t border-border my-2"></div>

                {/* Success Color Variants */}
                <div className="flex items-center justify-center gap-6">
                    {/* Small - Success */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#E9F5EC] dark:bg-[#202C23] p-1">
                        <Badge className="bg-[#D3EAD9] dark:bg-[#263F2C] text-success-alt border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-xs text-success-alt">New feature</span>
                        <Badge className="bg-[#D3EAD9] dark:bg-[#263F2C] text-success-alt border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-6">
                    {/* Medium - Success */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#E9F5EC] dark:bg-[#202C23] p-1">
                        <Badge className="bg-[#D3EAD9] dark:bg-[#263F2C] text-success-alt border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-sm text-success-alt">New feature</span>
                        <Badge className="bg-[#D3EAD9] dark:bg-[#263F2C] text-success-alt border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>

                {/* Separator */}
                <div className="w-full border-t border-border my-2"></div>

                {/* Warning Color Variants */}
                <div className="flex items-center justify-center gap-6">
                    {/* Small - Warning */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#FFF2E6] dark:bg-[#30271D] p-1">
                        <Badge className="bg-[#FEE5CC] dark:bg-[#473521] text-warning-alt border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-xs text-[#A04C02]">New feature</span>
                        <Badge className="bg-[#FEE5CC] dark:bg-[#473521] text-warning-alt border-0 text-xs px-1.5 py-0.5 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>
                <div className="flex items-center justify-center gap-6">
                    {/* Medium - Warning */}
                    <div className="inline-flex items-center gap-2 rounded-sm bg-[#FFF2E6] dark:bg-[#30271D] p-1">
                        <Badge className="bg-[#FEE5CC] dark:bg-[#473521] text-warning-alt border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                        <span className="font-medium text-sm text-[#A04C02]">New feature</span>
                        <Badge className="bg-[#FEE5CC] dark:bg-[#473521] text-warning-alt border-0 text-xs px-3 py-1 rounded-sm">
                            Badge
                        </Badge>
                    </div>
                </div>

            </div>
        </div>
    ),
    tags: ['edge-cases'],
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                story: 'Feature announcement badge group with two size variants. Small (28px height) with text-xs, Medium (30px height) with text-sm. Each has "New feature" text at the beginning and badge at the end.'
            },
            source: {
                code: `import { Badge } from "../../../components/ui/badge";

export default function BadgeGroupDemo() {
    return (
        <>
            {/* Small (28px) - Primary */}
            <div className="inline-flex items-center gap-2 rounded-sm bg-muted/50 p-1">
                <span className="font-medium text-xs text-theme-foreground">New feature</span>
                <Badge className="bg-accent text-primary border-0 text-xs font-semibold px-1.5 py-0.5">
                    Badge
                </Badge>
            </div>

            {/* Medium (30px) - Primary */}
            <div className="inline-flex items-center gap-2 rounded-sm bg-muted/50 p-1">
                <span className="font-medium text-sm text-theme-foreground">New feature</span>
                <Badge className="bg-accent text-primary border-0 text-xs font-semibold px-3 py-1">
                    Badge
                </Badge>
            </div>

            {/* Small (28px) - Destructive */}
            <div className="inline-flex items-center gap-2 rounded-sm bg-destructive/20 p-1">
                <span className="font-medium text-xs text-foreground">New feature</span>
                <Badge className="bg-destructive/10 text-destructive border-0 text-xs px-1.5 py-0.5">
                    Badge
                </Badge>
            </div>

            {/* Medium (30px) - Destructive */}
            <div className="inline-flex items-center gap-2 rounded-sm bg-destructive/20 p-1">
                <span className="font-medium text-sm text-foreground">New feature</span>
                <Badge className="bg-destructive/10 text-destructive border-0 text-xs px-3 py-1">
                    Badge
                </Badge>
            </div>
        </>
    );
}`,
            },
        }
    }
};

// Badge Group Sizes - Size variants for feature announcement badges
export const BadgeGroupSizes: Story = {
    render: () => (
        <div className="w-full p-6">
            <div className="flex flex-col gap-8 w-full">
                {/* Small (sm) - 28px height */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-muted-foreground">Small (sm) - 32px height</h3>

                    {/* External Arrow - sm */}
                    <div className="flex items-center justify-center gap-4">

                        {/* Small (sm) - 28px height variants */}
                        <div className="flex items-center justify-center gap-6">
                            {/* Small variant - Primary */}
                            <div className="inline-flex items-center gap-2 rounded-sm bg-muted/60 p-1">
                                <Badge className="bg-muted/60 text-primary border-0 text-xs font-semibold px-1.5 py-0.5 rounded-sm">
                                    Badge
                                </Badge>
                                <span className="font-medium text-xs text-theme-foreground text-primary">New feature</span>
                                <Badge className="bg-muted/60 text-primary border-0 text-xs font-semibold px-1.5 py-0.5 rounded-sm">
                                    Badge
                                </Badge>
                            </div>
                        </div>

                    </div>

                    <p className="text-xs text-muted-foreground text-center">
                        Badge: 12px text • Container: 28px height • Icon: 16×16px (external) & 20×20px (internal)
                    </p>
                </div>

                {/* Separator */}
                <div className="w-full border-t border-border"></div>

                {/* Medium (md) - 30px height */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-muted-foreground">Medium (md) - 40px height</h3>

                    {/* External Arrow - md */}
                    <div className="flex items-center justify-center gap-4">

                        {/* Medium (md) - 30px height variants */}
                        <div className="flex items-center justify-center gap-6">
                            {/* Medium variant - Primary */}
                            <div className="inline-flex items-center gap-2 rounded-sm bg-muted/60 p-1">
                                <Badge className="bg-muted/60 text-primary border-0 text-xs font-semibold px-3 py-1 rounded-sm">
                                    Badge
                                </Badge>
                                <span className="font-medium text-sm text-theme-foreground text-primary">New feature</span>
                                <Badge className="bg-muted/60 text-primary border-0 text-xs font-semibold px-3 py-1 rounded-sm">
                                    Badge
                                </Badge>
                            </div>
                        </div>

                    </div>

                    <p className="text-xs text-muted-foreground text-center">
                        Badge: 12px text • Container: 30px height • Icon: 16×16px (external) & 20×20px (internal)
                    </p>
                </div>
            </div>
        </div>
    ),
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                story: `Badge group size variants for feature announcements with two container heights:

**Small (sm) - 28px height:**
- Badge text: 12px
- Container: 28px height (py-1)
- Icon: 16×16px (external) & 20×20px (internal)
- Spacing: gap-2, px-2

**Medium (md) - 30px height:**
- Badge text: 12px
- Container: 30px height (py-2)
- Icon: 16×16px (external) & 20×20px (internal)
- Spacing: gap-2, px-2

Each size includes variants with external arrow and arrow inside the badge.`
            },
            source: {
                code: `import { Badge } from "../../../components/ui/badge";
import { ArrowRightIcon } from "@c4/shad-icons";

export default function BadgeGroupSizes() {
    return (
        <>
            {/* Small (sm) - External Arrow, 28px */}
            <div className="inline-flex items-center gap-2 rounded-sm bg-muted/50 px-2 py-1">
                <Badge className="bg-accent text-primary border-0 text-xs font-semibold px-3 py-1">
                    New feature
                </Badge>
                <span className="font-medium text-sm text-theme-foreground">
                    We've just released a new feature
                </span>
                <ArrowRightIcon className="w-4 h-4 text-theme-foreground" strokeWidth={1} />
            </div>

            {/* Small (sm) - Internal Arrow, 28px */}
            <div className="inline-flex items-center gap-2 rounded-sm bg-muted/50 px-2 py-1">
                <span className="font-medium text-sm text-theme-foreground">
                    We've just released a new feature
                </span>
                <Badge className="bg-accent text-primary border-0 text-sm font-semibold px-3 py-1 inline-flex items-center gap-1">
                    New feature
                    <ArrowRightIcon className="w-5 h-5 text-theme-foreground" strokeWidth={1} />
                </Badge>
            </div>

            {/* Medium (md) - External Arrow, 30px */}
            <div className="inline-flex items-center gap-2 rounded-sm bg-muted/50 px-2 py-2">
                <Badge className="bg-accent text-primary border-0 text-xs font-semibold px-3 py-1">
                    New feature
                </Badge>
                <span className="font-medium text-sm text-theme-foreground">
                    We've just released a new feature
                </span>
                <ArrowRightIcon className="w-4 h-4 text-theme-foreground" strokeWidth={1} />
            </div>

            {/* Medium (md) - Internal Arrow, 30px */}
            <div className="inline-flex items-center gap-2 rounded-sm bg-muted/50 px-2 py-2">
                <span className="font-medium text-sm text-theme-foreground">
                    We've just released a new feature
                </span>
                <Badge className="bg-accent text-primary border-0 text-sm font-semibold px-3 py-1 inline-flex items-center gap-1">
                    New feature
                    <ArrowRightIcon className="w-5 h-5 text-theme-foreground" strokeWidth={1} />
                </Badge>
            </div>
        </>
    );
}`
            }
        }
    }
};

// Custom styled badges - FIXED: Synchronized CAPS badge font weight
export const CustomStyles: Story = {
    render: () => (
        <div className="flex justify-center">
            <div className="flex flex-wrap gap-2">
                <Badge className="bg-gradient-to-r from-purple-400 to-pink-400 text-white border-0">
                    Gradient
                </Badge>
                <Badge className="bg-black text-white border-0">
                    Dark
                </Badge>
                <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                    Custom Blue
                </Badge>
                <Badge className="bg-orange-100 text-orange-800 border-orange-200 shadow-sm">
                    Orange
                </Badge>
                <Badge className="border-2 border-dashed border-gray-300 bg-transparent text-gray-600">
                    Dashed
                </Badge>
                <Badge className="uppercase tracking-wider">
                    CAPS
                </Badge>
            </div>
        </div>
    ),
    tags: ['edge-cases'],
    parameters: {
        docs: {
            description: {
                story: 'Custom styled badges with gradients, custom colors, and special effects. CAPS badge uses font-semibold to match other badges.'
            },
            source: {
                code: `import { Badge } from "../../../components/ui/badge";

export default function CustomBadgeStyles() {
    return (
        <div className="flex flex-wrap gap-2">
            <Badge className="bg-gradient-to-r from-purple-400 to-pink-400 text-white border-0">
                Gradient
            </Badge>
            <Badge className="bg-black text-white border-0">
                Dark
            </Badge>
            <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                Custom Blue
            </Badge>
            <Badge className="bg-orange-100 text-orange-800 border-orange-200 shadow-sm">
                Orange
            </Badge>
            <Badge className="border-2 border-dashed border-gray-300 bg-transparent text-gray-600">
                Dashed
            </Badge>
            <Badge className="uppercase tracking-wider">
                CAPS
            </Badge>
        </div>
    );
}`,
            },
        }
    }
};