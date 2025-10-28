import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/Button";
import { BadgeCheckIcon } from "@c4/icons/lucide-icon"

interface BadgePlaygroundProps {
    children: string;
    variant: 'default' | 'secondary' | 'destructive' | 'outline';
    showIcon: boolean;
    iconPosition: 'left' | 'right';
    isClickable: boolean;
    asButton: boolean;
    notificationCount: string;
    showNotificationDot: boolean;
    customClass: string;
}

const meta: Meta<BadgePlaygroundProps> = {
    title: 'Components/Basic/Badge',
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Displays a badge or a component that looks like a badge. Built with class-variance-authority (CVA) for type-safe variants and TypeScript autocompletion.'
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
        children: {
            control: 'text',
            description: 'Badge content (text, icons, or both)',
            name: 'Content',
        },
        variant: {
            control: { type: 'select' },
            options: ['default', 'secondary', 'destructive', 'outline'],
            description: 'Visual style variant for different contexts',
            name: 'Variant',
        },
        showIcon: {
            control: 'boolean',
            description: 'Show icon in badge',
            name: 'Show Icon',
        },
        asButton: {
            control: 'boolean',
            description: 'Render as button element',
            name: 'As Button',
        },
        notificationCount: {
            control: 'text',
            description: 'Notification count for demonstration',
            name: 'Notification Count',
        },
        
    },
    args: {
        children: 'Badge',
        variant: 'default',
        showIcon: false,
        asButton: false,
        notificationCount: '99+',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    render: (args) => {
        return (
            <div className="w-full p-6">
                <div className="flex flex-col items-center gap-4 max-w-md mx-auto">
                    <div className="flex w-full flex-wrap justify-center gap-2">
                        {
                            args?.asButton ?
                                <Badge
                                    onClick={() => alert('Badge clicked!')}
                                    role={"button"}
                                    className='cursor-pointer rounded h-5 p-3'
                                    variant={args?.variant}
                                >
                                    {args?.children}
                                </Badge>
                                : <Badge
                                    variant={args?.variant}
                                >
                                    {args?.children}
                                </Badge>
                        }
                    </div>
                    <div className="flex w-full flex-wrap justify-center gap-2">
                        {
                            args.showIcon &&
                            <Badge
                                variant="secondary"
                                className="bg-blue-500 hover:bg-blue-500 text-white dark:bg-blue-600"
                            >
                                <BadgeCheckIcon className='pr-1' size={18} />
                                Verified
                            </Badge>
                        }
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
                            {args.notificationCount}
                        </Badge>
                    </div>
                </div>
            </div>
        );
    },
};

// Default badge
export const Default: Story = {
    render: () => <Badge>Default</Badge>,
    parameters: {
        docs: {
            description: {
                story: 'The default badge variant with primary styling.'
            }
        }
    }
};

// Secondary badge
export const Secondary: Story = {
    render: () => <Badge variant="secondary">Secondary</Badge>,
    parameters: {
        docs: {
            description: {
                story: 'Secondary badge variant with muted styling for neutral information.'
            }
        }
    }
};

// Destructive badge
export const Destructive: Story = {
    render: () => <Badge variant="destructive">Destructive</Badge>,
    parameters: {
        docs: {
            description: {
                story: 'Destructive badge variant for errors, warnings, and urgent states.'
            }
        }
    }
};

// Outline badge
export const Outline: Story = {
    render: () => <Badge variant="outline">Outline</Badge>,
    parameters: {
        docs: {
            description: {
                story: 'Outline badge variant with border only styling for subtle tags and filters.'
            }
        }
    }
};

// All variants showcase
export const AllVariants: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'All available badge variants displayed together.'
            }
        }
    }
};

// Badge with icons
export const WithIcons: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2">
            <Badge>
                <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Verified
            </Badge>
            <Badge variant="secondary">
                <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Info
            </Badge>
            <Badge variant="destructive">
                <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Error
            </Badge>
            <Badge variant="outline">
                New
                <svg className="w-3 h-3 ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Badges with icons for clearer communication. Icons automatically scale with text.'
            }
        }
    }
};

// Interactive badges
export const Interactive: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2">
            <Badge
                className="cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => alert('Clickable badge clicked!')}
                role="button"
                tabIndex={0}
            >
                Clickable
            </Badge>
            <Badge
                variant="secondary"
                className="cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => alert('Filter clicked!')}
                role="button"
                tabIndex={0}
            >
                Filter
            </Badge>
            <Badge
                variant="outline"
                className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                onClick={() => alert('Tag clicked!')}
                role="button"
                tabIndex={0}
            >
                Tag
            </Badge>
            <Button
                variant="outline"
                size="sm"
                className="h-auto px-2.5 py-0.5 text-xs rounded-full border-transparent bg-primary text-primary-foreground hover:bg-primary/80"
                onClick={() => alert('Button badge clicked!')}
            >
                Button Badge
            </Button>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Interactive badges for filters, actions, and clickable elements.'
            }
        }
    }
};

// Notification badges
export const NotificationBadges: Story = {
    render: () => (
        <div className="flex items-center gap-6">
            <div className="relative">
                <Button variant="outline">Messages</Button>
                <Badge className="absolute -top-2 -right-2 h-4 min-w-4 rounded-full px-1 flex items-center justify-center text-[10px]">
                    3
                </Badge>
            </div>

            <div className="relative">
                <Button variant="outline">Notifications</Button>
                <Badge variant="destructive" className="absolute -top-2 -right-2 min-w-[1.5rem] h-5 px-1 flex items-center justify-center text-xs font-semibold">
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
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-sm font-medium text-slate-700">
                    CN
                </div>
                <Badge variant="secondary" className="absolute -top-2 -right-2 min-w-[1.25rem] h-5 px-1 flex items-center justify-center text-xs font-semibold">
                    5
                </Badge>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Notification badges and dots for showing counts and alerts on other components.'
            }
        }
    }
};

// Badge shapes and sizes
export const ShapesAndSizes: Story = {
    render: () => (
        <div className="space-y-4">
            <div>
                <h4 className="text-sm font-medium mb-2">Sizes</h4>
                <div className="flex items-center gap-2">
                    <Badge className="text-xs px-2 py-0.5">Small</Badge>
                    <Badge className="text-xs px-2.5 py-0.5">Default</Badge>
                    <Badge className="text-sm px-3 py-1">Large</Badge>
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
                    <Badge variant="outline" className="w-5 h-5 p-0 rounded-full flex items-center justify-center text-xs">
                        1
                    </Badge>
                    <Badge variant="destructive" className="w-5 h-5 p-0 rounded-full flex items-center justify-center text-xs">
                        9
                    </Badge>
                    <Badge className="w-4 h-4 p-0 rounded-full flex items-center justify-center text-xs leading-none">
                        •
                    </Badge>
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Different badge shapes, sizes, and notification dots.'
            }
        }
    }
};

// Status badges
export const StatusBadges: Story = {
    render: () => (
        <div className="space-y-4">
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
    parameters: {
        docs: {
            description: {
                story: 'Status badges with custom colors and status indicators.'
            }
        }
    }
};

// Badge combinations
export const BadgeCombinations: Story = {
    render: () => (
        <div className="space-y-6">
            {/* With User Profiles */}
            <div>
                <h4 className="text-sm font-medium mb-2">With User Profiles</h4>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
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
    ),
    parameters: {
        docs: {
            description: {
                story: 'Badges combined with other components like user profiles, buttons, and as content tags.'
            }
        }
    }
};

// Custom styled badges
export const CustomStyles: Story = {
    render: () => (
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
            <Badge className="uppercase tracking-wider font-bold text-xs">
                CAPS
            </Badge>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Custom styled badges with gradients, custom colors, and special effects.'
            }
        }
    }
};