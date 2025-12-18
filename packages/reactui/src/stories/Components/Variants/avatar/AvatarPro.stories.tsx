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

import type {Meta, StoryObj} from '@storybook/react';
import {
    AvatarPro,
    AvatarProGroup,
    AvatarProLabel,
    AvatarProDescription
} from '../../../../components/variants/avatar/avatar-pro';
import {Tooltip, TooltipContent, TooltipTrigger} from "../../../../components/ui/tooltip";
import {Badge} from "../../../../components/ui/badge";
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "../../../../components";
import {HomeIcon, CheckIcon, PlusCircleIcon, BadgeCheckIcon, PlusIcon, Clock, Send} from 'lucide-react';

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
    title: 'Variants/Avatar Pro',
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
            >
                <span
                    className="border-background  absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 bg-green-500"/>
            </AvatarPro>

            <AvatarPro
                src={'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png'}
            >
                <span
                    className="border-background  absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 bg-amber-500"/>
            </AvatarPro>

            <AvatarPro
                src={'https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png'}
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
            <Badge className="absolute -top-2.5 -right-2.5 h-5 min-w-5 bg-indigo-500 px-1 tabular-nums rounded-full">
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
        name: 'Azam Geeeeee 🍑'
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

export const AvatarGroupMax: Story = {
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

            <AvatarPro
                fallback="+9"
                className="ring-background ring-2"
            />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story:
                    'Avatar group with overflow indicator. Demonstrates max-count handling using a fallback-only avatar.'
            },
            source: {
                code: `const avatars = [
  { src: '...', fallback: 'OS', name: 'Olivia Sparks' },
  { src: '...', fallback: 'HL', name: 'Howard Lloyd' },
  { src: '...', fallback: 'HR', name: 'Hallie Richards' }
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

  <AvatarPro
    fallback="+9"
    className="ring-background ring-2"
  />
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
                code: `import { Tooltip, TooltipContent, TooltipTrigger } from '../../../../components/ui/tooltip'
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
                    <button
                        className="bg-muted has-focus-visible:ring-ring/50 ring-background flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full ring-2">
                        <PlusIcon className="size-4"/>
                        <span className="sr-only">Add</span>
                    </button>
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

// Show error state
export const WithError: Story = {
    args: {
        src: '',
        fallback: 'ER',
        label: 'Error User',
        description: 'user@example.com',
        error: 'Failed to load profile',
        size: 'md',
    },
    parameters: {
        docs: {
            source: {
                code: `<AvatarPro
  src=""
  fallback="ER"
  label="Error User"
  description="user@example.com"
  error="Failed to load profile"
  size="md"
/>`,
            },
            description: {
                story: 'Demonstrates error display capability with proper validation states.'
            }
        }
    }
};

// Different sizes
export const SizeVariants: Story = {
    render: () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold mb-4">Horizontal Sizes</h3>
                <div className="flex flex-col gap-4">
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XS"
                               label="Extra Small"
                               description="Compact" size="xs" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="SM"
                               label="Small" description="Minimal"
                               size="sm" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="MD"
                               label="Medium" description="Default"
                               size="md" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="LG"
                               label="Large" description="Prominent"
                               size="lg" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XL"
                               label="Extra Large"
                               description="Featured" size="xl" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="2X"
                               label="2X Large" description="Hero"
                               size="2xl" position="right"/>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `<AvatarPro src="..." fallback="XS" label="Extra Small" size="xs" position="right" />
<AvatarPro src="..." fallback="SM" label="Small" size="sm" position="right" />
<AvatarPro src="..." fallback="MD" label="Medium" size="md" position="right" />
<AvatarPro src="..." fallback="LG" label="Large" size="lg" position="right" />
<AvatarPro src="..." fallback="XL" label="Extra Large" size="xl" position="right" />
<AvatarPro src="..." fallback="2X" label="2X Large" size="2xl" position="right" />`,
            },
            description: {
                story: 'All available sizes with consistent label and description sizing.'
            }
        }
    }
};

// Variant styles
export const VariantStyles: Story = {
    render: () => (
        <div className="grid grid-cols-3 gap-8 p-4">
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Circle</h3>
                <AvatarPro
                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                    fallback="CIR"
                    label="Circle Style"
                    description="Fully rounded"
                    size="lg"
                    shape="circle"
                    position="right"
                />
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Rounded</h3>
                <AvatarPro
                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                    fallback="RND"
                    label="Rounded Style"
                    description="Medium radius"
                    size="lg"
                    shape="rounded"
                    position="right"
                />
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Square</h3>
                <AvatarPro
                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                    fallback="SQR"
                    label="Square Style"
                    description="Sharp corners"
                    size="lg"
                    shape="square"
                    position="right"
                />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `import { AvatarPro } from '@c4/reactui';

<AvatarPro src="..." fallback="CIR" label="Circle" shape="circle" />
<AvatarPro src="..." fallback="RND" label="Rounded" shape="rounded" />
<AvatarPro src="..." fallback="SQR" label="Square" shape="square" />`,
            },
            description: {
                story: 'Different avatar shape variants: circle (fully rounded), rounded (medium radius), and square (sharp corners).'
            }
        }
    }
};

// Positioning examples - all four directions
export const PositionOptions: Story = {
    render: () => (
        <div className="grid grid-cols-2 gap-8 p-4">
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Left Position</h3>
                <AvatarPro
                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                    fallback="L"
                    label="Left Position"
                    description="Text on left side"
                    position="left"
                    size="lg"
                />
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Right Position</h3>
                <AvatarPro
                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                    fallback="R"
                    label="Right Position"
                    description="Text on right side"
                    position="right"
                    size="lg"
                />
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Top Position</h3>
                <div className="flex justify-center">
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="T"
                        label="Top Position"
                        description="Text on top"
                        position="top"
                        size="lg"
                    />
                </div>
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Bottom Position</h3>
                <div className="flex justify-center">
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="B"
                        label="Bottom Position"
                        description="Text below"
                        position="bottom"
                        size="lg"
                    />
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `<AvatarPro src="..." fallback="L" label="Left" position="left" />
<AvatarPro src="..." fallback="R" label="Right" position="right" />
<AvatarPro src="..." fallback="T" label="Top" position="top" />
<AvatarPro src="..." fallback="B" label="Bottom" position="bottom" />`,
            },
            description: {
                story: 'Demonstrates all four positioning options: left, right, top, and bottom.'
            }
        }
    }
};

// Alignment options within each position
export const AlignmentOptions: Story = {
    render: () => (
        <div className="space-y-8 p-4">
            <div>
                <h3 className="font-semibold text-lg mb-4">Right Position - Different Alignments</h3>
                <div className="space-y-4">
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="ST"
                        label="Start Alignment"
                        description="Aligned to start"
                        position="right"
                        align="start"
                        size="lg"
                    />
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="CT"
                        label="Center Alignment"
                        description="Centered alignment"
                        position="right"
                        align="center"
                        size="lg"
                    />
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="EN"
                        label="End Alignment"
                        description="Aligned to end"
                        position="right"
                        align="end"
                        size="lg"
                    />
                </div>
            </div>

            <div>
                <h3 className="font-semibold text-lg mb-4">Top Position - Different Alignments</h3>
                <div className="flex gap-8 justify-around">
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="TS"
                        label="Start"
                        description="Start aligned"
                        position="top"
                        align="start"
                        size="lg"
                    />
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="TC"
                        label="Center"
                        description="Center aligned"
                        position="top"
                        align="center"
                        size="lg"
                    />
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="TE"
                        label="End"
                        description="End aligned"
                        position="top"
                        align="end"
                        size="lg"
                    />
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `<AvatarPro ... position="right" align="start" />
<AvatarPro ... position="right" align="center" />
<AvatarPro ... position="right" align="end" />`,
            },
            description: {
                story: 'Shows how alignment affects label and description positioning within each layout direction.'
            }
        }
    }
};

// Gap size variations
export const GapSizes: Story = {
    render: () => (
        <div className="grid grid-cols-2 gap-8 p-4">
            <div className="space-y-6">
                <h3 className="font-semibold text-lg">Horizontal Gaps (Right Position)</h3>
                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-gray-500 mb-2">None</p>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="N"
                            label="No Gap"
                            description="No spacing"
                            position="right"
                            gap="none"
                            size="lg"
                        />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-2">Small</p>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="S"
                            label="Small Gap"
                            description="Small spacing"
                            position="right"
                            gap="sm"
                            size="lg"
                        />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-2">Medium</p>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="M"
                            label="Medium Gap"
                            description="Medium spacing"
                            position="right"
                            gap="md"
                            size="lg"
                        />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 mb-2">Large</p>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="L"
                            label="Large Gap"
                            description="Large spacing"
                            position="right"
                            gap="lg"
                            size="lg"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <h3 className="font-semibold text-lg">Vertical Gaps (Bottom Position)</h3>
                <div className="flex gap-4 justify-around">
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="N"
                        label="None"
                        description="No gap"
                        position="bottom"
                        gap="none"
                        size="lg"
                    />
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="S"
                        label="Small"
                        description="Small gap"
                        position="bottom"
                        gap="sm"
                        size="lg"
                    />
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="M"
                        label="Medium"
                        description="Medium gap"
                        position="bottom"
                        gap="md"
                        size="lg"
                    />
                    <AvatarPro
                        src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                        fallback="L"
                        label="Large"
                        description="Large gap"
                        position="bottom"
                        gap="lg"
                        size="lg"
                    />
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `<AvatarPro ... gap="none" />
<AvatarPro ... gap="sm" />
<AvatarPro ... gap="md" />
<AvatarPro ... gap="lg" />`,
            },
            description: {
                story: 'Demonstrates different gap sizes for spacing control between avatar and text content.'
            }
        }
    }
};

// Composite pattern examples
export const CompositePattern: Story = {
    render: () => (
        <div className="space-y-8 p-4">
            <div>
                <h3 className="font-semibold text-lg mb-4">Composite Pattern - Manual Control</h3>
                <div className="space-y-6">
                    <AvatarProGroup position="right" align="start" gap="md">
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="CP"
                                   size="lg"/>
                        <div className="space-y-1">
                            <AvatarProLabel size="lg">Custom Composite</AvatarProLabel>
                            <AvatarProDescription size="lg">Built with atomic components</AvatarProDescription>
                            <AvatarProDescription size="lg" className="text-blue-600">
                                Additional custom description
                            </AvatarProDescription>
                        </div>
                    </AvatarProGroup>

                    <AvatarProGroup position="left" align="center" gap="lg">
                        <div className="text-right space-y-1">
                            <AvatarProLabel size="xl" className="text-purple-700 font-bold">
                                Enhanced Label
                            </AvatarProLabel>
                            <AvatarProDescription size="xl" className="text-gray-600">
                                Full compositional control
                            </AvatarProDescription>
                        </div>
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="EC"
                                   size="xl"/>
                    </AvatarProGroup>

                    <AvatarProGroup position="top" align="center" gap="sm">
                        <div className="text-center space-y-1">
                            <AvatarProLabel size="lg" className="text-green-600">
                                Top Aligned
                            </AvatarProLabel>
                            <AvatarProDescription size="lg">
                                Centered above avatar
                            </AvatarProDescription>
                        </div>
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="TA"
                                   size="lg"/>
                    </AvatarProGroup>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `import { AvatarPro, AvatarProGroup, AvatarProLabel, AvatarProDescription } from '@c4/reactui';

<AvatarProGroup position="right" align="start" gap="md">
  <AvatarPro src="..." fallback="CP" size="lg" />
  <div className="space-y-1">
    <AvatarProLabel size="lg">Custom Composite</AvatarProLabel>
    <AvatarProDescription size="lg">Built with atomic components</AvatarProDescription>
  </div>
</AvatarProGroup>`,
            },
            description: {
                story: 'Shows the compositional pattern using AvatarProGroup, AvatarProLabel, and AvatarProDescription for maximum flexibility.'
            }
        }
    }
};

// Real-world example
export const RealWorldExample: Story = {
    render: () => (
        <div className="space-y-8 p-6 max-w-2xl">
            {/* Team Collaboration Dashboard */}
            <div>
                <h2 className="font-bold text-2xl mb-2">Team Members</h2>
                <p className="text-sm text-muted-foreground mb-6">Active developers on your project</p>
                
                <div className="space-y-3 border rounded-lg p-6 bg-white">
                    {/* Active Member */}
                    <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors">
                        <AvatarProGroup position="right" align="start" gap="md">
                            <div className="relative">
                                <AvatarPro 
                                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" 
                                    fallback="AS"
                                    size="lg"
                                />
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                            </div>
                            <div className="flex-1 space-y-1">
                                <AvatarProLabel size="lg" className="font-semibold text-foreground">
                                    Alice Smith
                                </AvatarProLabel>
                                <AvatarProDescription size="lg" className="text-muted-foreground">
                                    Senior Frontend Developer
                                </AvatarProDescription>
                                <span className="text-xs text-gray-500 font-medium">Offline • 2h ago</span>
                            </div>
                        </AvatarProGroup>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="p-2 hover:bg-slate-100 rounded-lg">
                                    <PlusIcon className="w-4 h-4" />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem>Send message</DropdownMenuItem>
                                <DropdownMenuItem>View profile</DropdownMenuItem>
                                <DropdownMenuItem>Assign task</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    {/* In Meeting Member */}
                    <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors">
                        <AvatarProGroup position="right" align="start" gap="md">
                            <div className="relative">
                                <AvatarPro 
                                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" 
                                    fallback="BJ"
                                    size="lg"
                                />
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-yellow-500 rounded-full border-2 border-white"></span>
                            </div>
                            <div className="flex-1 space-y-1">
                                <AvatarProLabel size="lg" className="font-semibold text-foreground">
                                    Bob Johnson
                                </AvatarProLabel>
                                <AvatarProDescription size="lg" className="text-muted-foreground">
                                    Product Manager
                                </AvatarProDescription>
                                <span className="text-xs text-gray-500 font-medium">Offline • 2h ago</span>
                            </div>
                        </AvatarProGroup>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="p-2 hover:bg-slate-100 rounded-lg">
                                    <PlusIcon className="w-4 h-4" />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem>Send message</DropdownMenuItem>
                                <DropdownMenuItem>View profile</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    {/* Offline Member */}
                    <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-lg transition-colors opacity-75">
                        <AvatarProGroup position="right" align="start" gap="md">
                            <div className="relative">
                                <AvatarPro 
                                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png" 
                                    fallback="CW"
                                    size="lg"
                                />
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-gray-400 rounded-full border-2 border-white"></span>
                            </div>
                            <div className="flex-1 space-y-1">
                                <AvatarProLabel size="lg" className="font-semibold text-foreground">
                                    Charlie Wilson
                                </AvatarProLabel>
                                <AvatarProDescription size="lg" className="text-muted-foreground">
                                    Lead Designer
                                </AvatarProDescription>
                                <div className="flex flex-wrap gap-2 items-center pt-2">
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <div className="inline-flex gap-1.5 items-center bg-gray-100 px-2.5 py-1 rounded-md">
                                                <Clock className="w-3 h-3 text-gray-500" />
                                                <span className="text-xs text-gray-600 font-medium">2h ago</span>
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Last seen at 2:30 PM</p>
                                            <p className="text-xs text-gray-300 mt-1">Usually active by 9 AM</p>
                                        </TooltipContent>
                                    </Tooltip>
                                    <span className="text-xs px-2 py-1 bg-amber-50 text-amber-700 rounded-md font-medium">
                                        Away
                                    </span>
                                </div>
                            </div>
                        </AvatarProGroup>
                        <div className="flex gap-1">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                                        <Send className="w-4 h-4 text-gray-500 hover:text-foreground" />
                                    </button>
                                </TooltipTrigger>
                                <TooltipContent>Send message</TooltipContent>
                            </Tooltip>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="p-2 hover:bg-slate-100 rounded-lg">
                                        <PlusIcon className="w-4 h-4" />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem>View profile</DropdownMenuItem>
                                    <DropdownMenuItem>Schedule meeting</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </div>

            {/* Verified Team Members */}
            <div>
                <h2 className="font-bold text-2xl mb-2">Verified Contributors</h2>
                <p className="text-sm text-muted-foreground mb-6">Team leads with verified credentials</p>
                
                <div className="space-y-3 border rounded-lg p-6 bg-white">
                    {/* Verified with Badge */}
                    <div className="p-4 hover:bg-slate-50 rounded-lg transition-colors">
                        <AvatarProGroup position="right" align="start" gap="md">
                            <div className="relative">
                                <AvatarPro 
                                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" 
                                    fallback="DL"
                                    size="lg"
                                    shape="rounded"
                                />
                                <span className="absolute -top-1 -right-1">
                                    <BadgeCheckIcon className="w-5 h-5 fill-sky-500 text-white" />
                                </span>
                            </div>
                            <div className="flex-1 space-y-1">
                                <div className="flex items-center gap-2">
                                    <AvatarProLabel size="lg" className="font-semibold text-foreground">
                                        Diana Lee
                                    </AvatarProLabel>
                                    <Badge variant="secondary" className="text-xs">Team Lead</Badge>
                                </div>
                                <AvatarProDescription size="lg" className="text-muted-foreground">
                                    Backend Engineer • 4 years experience
                                </AvatarProDescription>
                                <AvatarProDescription size="lg" className="text-xs text-muted-foreground">
                                    Verified on Dec 10, 2025
                                </AvatarProDescription>
                            </div>
                        </AvatarProGroup>
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `// Real-world: Team collaboration dashboard
<div className="space-y-3 border rounded-lg p-6">
  {/* Active team member with status indicator */}
  <AvatarProGroup position="right" align="start" gap="md">
    <div className="relative">
      <AvatarPro 
        src="..." 
        fallback="AS"
        size="lg"
      />
      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
    </div>
    <div className="space-y-1">
      <AvatarProLabel size="lg" className="font-semibold">
        Alice Smith
      </AvatarProLabel>
      <AvatarProDescription size="lg">
        Senior Frontend Developer
      </AvatarProDescription>
      <span className="text-xs text-green-600 font-medium">Online</span>
    </div>
  </AvatarProGroup>

  {/* Verified team lead with badge */}
  <AvatarProGroup position="right" align="start" gap="md">
    <div className="relative">
      <AvatarPro 
        src="..." 
        fallback="DL"
        size="lg"
        shape="rounded"
      />
      <BadgeCheckIcon className="absolute -top-1 -right-1 w-5 h-5 fill-sky-500" />
    </div>
    <div className="space-y-1">
      <AvatarProLabel size="lg">Diana Lee</AvatarProLabel>
      <AvatarProDescription size="lg">Backend Engineer</AvatarProDescription>
    </div>
  </AvatarProGroup>
</div>`,
            },
            description: {
                story: 'Real-world team dashboard example with status indicators, verified badges, and interactive actions. Shows practical implementation for user presence, team collaboration, and credential verification.'
            }
        }
    }
};
