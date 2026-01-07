/**
 * Avatar Pro Component Stories
 *
 * Enhanced Avatar component with size variants and flexible positioning options.
 * Supports both convenience pattern (single component) and composite pattern (granular control).
 *
 * Features Covered:
 * - Size variants (xs, sm, md, lg, xl, 2xl) with proportional scaling
 * - Position options: left, right, top, bottom for label/description placement
 * - Alignment control: start, center, end within each position
 * - Gap sizes: none, sm, md, lg for flexible spacing
 * - Variant styles: default, square, rounded
 * - Error state handling
 * - Composite pattern with AvatarProGroup, AvatarProLabel, AvatarProDescription
 *
 * Controls Available:
 * - size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 * - variant: 'default' | 'square' | 'rounded'
 * - position: 'left' | 'right' | 'top' | 'bottom'
 * - align: 'start' | 'center' | 'end'
 * - gap: 'none' | 'sm' | 'md' | 'lg'
 */

import type {Meta, StoryObj} from '@storybook/react-vite';
import {
    AvatarPro,
    AvatarProGroup,
    AvatarProLabel,
    AvatarProDescription
} from '../../../../components/variants/avatar/avatar-pro';
import {Tooltip, TooltipContent, TooltipTrigger} from '@c4/reactui/components/ui/tooltip';
import {Badge} from '@c4/reactui/components/ui/badge';
import {Button} from '@c4/reactui/components/ui/Button';
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from '@c4/reactui/components/ui/dropdown-menu';
import {HomeIcon, CheckIcon, PlusCircleIcon, BadgeCheckIcon, PlusIcon, Clock, Send} from '@c4/shad-icons';

interface AvatarProStoryProps {
    src?: string;
    fallback: string;
    label?: string;
    description?: string;
    size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    shape: 'circle' | 'rounded' | 'square';
    position: 'left' | 'right' | 'top' | 'bottom';
    align: 'start' | 'center' | 'end';
    gap: 'none' | 'sm' | 'md' | 'lg';
    error?: string;
}

const meta: Meta<AvatarProStoryProps> = {
    title: 'Components/Variants/Avatar Pro',
    component: AvatarPro,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Enhanced Avatar component with size variants and flexible positioning. Supports both convenience pattern (single component) and composite pattern (granular control with AvatarProGroup, AvatarProLabel, AvatarProDescription) for maximum flexibility in UI layouts.'
            }
        }
    },
    tags: ['autodocs'],
    args: {
        fallback: 'AP',
        size: 'md',
        shape: 'circle',
        position: 'right',
        align: 'center',
        gap: 'md',
    },
    argTypes: {
        size: {
            control: {type: 'select'},
            options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
            description: 'Avatar size affecting all proportions (xs: size-6, sm: size-8, md: size-10, lg: size-12, xl: size-16, 2xl: size-20)',
            table: {
                type: {summary: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'"},
                defaultValue: {summary: "'md'"}
            }
        },
        shape: {
            control: {type: 'select'},
            options: ['circle', 'rounded', 'square'],
            description: 'Avatar border-radius style: circle (rounded-full), rounded (rounded-lg), or square (rounded-none)',
            table: {
                type: {summary: "'circle' | 'rounded' | 'square'"},
                defaultValue: {summary: "'circle'"}
            }
        },
        position: {
            control: {type: 'select'},
            options: ['left', 'right', 'top', 'bottom'],
            description: 'Position of label/description relative to avatar',
            table: {
                type: {summary: "'left' | 'right' | 'top' | 'bottom'"},
                defaultValue: {summary: "'right'"}
            }
        },
        align: {
            control: {type: 'select'},
            options: ['start', 'center', 'end'],
            description: 'Vertical/horizontal alignment of content within the chosen position',
            table: {
                type: {summary: "'start' | 'center' | 'end'"},
                defaultValue: {summary: "'center'"}
            }
        },
        gap: {
            control: {type: 'select'},
            options: ['none', 'sm', 'md', 'lg'],
            description: 'Spacing between avatar and text content (none: gap-0, sm: gap-2, md: gap-3, lg: gap-4)',
            table: {
                type: {summary: "'none' | 'sm' | 'md' | 'lg'"},
                defaultValue: {summary: "'md'"}
            }
        },
        src: {
            control: 'text',
            description: 'Image URL for avatar. When provided, displays image instead of fallback',
            table: {
                type: {summary: "string"},
                defaultValue: {summary: "undefined"}
            }
        },
        fallback: {
            control: 'text',
            description: 'Fallback text when image fails or is not provided (typically initials)',
            table: {
                type: {summary: "string"},
                defaultValue: {summary: "'?'"}
            }
        },
        label: {
            control: 'text',
            description: 'Primary label text displayed next to or around avatar',
            table: {
                type: {summary: "string"},
                defaultValue: {summary: "undefined"}
            }
        },
        description: {
            control: 'text',
            description: 'Secondary description text displayed below label',
            table: {
                type: {summary: "string"},
                defaultValue: {summary: "undefined"}
            }
        },
        error: {
            control: 'text',
            description: 'Error message to display, adds error styling and aria attributes',
            table: {
                type: {summary: "string"},
                defaultValue: {summary: "undefined"}
            }
        },
    },
    decorators: [
        (Story) => (
            <div style={{padding: '2rem', maxWidth: '1000px'}}>
                <Story/>
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Interactive Playground
export const Playground: Story = {
    render: (args) => (
        <div className="space-y-6">
            <div>
                <h3 className="text-xl font-semibold mb-2">Avatar Pro Playground</h3>
                <p className="text-sm text-muted-foreground mb-4">
                    Experiment with different configurations using the controls below.
                </p>
            </div>

            <div className="flex items-center justify-center p-8 border rounded-lg bg-muted/20">
                <AvatarPro
                    src={args.src || 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png'}
                    alt="Jane Doe"
                    fallback={args.fallback}
                    label={args.label || 'Jane Doe'}
                    description={args.description || 'Product Manager'}
                    size={args.size}
                    shape={args.shape}
                    position={args.position}
                    align={args.align}
                    gap={args.gap}
                    error={args.error}
                />
            </div>

            <div className="text-sm border rounded-lg p-4 bg-muted/30">
                <p className="font-semibold mb-3">Current Configuration:</p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                    <div><span className="text-muted-foreground">Size:</span> <span className="font-medium text-foreground">{args.size}</span></div>
                    <div><span className="text-muted-foreground">Shape:</span> <span className="font-medium text-foreground">{args.shape}</span></div>
                    <div><span className="text-muted-foreground">Position:</span> <span className="font-medium text-foreground">{args.position}</span></div>
                    <div><span className="text-muted-foreground">Align:</span> <span className="font-medium text-foreground">{args.align}</span></div>
                    <div><span className="text-muted-foreground">Gap:</span> <span className="font-medium text-foreground">{args.gap}</span></div>
                    {args.error && <div className="col-span-2"><span className="text-muted-foreground">Error:</span> <span className="font-medium text-destructive">{args.error}</span></div>}
                </div>
            </div>
        </div>
    ),
    args: {
        src: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png',
        label: 'Jane Doe',
        description: 'Product Manager',
    },
    parameters: {
        docs: {
            description: {
                story: 'Interactive playground to experiment with all AvatarPro features. Adjust controls to see real-time updates.'
            },
            source: {
                code: `import { AvatarPro } from '@c4/reactui';

function App() {
  return (
    <AvatarPro
      src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
      fallback="JD"
      label="Jane Doe"
      description="Product Manager"
      size="md"
      shape="circle"
      position="right"
      align="center"
      gap="md"
    />
  );
}`,
            },
        },
    },
};

// Default example
export const Default: Story = {
    args: {
        src: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png',
        label: 'John Doe',
        alt: "John Doe",
        description: 'Software Engineer',
        size: 'md',
        shape: 'circle',
        position: 'right',
        align: 'center',
        gap: 'md',
    },
    parameters: {
        docs: {
            source: {
                code: `import { AvatarPro } from '@c4/reactui';

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  fallback="JD"
  label="John Doe"
  description="Software Engineer"
  size="md"
  shape="circle"
  position="right"
  align="center"
  gap="md"
/>`,
            },
            description: {
                story: 'Default avatar with label and description using right positioning.'
            }
        }
    }
};

export const BasicAvatar: Story = {
    render: () => (
        <AvatarPro
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            fallback="HR"
        />
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Basic avatar with image and fallback. Demonstrates AvatarPro as a drop-in replacement for the base Avatar component.'
            },
            source: {
                code: `import { AvatarPro } from '@c4/reactui'

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  alt="Hallie Richards"
  fallback="HR"
/>`
            }
        }
    }
}

export const RingAvatar: Story = {
    render: () => (
        <AvatarPro
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            fallback="HR"
            className="ring-ring ring-2"
        />
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar with ring styling applied via className. Demonstrates that AvatarPro fully supports ring and outline patterns.'
            },
            source: {
                code: `import { AvatarPro } from '@c4/reactui'

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  alt="Hallie Richards"
  fallback="HR"
  className="ring-ring ring-2"
/>`
            }
        }
    }
}

export const RoundedAvatar: Story = {
    render: () => (
        <AvatarPro
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            fallback="HR"
            shape="rounded"
        />
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar with rounded corners. Demonstrates the rounded shape variant using AvatarPro.'
            },
            source: {
                code: `import { AvatarPro } from '@c4/reactui'

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  alt="Hallie Richards"
  fallback="HR"
  shape="rounded"
/>`
            }
        }
    }
}

export const SizedAvatar: Story = {
    render: () => (
        <AvatarPro
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png"
            alt="Hallie Richards"
            fallback="HR"
            size="lg"
        />
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar with explicit size control. Demonstrates the size="lg" variant which maps to Tailwind size-12.'
            },
            source: {
                code: `import { AvatarPro } from '@c4/reactui'

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  alt="Hallie Richards"
  fallback="HR"
  size="lg"
/>`
            }
        }
    }
}

export const FallbackOnlyAvatar: Story = {
    render: () => (
        <AvatarPro
            fallback="HR"
            alt=""
        />
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar rendered with fallback initials only. Demonstrates AvatarPro behavior when no image source is provided.'
            },
            source: {
                code: `import { AvatarPro } from '@c4/reactui'

<AvatarPro fallback="HR" />
`
            }
        }
    }
}

export const AvatarIcon: Story = {
    render: () => (
        <AvatarPro
            fallbackContent={
                <div
                    className="flex size-full items-center justify-center rounded-full bg-indigo-500/10 text-indigo-500">
                    <HomeIcon className="size-4"/>
                </div>
            }
            alt=""
        />
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar with icon-based fallback and custom background color.'
            }
        }
    }
}


export const StatusDots: Story = {
    render: () => (
        <div className="flex gap-6">
            <AvatarPro
                src={'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png'}
                alt="User avatar"
            >
                <span
                    className="border-background  absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 bg-green-500"/>
            </AvatarPro>

            <AvatarPro
                src={'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png'}
                alt="User avatar"
            >
                <span
                    className="border-background  absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 bg-amber-500"/>
            </AvatarPro>

            <AvatarPro
                src={'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png'}
                alt="User avatar"
            >
                <span
                    className="border-background  absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 bg-destructive"/>
            </AvatarPro>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Status indicators using composition. Online, Away, and Busy states implemented as overlays.'
            }
        }
    }
};

export const StatusRingWithCheck: Story = {
    render: () => (
        <AvatarPro
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            fallback="HR"
            className="ring-offset-background ring-2 ring-green-600 ring-offset-2 dark:ring-green-400"
        >
      <span
          className="absolute -right-1.5 -bottom-1.5 inline-flex size-4 items-center justify-center rounded-full bg-green-600 dark:bg-green-400">
        <CheckIcon className="size-3 text-white"/>
      </span>
        </AvatarPro>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar with success ring and verified check indicator. Demonstrates ring styling via className and status indicator via composition.'
            },
            source: {
                code: `import { CheckIcon } from 'lucide-react'
import { AvatarPro } from '@c4/reactui'

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  fallback="HR"
  className="ring-offset-background ring-2 ring-green-600 ring-offset-2 dark:ring-green-400"
>
  <span className="absolute -right-1.5 -bottom-1.5 inline-flex size-4 items-center justify-center rounded-full bg-green-600 dark:bg-green-400">
    <CheckIcon className="size-3 text-white" />
  </span>
</AvatarPro>`
            }
        }
    }
}

export const AvatarStatusAway: Story = {
    render: () => (
        <AvatarPro
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            fallback="HR"
            shape="rounded"
        >
      <span
          className="border-background absolute -top-1.5 -right-1.5 size-3 rounded-full border-2 bg-amber-600 dark:bg-amber-400">
        <span className="sr-only">Away</span>
      </span>
        </AvatarPro>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar with rounded shape and away status indicator. Status dot is rendered as an overlay using composition.'
            },
            source: {
                code: `import { AvatarPro } from '@c4/reactui'

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  alt="Hallie Richards"
  fallback="HR"
  shape="rounded"
>
  <span className="border-background absolute -top-1.5 -right-1.5 size-3 rounded-full border-2 bg-amber-600 dark:bg-amber-400">
    <span className="sr-only">Away</span>
  </span>
</AvatarPro>`
            }
        }
    }
}

export const AvatarPlus: Story = {
    render: () => (
        <AvatarPro
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            fallback="HR"
            size="md" // size-10
        >
            <button
                className="focus-visible:ring-ring/50 absolute -right-1 -bottom-1 inline-flex cursor-pointer items-center justify-center rounded-full focus-visible:ring-[3px] focus-visible:outline-none"
            >
                <PlusCircleIcon className="size-5 fill-slate-400 text-background"/>
                <span className="sr-only">Add</span>
            </button>
        </AvatarPro>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar with add/plus action. Demonstrates interactive overlay using composition and proper focus-visible handling.'
            },
            source: {
                code: `import { PlusCircleIcon } from 'lucide-react'
import { AvatarPro } from '@c4/reactui'

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  alt="Hallie Richards"
  fallback="HR"
  size="md"
>
  <button
    className="focus-visible:ring-ring/50 absolute -right-1 -bottom-1 inline-flex items-center justify-center rounded-full focus-visible:ring-[3px] focus-visible:outline-none"
  >
    <PlusCircleIcon className="size-5 fill-slate-400 text-background" />
    <span className="sr-only">Add</span>
  </button>
</AvatarPro>`
            }
        }
    }
}


export const AvatarNotificationBadge: Story = {
    render: () => (
        <AvatarPro
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            fallback="HR"
            size="md"      // size-10
            shape="rounded"
        >
            <Badge variant={'default'} className="absolute -top-2.5 -right-2.5 h-5 min-w-5 px-1 tabular-nums rounded-full">
                8
            </Badge>
        </AvatarPro>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar with notification badge. Demonstrates numeric badge overlay using composition.'
            },
            source: {
                code: `import { Badge } from '../../../../components'
import { AvatarPro } from '@c4/reactui'

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  alt="Hallie Richards"
  fallback="HR"
  size="md"
  shape="rounded"
>
  <Badge className="absolute -top-2.5 -right-2.5 h-5 min-w-5 bg-indigo-500 px-1 tabular-nums">
    8
  </Badge>
</AvatarPro>`
            }
        }
    }
}

export const AvatarVerified: Story = {
    render: () => (
        <AvatarPro
            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
            alt="Hallie Richards"
            fallback="HR"
            size="md" // size-10
        >
      <span className="absolute -top-1.5 -right-1.5">
        <span className="sr-only">Verified</span>
        <BadgeCheckIcon className="size-5 fill-sky-500 text-background"/>
      </span>
        </AvatarPro>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar with verified indicator. Demonstrates verification badge overlay using composition.'
            },
            source: {
                code: `import { BadgeCheckIcon } from 'lucide-react'
import { AvatarPro } from '@c4/reactui'

<AvatarPro
  src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
  alt="Hallie Richards"
  fallback="HR"
  size="md"
>
  <span className="absolute -top-1.5 -right-1.5">
    <span className="sr-only">Verified</span>
    <BadgeCheckIcon className="size-5 fill-sky-500 text-background" />
  </span>
</AvatarPro>`
            }
        }
    }
}

const avatars = [
    {
        src: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png',
        fallback: 'OS',
        name: 'Olivia Sparks'
    },
    {
        src: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png',
        fallback: 'HL',
        name: 'Howard Lloyd'
    },
    {
        src: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png',
        fallback: 'HR',
        name: 'Hallie Richards'
    },
    {
        src: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-16.png',
        fallback: 'JW',
        name: 'Jenny Wilson'
    },
    {
        src: 'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png',
        fallback: 'JW',
        name: 'Azam Gee'
    }
]

export const AvatarGroup: Story = {
    render: () => (
        <div className="flex -space-x-2">
            {avatars.map((avatar, index) => (
                <AvatarPro
                    key={index}
                    src={avatar.src}
                    alt={avatar.name}
                    fallback={avatar.fallback}
                    className="ring-background ring-2"
                />
            ))}
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar group with overlapping avatars. Demonstrates stacking via layout utilities and individual avatar styling.'
            },
            source: {
                code: `const avatars = [
  { src: '...', fallback: 'OS', name: 'Olivia Sparks' },
  { src: '...', fallback: 'HL', name: 'Howard Lloyd' },
  { src: '...', fallback: 'HR', name: 'Hallie Richards' },
  { src: '...', fallback: 'JW', name: 'Jenny Wilson' }
]

<div className="flex -space-x-2">
  {avatars.map((avatar, index) => (
    <AvatarPro
      key={index}
      src={avatar.src}
      alt={avatar.name}
      fallback={avatar.fallback}
      className="ring-background ring-2"
    />
  ))}
</div>`
            }
        }
    }
}

export const AvatarGroupSize: Story = {
    render: () => (
        <div className="flex -space-x-2">
            {avatars.map((avatar, index) => (
                <AvatarPro
                    key={index}
                    src={avatar.src}
                    alt={avatar.name}
                    fallback={avatar.fallback}
                    size="lg"              // size-12
                    className="ring-background ring-2"
                />
            ))}
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar group with larger avatar size. Demonstrates size scaling within an overlapping group.'
            },
            source: {
                code: `const avatars = [
  { src: '...', fallback: 'OS', name: 'Olivia Sparks' },
  { src: '...', fallback: 'HL', name: 'Howard Lloyd' },
  { src: '...', fallback: 'HR', name: 'Hallie Richards' },
  { src: '...', fallback: 'JW', name: 'Jenny Wilson' }
]

<div className="flex -space-x-2">
  {avatars.map((avatar, index) => (
    <AvatarPro
      key={index}
      src={avatar.src}
      alt={avatar.name}
      fallback={avatar.fallback}
      size="lg"
      className="ring-background ring-2"
    />
  ))}
</div>`
            }
        }
    }
}

export const AvatarGroupTooltip: Story = {
    render: () => (
        <div className="flex -space-x-2">
            {avatars.map((avatar, index) => (
                <Tooltip key={index}>
                    <TooltipTrigger asChild>
                        <div className="relative w-fit">
                            <AvatarPro
                                src={avatar.src}
                                alt={avatar.name}
                                fallback={avatar.fallback}
                                className="ring-background ring-2 transition-all duration-300 ease-in-out hover:z-1 hover:-translate-y-1 hover:shadow-md"
                            />
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>{avatar.name}</TooltipContent>
                </Tooltip>
            ))}
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar group with tooltips. Demonstrates hover interactions, stacking behavior, and tooltip integration using AvatarPro.'
            },
            source: {
                code: `import { Tooltip, TooltipContent, TooltipTrigger } from '@c4/reactui/components/ui/tooltip'
import { AvatarPro } from '@c4/reactui'

const avatars = [
  { src: '...', fallback: 'OS', name: 'Olivia Sparks' },
  { src: '...', fallback: 'HL', name: 'Howard Lloyd' },
  { src: '...', fallback: 'HR', name: 'Hallie Richards' },
  { src: '...', fallback: 'JW', name: 'Jenny Wilson' }
]

<div className="flex -space-x-2">
  {avatars.map((avatar, index) => (
    <Tooltip key={index}>
      <TooltipTrigger asChild>
        <AvatarPro
          src={avatar.src}
          alt={avatar.name}
          fallback={avatar.fallback}
          className="ring-background ring-2 transition-all duration-300 ease-in-out hover:z-1 hover:-translate-y-1 hover:shadow-md"
        />
      </TooltipTrigger>
      <TooltipContent>{avatar.name}</TooltipContent>
    </Tooltip>
  ))}
</div>`
            }
        }
    }
}


export const AvatarGroupTransition: Story = {
    render: () => (
        <div className="flex -space-x-2 hover:space-x-1">
            {avatars.map((avatar, index) => (
                <div
                    key={index}
                    className="transition-all duration-300 ease-in-out"
                >
                    <AvatarPro
                        src={avatar.src}
                        alt={avatar.name}
                        fallback={avatar.fallback}
                        className="ring-background ring-2"
                    />
                </div>
            ))}
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar group with hover-driven spacing transition. Demonstrates animated expansion of overlapping avatars.'
            },
            source: {
                code: `const avatars = [
  { src: '...', fallback: 'OS', name: 'Olivia Sparks' },
  { src: '...', fallback: 'HL', name: 'Howard Lloyd' },
  { src: '...', fallback: 'HR', name: 'Hallie Richards' },
  { src: '...', fallback: 'JW', name: 'Jenny Wilson' }
]

<div className="flex -space-x-2 hover:space-x-1 transition-all duration-300 ease-in-out">
  {avatars.map((avatar, index) => (
    <AvatarPro
      key={index}
      src={avatar.src}
      alt={avatar.name}
      fallback={avatar.fallback}
      className="ring-background ring-2 transition-all duration-300 ease-in-out"
    />
  ))}
</div>`
            }
        }
    }
}

export const AvatarGroupTooltipTransition: Story = {
    render: () => (
        <div className="flex -space-x-2 hover:space-x-1">
            {avatars.map((avatar, index) => (
                <Tooltip key={index}>
                    <TooltipTrigger asChild>
                        {/* FIX 1: single DOM node for Radix */}
                        {/* FIX 2: transition applied to flex item */}
                        <div className="relative w-fit transition-all duration-300 ease-in-out">
                            <AvatarPro
                                src={avatar.src}
                                alt={avatar.name}
                                fallback={avatar.fallback}
                                className="ring-background ring-2"
                            />
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>{avatar.name}</TooltipContent>
                </Tooltip>
            ))}
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar group with tooltip and hover spacing transition. Demonstrates correct Radix Tooltip integration and smooth animated expansion of overlapping avatars.'
            },
            source: {
                code: `import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { AvatarPro } from '@c4/reactui'

const avatars = [
  { src: '...', fallback: 'OS', name: 'Olivia Sparks' },
  { src: '...', fallback: 'HL', name: 'Howard Lloyd' },
  { src: '...', fallback: 'HR', name: 'Hallie Richards' },
  { src: '...', fallback: 'JW', name: 'Jenny Wilson' }
]

<div className="flex -space-x-2 hover:space-x-1">
  {avatars.map((avatar, index) => (
    <Tooltip key={index}>
      <TooltipTrigger asChild>
        <div className="relative w-fit transition-all duration-300 ease-in-out">
          <AvatarPro
            src={avatar.src}
            alt={avatar.name}
            fallback={avatar.fallback}
            className="ring-background ring-2"
          />
        </div>
      </TooltipTrigger>
      <TooltipContent>{avatar.name}</TooltipContent>
    </Tooltip>
  ))}
</div>`
            }
        }
    }
}

export const AvatarGroupDropdown: Story = {
    render: () => (
        <div className="flex -space-x-2">
            {/* visible avatars – EXACT match */}
            {avatars.slice(0, 3).map((avatar, index) => (
                <AvatarPro
                    key={index}
                    src={avatar.src}
                    alt={avatar.name}
                    fallback={avatar.fallback}
                    className="ring-background ring-2"
                />
            ))}

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    {/* trigger button – EXACT classes preserved */}
                    <Button size={'icon-lg'} variant={'default'} className={'relative flex shrink-0 overflow-hidden size-10 rounded-full ring-background ring-2 hover:opacity-100 opacity-100 bg-muted hover:bg-muted text-foreground'}>
                        <PlusIcon className="size-4"/>
                        <span className="sr-only">Add</span>
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent>
                    {/* dropdown avatars – EXACT structure */}
                    {avatars.slice(3).map((avatar, index) => (
                        <DropdownMenuItem
                            key={index}
                            className="flex items-center gap-2"
                        >
                            <AvatarPro
                                src={avatar.src}
                                alt={avatar.name}
                                fallback={avatar.fallback}
                                size="sm"
                                className="text-xs"
                            />
                            <span>{avatar.name}</span>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar group with dropdown overflow. Matches the original AvatarGroupDropdownDemo exactly, including spacing, sizing, focus behavior, and dropdown structure.'
            },
            source: {
                code: `import { PlusIcon } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { AvatarPro } from '@c4/reactui'

<div className="flex -space-x-2">
  {avatars.slice(0, 3).map((avatar) => (
    <AvatarPro
      src={avatar.src}
      alt={avatar.name}
      fallback={avatar.fallback}
      className="ring-background ring-2"
    />
  ))}

  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <button className="bg-muted has-focus-visible:ring-ring/50 ring-background flex size-8 shrink-0 items-center justify-center rounded-full ring-2">
        <PlusIcon className="size-4" />
      </button>
    </DropdownMenuTrigger>

    <DropdownMenuContent>
      {avatars.slice(3).map((avatar) => (
        <DropdownMenuItem className="flex items-center gap-2">
          <AvatarPro
            src={avatar.src}
            fallback={avatar.fallback}
            size="sm"
            className="text-xs"
          />
          <span>{avatar.name}</span>
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
</div>`
            }
        }
    }
}

export const AvatarGroupOutline: Story = {
    render: () => (
        <div className="bg-background flex items-center rounded-full border p-1 shadow-sm">
            {/* avatar stack */}
            <div className="flex -space-x-2">
                {avatars.map((avatar, index) => (
                    <AvatarPro
                        key={index}
                        src={avatar.src}
                        alt={avatar.name}
                        fallback={avatar.fallback}
                        className="ring-background ring-2"
                    />
                ))}
            </div>

            {/* overflow text */}
            <span
                className="text-muted-foreground hover:text-foreground flex items-center justify-center rounded-full bg-transparent px-2 text-xs shadow-none hover:bg-transparent">
        +3
      </span>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar group inside an outlined container with overflow count. Matches AvatarGroupOutlineDemo exactly, including border, padding, shadow, and hover behavior.'
            },
            source: {
                code: `import { AvatarPro } from '@c4/reactui'

<div className="bg-background flex items-center rounded-full border p-1 shadow-sm">
  <div className="flex -space-x-2">
    {avatars.map((avatar) => (
      <AvatarPro
        src={avatar.src}
        alt={avatar.name}
        fallback={avatar.fallback}
        className="ring-background ring-2"
      />
    ))}
  </div>

  <span className="text-muted-foreground hover:text-foreground flex items-center justify-center rounded-full bg-transparent px-2 text-xs shadow-none hover:bg-transparent">
    +3
  </span>
</div>`
            }
        }
    }
}

export const AvatarGroupPopularityIndicator: Story = {
    render: () => (
        <div className="bg-background flex flex-wrap items-center justify-center rounded-full border p-1 shadow-sm">
            {/* avatar stack */}
            <div className="flex -space-x-1">
                {avatars.map((avatar, index) => (
                    <AvatarPro
                        key={index}
                        src={avatar.src}
                        alt={avatar.name}
                        fallback={avatar.fallback}
                        size="xs"                     // size-6
                        className="ring-background ring-2"
                    />
                ))}
            </div>

            {/* popularity text */}
            <p className="text-muted-foreground px-2 text-xs">
                Loved by{' '}
                <strong className="text-foreground font-medium">
                    10K+
                </strong>{' '}
                developers.
            </p>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Compact avatar group with popularity indicator. Matches AvatarGroupPopularityIndicatorDemo exactly, including size, spacing, and typography.'
            },
            source: {
                code: `import { AvatarPro } from '@c4/reactui'

<div className="bg-background flex flex-wrap items-center justify-center rounded-full border p-1 shadow-sm">
  <div className="flex -space-x-1">
    {avatars.map((avatar) => (
      <AvatarPro
        src={avatar.src}
        fallback={avatar.fallback}
        size="xs"
        className="ring-background ring-2"
      />
    ))}
  </div>

  <p className="text-muted-foreground px-2 text-xs">
    Loved by <strong className="text-foreground font-medium">10K+</strong> developers.
  </p>
</div>`
            }
        }
    }
}

// Different sizes
export const SizeVariants: Story = {
    render: () => (
        <div className="space-y-12 p-6">
            {/* Introduction */}
            <div>
                <h2 className="font-bold text-2xl mb-2">Size Variants</h2>
                <p className="text-muted-foreground">
                    The <code className="bg-muted px-2 py-1 rounded text-sm">size</code> prop controls the avatar dimensions. 
                    Six size options are available, from <code className="bg-muted px-2 py-1 rounded text-sm mx-1">xs</code> (6 units) 
                    to <code className="bg-muted px-2 py-1 rounded text-sm mx-1">2xl</code> (20 units). All labels and descriptions scale proportionally.
                </p>
            </div>

            {/* Vertical Display - Right Position */}
            <div>
                <h3 className="font-bold text-xl mb-2">All Sizes - Right Position</h3>
                <p className="text-sm text-muted-foreground mb-6">View all size variants stacked vertically with full context</p>
                <div className="border rounded-lg p-6 bg-muted/30 space-y-4">
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="XS"
                               label="Extra Small"
                               description="Compact - 6 units (size-6)" size="xs" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="SM"
                               label="Small" description="Minimal - 8 units (size-8)"
                               size="sm" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="MD"
                               label="Medium" description="Default - 10 units (size-10)"
                               size="md" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="LG"
                               label="Large" description="Prominent - 12 units (size-12)"
                               size="lg" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="XL"
                               label="Extra Large"
                               description="Featured - 16 units (size-16)" size="xl" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="2X"
                               label="2X Large" description="Hero - 20 units (size-20)"
                               size="2xl" position="right"/>
                </div>
            </div>

            {/* Size Comparison - Horizontal */}
            <div>
                <h3 className="font-bold text-xl mb-2">All Sizes - Horizontal Comparison</h3>
                <p className="text-sm text-muted-foreground mb-6">Compare all sizes side by side to see proportional scaling</p>
                <div className="border rounded-lg p-8 bg-muted/30">
                    <div className="flex items-end gap-6">
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">xs</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="XS" size="xs" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">sm</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="SM" size="sm" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">md</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="MD" size="md" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">lg</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="LG" size="lg" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">xl</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="XL" size="xl" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">2xl</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="2X" size="2xl" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Sizes with Different Positions */}
            <div>
                <h3 className="font-bold text-xl mb-2">Sizes with Different Positions</h3>
                <p className="text-sm text-muted-foreground mb-6">See how sizes work with various layout positions</p>
                <div className="space-y-8">
                    {/* Top Position */}
                    <div>
                        <p className="text-sm font-semibold mb-4">Top Position</p>
                        <div className="flex gap-8 justify-around p-6 border rounded-lg bg-muted/30">
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Small</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" alt="User avatar" fallback="SM"
                                           label="Small" description="Compact" size="sm" position="top" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Medium</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" alt="User avatar" fallback="MD"
                                           label="Medium" description="Default" size="md" position="top" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Large</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" alt="User avatar" fallback="LG"
                                           label="Large" description="Prominent" size="lg" position="top" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">X-Large</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" alt="User avatar" fallback="XL"
                                           label="X-Large" description="Featured" size="xl" position="top" />
                            </div>
                        </div>
                    </div>

                    {/* Bottom Position */}
                    <div>
                        <p className="text-sm font-semibold mb-4">Bottom Position</p>
                        <div className="flex gap-8 justify-around p-6 border rounded-lg bg-muted/30">
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Small</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" alt="User avatar" fallback="SM"
                                           label="Small" description="Compact" size="sm" position="bottom" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Medium</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" alt="User avatar" fallback="MD"
                                           label="Medium" description="Default" size="md" position="bottom" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Large</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" alt="User avatar" fallback="LG"
                                           label="Large" description="Prominent" size="lg" position="bottom" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">X-Large</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" alt="User avatar" fallback="XL"
                                           label="X-Large" description="Featured" size="xl" position="bottom" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Use Cases */}
            <div>
                <h3 className="font-bold text-xl mb-4">Size Use Cases</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {/* Extra Small */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Extra Small (xs)</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Badges & indicators</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Compact lists</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Inline mentions</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="XS" size="xs" />
                    </div>

                    {/* Small */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Small (sm)</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Secondary displays</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Comments & replies</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Sidebar profiles</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="SM" size="sm" />
                    </div>

                    {/* Medium */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Medium (md)</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Default standard use</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>List items & rows</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Messages & chat</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="MD" size="md" />
                    </div>

                    {/* Large */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Large (lg)</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Primary profiles</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Detail pages</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Headers & banners</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="LG" size="lg" />
                    </div>

                    {/* Extra Large */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Extra Large (xl)</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Featured profiles</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Cards & galleries</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Hero sections</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="XL" size="xl" />
                    </div>

                    {/* 2X Large */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">2X Large (2xl)</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Large hero images</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Main profile page</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Focal elements</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="User avatar" fallback="2X" size="2xl" />
                    </div>
                </div>
            </div>

            {/* Size Reference Table */}
            <div className="border rounded-lg p-6 bg-muted/20">
                <h4 className="font-semibold mb-4">Size Reference Table</h4>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-b">
                            <tr>
                                <th className="text-left py-2 px-3 font-semibold">Size</th>
                                <th className="text-left py-2 px-3 font-semibold">Tailwind Class</th>
                                <th className="text-left py-2 px-3 font-semibold">Pixels</th>
                                <th className="text-left py-2 px-3 font-semibold">Primary Use</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">xs</td>
                                <td className="py-2 px-3 font-mono text-xs">size-6</td>
                                <td className="py-2 px-3">24px</td>
                                <td className="py-2 px-3">Badges, inline mentions</td>
                            </tr>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">sm</td>
                                <td className="py-2 px-3 font-mono text-xs">size-8</td>
                                <td className="py-2 px-3">32px</td>
                                <td className="py-2 px-3">Secondary displays</td>
                            </tr>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">md</td>
                                <td className="py-2 px-3 font-mono text-xs">size-10</td>
                                <td className="py-2 px-3">40px</td>
                                <td className="py-2 px-3">Default standard use</td>
                            </tr>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">lg</td>
                                <td className="py-2 px-3 font-mono text-xs">size-12</td>
                                <td className="py-2 px-3">48px</td>
                                <td className="py-2 px-3">Primary profiles</td>
                            </tr>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">xl</td>
                                <td className="py-2 px-3 font-mono text-xs">size-16</td>
                                <td className="py-2 px-3">64px</td>
                                <td className="py-2 px-3">Featured profiles</td>
                            </tr>
                            <tr>
                                <td className="py-2 px-3 font-medium">2xl</td>
                                <td className="py-2 px-3 font-mono text-xs">size-20</td>
                                <td className="py-2 px-3">80px</td>
                                <td className="py-2 px-3">Hero sections</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `import { AvatarPro } from '@c4/reactui';

// Extra Small - for badges and inline mentions
<AvatarPro src="..." fallback="XS" size="xs" />

// Small - for secondary displays
<AvatarPro src="..." fallback="SM" size="sm" />

// Medium - default standard use (most common)
<AvatarPro src="..." fallback="MD" size="md" />

// Large - for primary profiles
<AvatarPro src="..." fallback="LG" size="lg" />

// Extra Large - for featured profiles
<AvatarPro src="..." fallback="XL" size="xl" />

// 2X Large - for hero sections
<AvatarPro src="..." fallback="2X" size="2xl" />`,
            },
            description: {
                story: 'Demonstrates all six size variants from xs (24px) to 2xl (80px). Each size is optimized for different contexts with appropriate scaling of labels and descriptions.'
            }
        }
    }
};

// Variant styles
export const VariantStyles: Story = {
    render: () => (
        <div className="space-y-12 p-6">

            {/* Shape Variants Side by Side */}
            <div>
                <div className="grid grid-cols-3 gap-6">
                    {/* Circle Shape */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Circle</p>
                            <p className="text-xs text-muted-foreground">Fully rounded corners (rounded-full)</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            alt="User avatar"
                            fallback="CIR"
                            label="Circle Style"
                            description="Fully rounded"
                            size="lg"
                            shape="circle"
                            position="right"
                        />
                    </div>

                    {/* Rounded Shape */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Rounded</p>
                            <p className="text-xs text-muted-foreground">Medium rounded corners (rounded-lg)</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png"
                            alt="User avatar"
                            fallback="RND"
                            label="Rounded Style"
                            description="Medium radius"
                            size="lg"
                            shape="rounded"
                            position="right"
                        />
                    </div>

                    {/* Square Shape */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Square</p>
                            <p className="text-xs text-muted-foreground">Sharp corners (rounded-none)</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png"
                            alt="User avatar"
                            fallback="SQR"
                            label="Square Style"
                            description="Sharp corners"
                            size="lg"
                            shape="square"
                            position="right"
                        />
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `import { AvatarPro } from '@c4/reactui';

// Circle shape - fully rounded (most common)
<AvatarPro
  src="..."
  fallback="CIR"
  label="Circle Style"
  description="Fully rounded"
  size="lg"
  shape="circle"
  position="right"
/>

// Rounded shape - medium radius (modern)
<AvatarPro
  src="..."
  fallback="RND"
  label="Rounded Style"
  description="Medium radius"
  size="lg"
  shape="rounded"
  position="right"
/>

// Square shape - sharp corners (geometric)
<AvatarPro
  src="..."
  fallback="SQR"
  label="Square Style"
  description="Sharp corners"
  size="lg"
  shape="square"
  position="right"
/>`,
            },
            description: {
                story: 'Demonstrates all three shape variants: circle (fully rounded), rounded (medium radius), and square (sharp corners). Each shape has distinct visual characteristics and is suited for different design contexts and aesthetic goals.'
            }
        }
    }
};
