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
    render: () => (
        <div className="space-y-12 p-6">
            {/* Introduction */}
            <div>
                <h2 className="font-bold text-2xl mb-2">Error States</h2>
                <p className="text-muted-foreground">
                    The <code className="bg-muted px-2 py-1 rounded text-sm">error</code> prop enables error state handling. 
                    When an error occurs (e.g., image load failure, data validation), display contextual error messages to inform users about the issue.
                </p>
            </div>

            {/* Basic Error Example */}
            <div>
                <h3 className="font-bold text-xl mb-2">Basic Error State</h3>
                <p className="text-sm text-muted-foreground mb-6">Display error message when profile data fails to load</p>
                <div className="border rounded-lg p-6 bg-muted/30">
                    <AvatarPro
                        src=""
                        fallback="ER"
                        label="Error User"
                        description="user@example.com"
                        error="Failed to load profile"
                        size="md"
                        position="right"
                    />
                </div>
            </div>

            {/* Different Error Messages */}
            <div>
                <h3 className="font-bold text-xl mb-2">Error Message Variations</h3>
                <p className="text-sm text-muted-foreground mb-6">Different error scenarios with contextual messaging</p>
                <div className="space-y-4 border rounded-lg p-6 bg-muted/30">
                    {/* Image Load Error */}
                    <div className="pb-4 border-b">
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Image Load Error</p>
                        <AvatarPro
                            src="https://invalid-domain.com/avatar.jpg"
                            fallback="IL"
                            label="John Doe"
                            description="john@example.com"
                            error="Image failed to load"
                            size="lg"
                            position="right"
                        />
                    </div>

                    {/* Network Error */}
                    <div className="pb-4 border-b">
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Network Error</p>
                        <AvatarPro
                            src=""
                            fallback="NE"
                            label="Jane Smith"
                            description="jane@example.com"
                            error="Network connection failed"
                            size="lg"
                            position="right"
                        />
                    </div>

                    {/* Permission Error */}
                    <div className="pb-4 border-b">
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Permission Error</p>
                        <AvatarPro
                            src=""
                            fallback="PE"
                            label="Bob Johnson"
                            description="bob@example.com"
                            error="Permission denied to access profile"
                            size="lg"
                            position="right"
                        />
                    </div>

                    {/* Validation Error */}
                    <div>
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Validation Error</p>
                        <AvatarPro
                            src=""
                            fallback="VE"
                            label="Invalid User"
                            description="invalid@example.com"
                            error="Invalid user data format"
                            size="lg"
                            position="right"
                        />
                    </div>
                </div>
            </div>

            {/* Error States with Different Sizes */}
            <div>
                <h3 className="font-bold text-xl mb-2">Error States Across Sizes</h3>
                <p className="text-sm text-muted-foreground mb-6">Error styling adapts to different avatar sizes</p>
                <div className="border rounded-lg p-6 bg-muted/30 space-y-4">
                    <div>
                        <p className="text-xs text-muted-foreground mb-2">Small</p>
                        <AvatarPro
                            src=""
                            fallback="SM"
                            label="Small Error"
                            description="Error message"
                            error="Error occurred"
                            size="sm"
                            position="right"
                        />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground mb-2">Medium</p>
                        <AvatarPro
                            src=""
                            fallback="MD"
                            label="Medium Error"
                            description="Error message"
                            error="Failed to load data"
                            size="md"
                            position="right"
                        />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground mb-2">Large</p>
                        <AvatarPro
                            src=""
                            fallback="LG"
                            label="Large Error"
                            description="Error message"
                            error="An error occurred while loading"
                            size="lg"
                            position="right"
                        />
                    </div>
                </div>
            </div>

            {/* Error States with Different Positions */}
            <div>
                <h3 className="font-bold text-xl mb-2">Error States with Different Positions</h3>
                <p className="text-sm text-muted-foreground mb-6">Error messaging works with all layout positions</p>
                <div className="grid grid-cols-2 gap-6">
                    {/* Right Position */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Right Position</p>
                        <AvatarPro
                            src=""
                            fallback="RP"
                            label="Right Error"
                            description="user@example.com"
                            error="Failed to load"
                            size="lg"
                            position="right"
                        />
                    </div>

                    {/* Left Position */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Left Position</p>
                        <AvatarPro
                            src=""
                            fallback="LP"
                            label="Left Error"
                            description="user@example.com"
                            error="Failed to load"
                            size="lg"
                            position="left"
                        />
                    </div>

                    {/* Top Position */}
                    <div className="border rounded-lg p-6 bg-muted/30 flex justify-center">
                        <div>
                            <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide text-center">Top Position</p>
                            <AvatarPro
                                src=""
                                fallback="TP"
                                label="Top Error"
                                description="user@example.com"
                                error="Failed to load"
                                size="lg"
                                position="top"
                            />
                        </div>
                    </div>

                    {/* Bottom Position */}
                    <div className="border rounded-lg p-6 bg-muted/30 flex justify-center">
                        <div>
                            <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide text-center">Bottom Position</p>
                            <AvatarPro
                                src=""
                                fallback="BP"
                                label="Bottom Error"
                                description="user@example.com"
                                error="Failed to load"
                                size="lg"
                                position="bottom"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Best Practices */}
            <div>
                <h3 className="font-bold text-xl mb-4">Error Handling Best Practices</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Do */}
                    <div className="border-2 border-green-200 rounded-lg p-6 bg-green-50">
                        <h4 className="font-semibold mb-4 text-green-900">✓ Do</h4>
                        <ul className="space-y-3">
                            <li className="flex gap-3">
                                <span className="text-green-600 font-bold">•</span>
                                <span className="text-sm">Use clear, concise error messages</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-green-600 font-bold">•</span>
                                <span className="text-sm">Provide actionable error feedback</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-green-600 font-bold">•</span>
                                <span className="text-sm">Show fallback initials</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-green-600 font-bold">•</span>
                                <span className="text-sm">Maintain other data (label, description)</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-green-600 font-bold">•</span>
                                <span className="text-sm">Retry or recovery options nearby</span>
                            </li>
                        </ul>
                    </div>

                    {/* Don't */}
                    <div className="border-2 border-red-200 rounded-lg p-6 bg-red-50">
                        <h4 className="font-semibold mb-4 text-red-900">✗ Don't</h4>
                        <ul className="space-y-3">
                            <li className="flex gap-3">
                                <span className="text-red-600 font-bold">•</span>
                                <span className="text-sm">Use vague error messages</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-600 font-bold">•</span>
                                <span className="text-sm">Hide error states silently</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-600 font-bold">•</span>
                                <span className="text-sm">Omit fallback content</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-600 font-bold">•</span>
                                <span className="text-sm">Use technical jargon users won't understand</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-red-600 font-bold">•</span>
                                <span className="text-span">Forget to handle edge cases</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Common Error Scenarios */}
            <div>
                <h3 className="font-bold text-xl mb-4">Common Error Scenarios</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Scenario 1: User Profile Load */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <p className="font-semibold mb-3">User Profile Loading Failed</p>
                        <AvatarPro
                            src=""
                            fallback="US"
                            label="User Smith"
                            description="smith@company.com"
                            error="Unable to load user profile"
                            size="md"
                            position="right"
                        />
                    </div>

                    {/* Scenario 2: Image Upload Error */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <p className="font-semibold mb-3">Image Upload Failed</p>
                        <AvatarPro
                            src=""
                            fallback="IU"
                            label="Jane Doe"
                            description="jane@company.com"
                            error="Image upload failed - file too large"
                            size="md"
                            position="right"
                        />
                    </div>

                    {/* Scenario 3: Timeout Error */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <p className="font-semibold mb-3">Request Timeout</p>
                        <AvatarPro
                            src=""
                            fallback="TO"
                            label="Bob Wilson"
                            description="bob@company.com"
                            error="Request timeout - try again"
                            size="md"
                            position="right"
                        />
                    </div>

                    {/* Scenario 4: Missing Data Error */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <p className="font-semibold mb-3">Data Missing</p>
                        <AvatarPro
                            src=""
                            fallback="MD"
                            label="Unknown User"
                            description="data@company.com"
                            error="User data not available"
                            size="md"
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

// Basic error state
<AvatarPro
  src=""
  fallback="ER"
  label="Error User"
  description="user@example.com"
  error="Failed to load profile"
  size="md"
/>

// Image load error
<AvatarPro
  src="https://invalid-domain.com/avatar.jpg"
  fallback="IL"
  label="John Doe"
  description="john@example.com"
  error="Image failed to load"
  size="lg"
  position="right"
/>

// Network error
<AvatarPro
  src=""
  fallback="NE"
  label="Jane Smith"
  description="jane@example.com"
  error="Network connection failed"
  size="lg"
/>

// Permission error
<AvatarPro
  src=""
  fallback="PE"
  label="Bob Johnson"
  description="bob@example.com"
  error="Permission denied to access profile"
  size="lg"
/>`,
            },
            description: {
                story: 'Demonstrates comprehensive error state handling. Use the error prop to display contextual error messages when profile data fails to load, image uploads fail, network issues occur, or permissions are denied. Always provide fallback content and clear error messaging.'
            }
        }
    }
};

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
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XS"
                               label="Extra Small"
                               description="Compact - 6 units (size-6)" size="xs" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="SM"
                               label="Small" description="Minimal - 8 units (size-8)"
                               size="sm" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="MD"
                               label="Medium" description="Default - 10 units (size-10)"
                               size="md" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="LG"
                               label="Large" description="Prominent - 12 units (size-12)"
                               size="lg" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XL"
                               label="Extra Large"
                               description="Featured - 16 units (size-16)" size="xl" position="right"/>
                    <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="2X"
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
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XS" size="xs" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">sm</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="SM" size="sm" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">md</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="MD" size="md" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">lg</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="LG" size="lg" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">xl</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XL" size="xl" />
                        </div>
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">2xl</p>
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="2X" size="2xl" />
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
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="SM"
                                           label="Small" description="Compact" size="sm" position="top" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Medium</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="MD"
                                           label="Medium" description="Default" size="md" position="top" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Large</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="LG"
                                           label="Large" description="Prominent" size="lg" position="top" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">X-Large</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="XL"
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
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="SM"
                                           label="Small" description="Compact" size="sm" position="bottom" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Medium</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="MD"
                                           label="Medium" description="Default" size="md" position="bottom" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">Large</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="LG"
                                           label="Large" description="Prominent" size="lg" position="bottom" />
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-xs text-muted-foreground">X-Large</p>
                                <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="XL"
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
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XS" size="xs" />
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
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="SM" size="sm" />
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
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="MD" size="md" />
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
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="LG" size="lg" />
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
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XL" size="xl" />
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
                        <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="2X" size="2xl" />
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
            {/* Introduction */}
            <div>
                <h2 className="font-bold text-2xl mb-2">Shape Variants</h2>
                <p className="text-muted-foreground">
                    The <code className="bg-muted px-2 py-1 rounded text-sm">shape</code> prop controls the border-radius of the avatar. 
                    Choose between three fundamental shape styles: <code className="bg-muted px-2 py-1 rounded text-sm mx-1">circle</code> for fully rounded, 
                    <code className="bg-muted px-2 py-1 rounded text-sm mx-1">rounded</code> for medium radius, or 
                    <code className="bg-muted px-2 py-1 rounded text-sm mx-1">square</code> for sharp corners.
                </p>
            </div>

            {/* Shape Variants Side by Side */}
            <div>
                <h3 className="font-bold text-xl mb-2">All Shape Options</h3>
                <p className="text-sm text-muted-foreground mb-6">Compare the three shape variants at the same size and with consistent styling</p>
                <div className="grid grid-cols-3 gap-6">
                    {/* Circle Shape */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Circle</p>
                            <p className="text-xs text-muted-foreground">Fully rounded corners (rounded-full)</p>
                        </div>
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

                    {/* Rounded Shape */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Rounded</p>
                            <p className="text-xs text-muted-foreground">Medium rounded corners (rounded-lg)</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png"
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

            {/* Shape Variants with Different Sizes */}
            <div>
                <h3 className="font-bold text-xl mb-2">Shapes Across Sizes</h3>
                <p className="text-sm text-muted-foreground mb-6">Each shape maintains its visual character across all size variants</p>
                
                <div className="space-y-8">
                    {/* Circle at different sizes */}
                    <div>
                        <p className="text-sm font-semibold mb-4">Circle Shape</p>
                        <div className="flex items-end gap-4 p-4 border rounded-lg bg-muted/30">
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XS" size="xs" shape="circle" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="SM" size="sm" shape="circle" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="MD" size="md" shape="circle" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="LG" size="lg" shape="circle" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="XL" size="xl" shape="circle" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" fallback="2X" size="2xl" shape="circle" />
                        </div>
                    </div>

                    {/* Rounded at different sizes */}
                    <div>
                        <p className="text-sm font-semibold mb-4">Rounded Shape</p>
                        <div className="flex items-end gap-4 p-4 border rounded-lg bg-muted/30">
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="XS" size="xs" shape="rounded" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="SM" size="sm" shape="rounded" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="MD" size="md" shape="rounded" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="LG" size="lg" shape="rounded" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="XL" size="xl" shape="rounded" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" fallback="2X" size="2xl" shape="rounded" />
                        </div>
                    </div>

                    {/* Square at different sizes */}
                    <div>
                        <p className="text-sm font-semibold mb-4">Square Shape</p>
                        <div className="flex items-end gap-4 p-4 border rounded-lg bg-muted/30">
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="XS" size="xs" shape="square" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="SM" size="sm" shape="square" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="MD" size="md" shape="square" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="LG" size="lg" shape="square" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="XL" size="xl" shape="square" />
                            <AvatarPro src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" fallback="2X" size="2xl" shape="square" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Use Cases and Context */}
            <div>
                <h3 className="font-bold text-xl mb-4">Shape Use Cases</h3>
                <div className="grid grid-cols-3 gap-6">
                    {/* Circle Use Case */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Circle</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Standard profile avatars</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>User lists & directories</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Team collaborations</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Chat & messaging</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="CU"
                            label="Circle"
                            description="Most common choice"
                            size="md"
                            shape="circle"
                            position="right"
                        />
                    </div>

                    {/* Rounded Use Case */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Rounded</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Modern app designs</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Card-based layouts</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Contemporary UI</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Softer aesthetic</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png"
                            fallback="RU"
                            label="Rounded"
                            description="Balanced approach"
                            size="md"
                            shape="rounded"
                            position="right"
                        />
                    </div>

                    {/* Square Use Case */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Square</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Corporate/formal designs</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Grid-based layouts</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Professional contexts</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Sharp, geometric style</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png"
                            fallback="SU"
                            label="Square"
                            description="Strong geometric"
                            size="md"
                            shape="square"
                            position="right"
                        />
                    </div>
                </div>
            </div>

            {/* Quick Reference */}
            <div className="border rounded-lg p-6 bg-muted/20">
                <h4 className="font-semibold mb-4">Shape Reference Table</h4>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-b">
                            <tr>
                                <th className="text-left py-2 px-3 font-semibold">Shape</th>
                                <th className="text-left py-2 px-3 font-semibold">Tailwind Class</th>
                                <th className="text-left py-2 px-3 font-semibold">Use Case</th>
                                <th className="text-left py-2 px-3 font-semibold">Character</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">Circle</td>
                                <td className="py-2 px-3 font-mono text-xs">rounded-full</td>
                                <td className="py-2 px-3">Default & standard profiles</td>
                                <td className="py-2 px-3">Friendly, approachable</td>
                            </tr>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">Rounded</td>
                                <td className="py-2 px-3 font-mono text-xs">rounded-lg</td>
                                <td className="py-2 px-3">Modern contemporary UI</td>
                                <td className="py-2 px-3">Balanced, refined</td>
                            </tr>
                            <tr>
                                <td className="py-2 px-3 font-medium">Square</td>
                                <td className="py-2 px-3 font-mono text-xs">rounded-none</td>
                                <td className="py-2 px-3">Professional & geometric</td>
                                <td className="py-2 px-3">Strong, structured</td>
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

// Positioning examples - all four directions
export const PositionOptions: Story = {
    render: () => (
        <div className="space-y-12 p-6">
            {/* Introduction */}
            <div>
                <h2 className="font-bold text-2xl mb-2">Position Options</h2>
                <p className="text-muted-foreground">
                    Control where label and description appear relative to the avatar. Choose from four cardinal directions: 
                    <code className="bg-muted px-2 py-1 rounded text-sm mx-1">left</code>,
                    <code className="bg-muted px-2 py-1 rounded text-sm mx-1">right</code>,
                    <code className="bg-muted px-2 py-1 rounded text-sm mx-1">top</code>, or
                    <code className="bg-muted px-2 py-1 rounded text-sm mx-1">bottom</code>.
                </p>
            </div>

            {/* Horizontal Positions */}
            <div>
                <h3 className="font-bold text-xl mb-2">Horizontal Positions</h3>
                <p className="text-sm text-muted-foreground mb-6">Text appears to the side of the avatar</p>
                <div className="grid grid-cols-2 gap-6">
                    {/* Left Position */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Left Position</p>
                            <p className="text-xs text-muted-foreground">Text appears on the left of avatar</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="LP"
                            label="Left Position"
                            description="Text on left side"
                            position="left"
                            size="lg"
                        />
                    </div>

                    {/* Right Position */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Right Position</p>
                            <p className="text-xs text-muted-foreground">Text appears on the right of avatar</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="RP"
                            label="Right Position"
                            description="Text on right side"
                            position="right"
                            size="lg"
                        />
                    </div>
                </div>
            </div>

            {/* Vertical Positions */}
            <div>
                <h3 className="font-bold text-xl mb-2">Vertical Positions</h3>
                <p className="text-sm text-muted-foreground mb-6">Text appears above or below the avatar</p>
                <div className="border rounded-lg p-8 bg-muted/30">
                    <div className="flex gap-16 justify-around">
                        {/* Top Position */}
                        <div className="flex flex-col items-center">
                            <div className="mb-6 text-center">
                                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">Top Position</p>
                                <p className="text-xs text-muted-foreground">Text appears above avatar</p>
                            </div>
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png"
                                fallback="TP"
                                label="Top Position"
                                description="Text on top"
                                position="top"
                                size="lg"
                            />
                        </div>

                        {/* Bottom Position */}
                        <div className="flex flex-col items-center">
                            <div className="mb-6 text-center">
                                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">Bottom Position</p>
                                <p className="text-xs text-muted-foreground">Text appears below avatar</p>
                            </div>
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png"
                                fallback="BP"
                                label="Bottom Position"
                                description="Text below"
                                position="bottom"
                                size="lg"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Use Cases */}
            <div>
                <h3 className="font-bold text-xl mb-4">Position Use Cases</h3>
                <div className="grid grid-cols-2 gap-6">
                    {/* Right Position Use Case */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Right Position Best For</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>List items and table rows</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Standard profile displays</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Chat/messaging interfaces</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="RU"
                            label="John Doe"
                            description="john@example.com"
                            position="right"
                            size="md"
                        />
                    </div>

                    {/* Top Position Use Case */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Top Position Best For</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Card layouts</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Team member showcases</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Centered profile displays</span>
                                </li>
                            </ul>
                        </div>
                        <div className="flex justify-center">
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png"
                                fallback="TU"
                                label="Jane Smith"
                                description="Designer"
                                position="top"
                                size="md"
                            />
                        </div>
                    </div>

                    {/* Left Position Use Case */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Left Position Best For</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>RTL language support</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Mirror layouts</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Alternative design styles</span>
                                </li>
                            </ul>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png"
                            fallback="LU"
                            label="Mike Johnson"
                            description="Engineer"
                            position="left"
                            size="md"
                        />
                    </div>

                    {/* Bottom Position Use Case */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2">Bottom Position Best For</h4>
                            <ul className="text-sm space-y-2 text-muted-foreground">
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Profile cards</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Gallery layouts</span>
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-primary font-bold">•</span>
                                    <span>Team directory displays</span>
                                </li>
                            </ul>
                        </div>
                        <div className="flex justify-center">
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png"
                                fallback="BU"
                                label="Sarah Wilson"
                                description="Product Manager"
                                position="bottom"
                                size="md"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Reference */}
            <div className="border rounded-lg p-6 bg-muted/20">
                <h4 className="font-semibold mb-4">Position Quick Reference</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                        <span className="font-semibold">Left</span>
                        <p className="text-xs text-muted-foreground">Avatar on right, text on left. Horizontal layout.</p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-semibold">Right</span>
                        <p className="text-xs text-muted-foreground">Avatar on left, text on right. Most common horizontal layout.</p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-semibold">Top</span>
                        <p className="text-xs text-muted-foreground">Avatar on top, text below. Vertical layout.</p>
                    </div>
                    <div className="space-y-1">
                        <span className="font-semibold">Bottom</span>
                        <p className="text-xs text-muted-foreground">Avatar on bottom, text on top. Vertical layout.</p>
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `import { AvatarPro } from '@c4/reactui';

// Left position - text on left, avatar on right
<AvatarPro
  src="..."
  fallback="LP"
  label="Left Position"
  description="Text on left side"
  position="left"
  size="lg"
/>

// Right position - avatar on left, text on right (most common)
<AvatarPro
  src="..."
  fallback="RP"
  label="Right Position"
  description="Text on right side"
  position="right"
  size="lg"
/>

// Top position - text above, avatar below
<AvatarPro
  src="..."
  fallback="TP"
  label="Top Position"
  description="Text on top"
  position="top"
  size="lg"
/>

// Bottom position - avatar above, text below
<AvatarPro
  src="..."
  fallback="BP"
  label="Bottom Position"
  description="Text below"
  position="bottom"
  size="lg"
/>`,
            },
            description: {
                story: 'Demonstrates all four positioning options: left, right, top, and bottom. Each position is suited for different layouts and use cases. Horizontal positions (left/right) create row-based layouts, while vertical positions (top/bottom) create column-based layouts.'
            }
        }
    }
};

// Alignment options within each position
export const AlignmentOptions: Story = {
    render: () => (
        <div className="space-y-12 p-6">
            {/* Introduction */}
            <div>
                <h2 className="font-bold text-2xl mb-2">Alignment Control</h2>
                <p className="text-muted-foreground">
                    Alignment determines how content is positioned relative to the avatar within each layout direction. 
                    Choose <code className="bg-muted px-2 py-1 rounded text-sm">start</code>, <code className="bg-muted px-2 py-1 rounded text-sm">center</code>, or <code className="bg-muted px-2 py-1 rounded text-sm">end</code> to achieve the desired visual alignment.
                </p>
            </div>

            {/* Right Position Alignments */}
            <div>
                <h3 className="font-bold text-xl mb-2">Right Position Alignments</h3>
                <p className="text-sm text-muted-foreground mb-6">Text appears to the right of avatar. Alignment controls vertical positioning of the text block.</p>
                <div className="grid grid-cols-3 gap-6">
                    {/* Start Alignment */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Start Align</p>
                            <p className="text-xs text-muted-foreground">Text aligns to top</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="RS"
                            label="Start Alignment"
                            description="Text begins at top"
                            position="right"
                            align="start"
                            size="lg"
                        />
                    </div>

                    {/* Center Alignment */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Center Align</p>
                            <p className="text-xs text-muted-foreground">Text centered vertically</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="RC"
                            label="Center Alignment"
                            description="Text vertically centered"
                            position="right"
                            align="center"
                            size="lg"
                        />
                    </div>

                    {/* End Alignment */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">End Align</p>
                            <p className="text-xs text-muted-foreground">Text aligns to bottom</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="RE"
                            label="End Alignment"
                            description="Text ends at bottom"
                            position="right"
                            align="end"
                            size="lg"
                        />
                    </div>
                </div>
            </div>

            {/* Top Position Alignments */}
            <div>
                <h3 className="font-bold text-xl mb-2">Top Position Alignments</h3>
                <p className="text-sm text-muted-foreground mb-6">Text appears above avatar. Alignment controls horizontal positioning of the text block.</p>
                <div className="border rounded-lg p-8 bg-muted/30">
                    <div className="flex gap-12 justify-around items-end">
                        {/* Start Alignment */}
                        <div className="flex flex-col items-center">
                            <div className="mb-4 text-center">
                                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">Start Align</p>
                                <p className="text-xs text-muted-foreground">Text aligns left</p>
                            </div>
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png"
                                fallback="TS"
                                label="Start"
                                description="Left aligned"
                                position="top"
                                align="start"
                                size="lg"
                            />
                        </div>

                        {/* Center Alignment */}
                        <div className="flex flex-col items-center">
                            <div className="mb-4 text-center">
                                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">Center Align</p>
                                <p className="text-xs text-muted-foreground">Text centered</p>
                            </div>
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                                fallback="TC"
                                label="Center"
                                description="Centered"
                                position="top"
                                align="center"
                                size="lg"
                            />
                        </div>

                        {/* End Alignment */}
                        <div className="flex flex-col items-center">
                            <div className="mb-4 text-center">
                                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">End Align</p>
                                <p className="text-xs text-muted-foreground">Text aligns right</p>
                            </div>
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png"
                                fallback="TE"
                                label="End"
                                description="Right aligned"
                                position="top"
                                align="end"
                                size="lg"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Left Position Alignments */}
            <div>
                <h3 className="font-bold text-xl mb-2">Left Position Alignments</h3>
                <p className="text-sm text-muted-foreground mb-6">Text appears to the left of avatar. Alignment controls vertical positioning of the text block.</p>
                <div className="grid grid-cols-3 gap-6">
                    {/* Start Alignment */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Start Align</p>
                            <p className="text-xs text-muted-foreground">Text aligns to top</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png"
                            fallback="LS"
                            label="Start"
                            description="Top aligned"
                            position="left"
                            align="start"
                            size="lg"
                        />
                    </div>

                    {/* Center Alignment */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">Center Align</p>
                            <p className="text-xs text-muted-foreground">Text centered vertically</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png"
                            fallback="LC"
                            label="Center"
                            description="Centered"
                            position="left"
                            align="center"
                            size="lg"
                        />
                    </div>

                    {/* End Alignment */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">End Align</p>
                            <p className="text-xs text-muted-foreground">Text aligns to bottom</p>
                        </div>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png"
                            fallback="LE"
                            label="End"
                            description="Bottom aligned"
                            position="left"
                            align="end"
                            size="lg"
                        />
                    </div>
                </div>
            </div>

            {/* Bottom Position Alignments */}
            <div>
                <h3 className="font-bold text-xl mb-2">Bottom Position Alignments</h3>
                <p className="text-sm text-muted-foreground mb-6">Text appears below avatar. Alignment controls horizontal positioning of the text block.</p>
                <div className="border rounded-lg p-8 bg-muted/30">
                    <div className="flex gap-12 justify-around">
                        {/* Start Alignment */}
                        <div className="flex flex-col items-center">
                            <div className="mb-4 text-center">
                                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">Start Align</p>
                                <p className="text-xs text-muted-foreground">Text aligns left</p>
                            </div>
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png"
                                fallback="BS"
                                label="Start"
                                description="Left aligned"
                                position="bottom"
                                align="start"
                                size="lg"
                            />
                        </div>

                        {/* Center Alignment */}
                        <div className="flex flex-col items-center">
                            <div className="mb-4 text-center">
                                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">Center Align</p>
                                <p className="text-xs text-muted-foreground">Text centered</p>
                            </div>
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                                fallback="BC"
                                label="Center"
                                description="Centered"
                                position="bottom"
                                align="center"
                                size="lg"
                            />
                        </div>

                        {/* End Alignment */}
                        <div className="flex flex-col items-center">
                            <div className="mb-4 text-center">
                                <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase tracking-wide">End Align</p>
                                <p className="text-xs text-muted-foreground">Text aligns right</p>
                            </div>
                            <AvatarPro
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png"
                                fallback="BE"
                                label="End"
                                description="Right aligned"
                                position="bottom"
                                align="end"
                                size="lg"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Reference Table */}
            <div className="border rounded-lg p-6 bg-muted/20">
                <h4 className="font-semibold mb-4">Alignment Quick Reference</h4>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-b">
                            <tr>
                                <th className="text-left py-2 px-3 font-semibold">Position</th>
                                <th className="text-left py-2 px-3 font-semibold">Start</th>
                                <th className="text-left py-2 px-3 font-semibold">Center</th>
                                <th className="text-left py-2 px-3 font-semibold">End</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">Right</td>
                                <td className="py-2 px-3">Text at top</td>
                                <td className="py-2 px-3">Text centered</td>
                                <td className="py-2 px-3">Text at bottom</td>
                            </tr>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">Left</td>
                                <td className="py-2 px-3">Text at top</td>
                                <td className="py-2 px-3">Text centered</td>
                                <td className="py-2 px-3">Text at bottom</td>
                            </tr>
                            <tr className="border-b">
                                <td className="py-2 px-3 font-medium">Top</td>
                                <td className="py-2 px-3">Text at left</td>
                                <td className="py-2 px-3">Text centered</td>
                                <td className="py-2 px-3">Text at right</td>
                            </tr>
                            <tr>
                                <td className="py-2 px-3 font-medium">Bottom</td>
                                <td className="py-2 px-3">Text at left</td>
                                <td className="py-2 px-3">Text centered</td>
                                <td className="py-2 px-3">Text at right</td>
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

// Right position with different alignments
<AvatarPro
  src="..."
  fallback="RS"
  label="Start Alignment"
  description="Text at top"
  position="right"
  align="start"
  size="lg"
/>

// Top position with different alignments
<AvatarPro
  src="..."
  fallback="TS"
  label="Start"
  description="Text at left"
  position="top"
  align="start"
  size="lg"
/>

// Left position with different alignments
<AvatarPro
  src="..."
  fallback="LS"
  label="Start"
  description="Text at top"
  position="left"
  align="start"
  size="lg"
/>

// Bottom position with different alignments
<AvatarPro
  src="..."
  fallback="BS"
  label="Start"
  description="Text at left"
  position="bottom"
  align="start"
  size="lg"
/>`,
            },
            description: {
                story: 'Demonstrates all alignment options (start, center, end) across all four positions (right, left, top, bottom). Each position has different alignment behavior: horizontal positions (left/right) align vertically, while vertical positions (top/bottom) align horizontally.'
            }
        }
    }
};

// Gap size variations
export const GapSizes: Story = {
    render: () => (
        <div className="space-y-12 p-6">
            {/* Horizontal Gaps Section */}
            <div>
                <h3 className="font-bold text-xl mb-2">Horizontal Gaps (Right Position)</h3>
                <p className="text-sm text-muted-foreground mb-6">Control spacing between avatar and text when positioned right</p>
                <div className="grid grid-cols-2 gap-6">
                    {/* None Gap */}
                    <div className="border rounded-lg p-4 bg-muted/30">
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Gap: None (gap-0)</p>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="N"
                            label="No Gap"
                            description="Avatar and text touch"
                            position="right"
                            gap="none"
                            size="lg"
                        />
                    </div>

                    {/* Small Gap */}
                    <div className="border rounded-lg p-4 bg-muted/30">
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Gap: Small (gap-2)</p>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="S"
                            label="Small Gap"
                            description="Minimal spacing"
                            position="right"
                            gap="sm"
                            size="lg"
                        />
                    </div>

                    {/* Medium Gap */}
                    <div className="border rounded-lg p-4 bg-muted/30">
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Gap: Medium (gap-3)</p>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="M"
                            label="Medium Gap"
                            description="Balanced spacing"
                            position="right"
                            gap="md"
                            size="lg"
                        />
                    </div>

                    {/* Large Gap */}
                    <div className="border rounded-lg p-4 bg-muted/30">
                        <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Gap: Large (gap-4)</p>
                        <AvatarPro
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                            fallback="L"
                            label="Large Gap"
                            description="Generous spacing"
                            position="right"
                            gap="lg"
                            size="lg"
                        />
                    </div>
                </div>
            </div>

            {/* Vertical Gaps Section */}
            <div>
                <h3 className="font-bold text-xl mb-2">Vertical Gaps (Bottom Position)</h3>
                <p className="text-sm text-muted-foreground mb-6">Control spacing between avatar and text when positioned below</p>
                <div className="border rounded-lg p-8 bg-muted/30">
                    <div className="flex flex-wrap items-start justify-around gap-12">
                        {/* None Gap */}
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wide">None</p>
                            <div className="h-48">
                                <AvatarPro
                                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                                    fallback="N"
                                    label="None"
                                    description="No spacing"
                                    position="bottom"
                                    gap="none"
                                    size="lg"
                                />
                            </div>
                        </div>

                        {/* Small Gap */}
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wide">Small</p>
                            <div className="h-48">
                                <AvatarPro
                                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                                    fallback="S"
                                    label="Small"
                                    description="Tight spacing"
                                    position="bottom"
                                    gap="sm"
                                    size="lg"
                                />
                            </div>
                        </div>

                        {/* Medium Gap */}
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wide">Medium</p>
                            <div className="h-48">
                                <AvatarPro
                                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                                    fallback="M"
                                    label="Medium"
                                    description="Default spacing"
                                    position="bottom"
                                    gap="md"
                                    size="lg"
                                />
                            </div>
                        </div>

                        {/* Large Gap */}
                        <div className="flex flex-col items-center">
                            <p className="text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wide">Large</p>
                            <div className="h-48">
                                <AvatarPro
                                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png"
                                    fallback="L"
                                    label="Large"
                                    description="Open spacing"
                                    position="bottom"
                                    gap="lg"
                                    size="lg"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Reference */}
            <div className="border rounded-lg p-6 bg-muted/20">
                <h4 className="font-semibold mb-4">Gap Size Reference</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                        <span className="font-semibold">None</span>
                        <p className="text-xs text-muted-foreground">gap-0 (0px)</p>
                    </div>
                    <div>
                        <span className="font-semibold">Small</span>
                        <p className="text-xs text-muted-foreground">gap-2 (8px)</p>
                    </div>
                    <div>
                        <span className="font-semibold">Medium</span>
                        <p className="text-xs text-muted-foreground">gap-3 (12px)</p>
                    </div>
                    <div>
                        <span className="font-semibold">Large</span>
                        <p className="text-xs text-muted-foreground">gap-4 (16px)</p>
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `// Right position with gap control
<AvatarPro
  src="..."
  fallback="M"
  label="Medium Gap"
  description="Balanced spacing"
  position="right"
  gap="md"
  size="lg"
/>

// Bottom position with gap control
<AvatarPro
  src="..."
  fallback="M"
  label="Medium"
  description="Default spacing"
  position="bottom"
  gap="md"
  size="lg"
/>

// All available gap sizes
<AvatarPro ... gap="none" />  {/* gap-0 - 0px */}
<AvatarPro ... gap="sm" />    {/* gap-2 - 8px */}
<AvatarPro ... gap="md" />    {/* gap-3 - 12px */}
<AvatarPro ... gap="lg" />    {/* gap-4 - 16px */}`,
            },
            description: {
                story: 'Demonstrates gap size variations for both horizontal (right position) and vertical (bottom position) layouts. Each gap level provides proportionally more spacing, allowing fine-tuned control over the distance between avatar and text content.'
            }
        }
    }
};

// Composite pattern examples
export const CompositePattern: Story = {
    render: () => (
        <div className="space-y-12 p-6">
            {/* Section 1: Basic Composite Pattern */}
            <div>
                <h3 className="font-bold text-xl mb-2">Basic Composite Pattern</h3>
                <p className="text-sm text-muted-foreground mb-6">Use AvatarProGroup as a flexible container with individual atomic components</p>
                <div className="space-y-4 border rounded-lg p-6 bg-muted/30">
                    <AvatarProGroup position="right" align="start" gap="md">
                        <AvatarPro 
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" 
                            fallback="CP"
                            size="lg"
                        />
                        <div className="space-y-1">
                            <AvatarProLabel size="lg" className="font-semibold">Custom Composite</AvatarProLabel>
                            <AvatarProDescription size="lg">Built with atomic components</AvatarProDescription>
                        </div>
                    </AvatarProGroup>
                </div>
            </div>

            {/* Section 2: Custom Styling */}
            <div>
                <h3 className="font-bold text-xl mb-2">Styling Individual Components</h3>
                <p className="text-sm text-muted-foreground mb-6">Each atomic component can be styled independently for custom designs</p>
                <div className="space-y-4 border rounded-lg p-6 bg-muted/30">
                    <AvatarProGroup position="right" align="center" gap="md">
                        <AvatarPro 
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" 
                            fallback="SL"
                            size="lg"
                            className="ring-2 ring-blue-500"
                        />
                        <div className="space-y-1">
                            <AvatarProLabel 
                                size="lg" 
                                className="font-bold text-blue-600"
                            >
                                Styled Label
                            </AvatarProLabel>
                            <AvatarProDescription 
                                size="lg" 
                                className="text-blue-500/70"
                            >
                                Custom color and styling applied
                            </AvatarProDescription>
                        </div>
                    </AvatarProGroup>
                </div>
            </div>

            {/* Section 3: Multiple Descriptions */}
            <div>
                <h3 className="font-bold text-xl mb-2">Multiple Content Layers</h3>
                <p className="text-sm text-muted-foreground mb-6">Combine multiple descriptions or add custom elements for rich information</p>
                <div className="space-y-4 border rounded-lg p-6 bg-muted/30">
                    <AvatarProGroup position="right" align="start" gap="md">
                        <AvatarPro 
                            src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png" 
                            fallback="ML"
                            size="lg"
                        />
                        <div className="space-y-2">
                            <AvatarProLabel size="lg" className="font-semibold">Multiple Layers</AvatarProLabel>
                            <AvatarProDescription size="lg">Primary description</AvatarProDescription>
                            <AvatarProDescription size="sm" className="text-muted-foreground">
                                Secondary description with more details
                            </AvatarProDescription>
                            <div className="flex gap-2 pt-1">
                                <span className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded font-medium">
                                    Active
                                </span>
                                <span className="inline-block px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                                    Verified
                                </span>
                            </div>
                        </div>
                    </AvatarProGroup>
                </div>
            </div>

            {/* Section 4: Different Positions with Alignment */}
            <div>
                <h3 className="font-bold text-xl mb-2">Position & Alignment Control</h3>
                <p className="text-sm text-muted-foreground mb-6">Combine positioning and alignment for precise layout control</p>
                <div className="grid grid-cols-2 gap-6">
                    {/* Left Position */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <p className="text-xs text-muted-foreground mb-3 font-medium">Left Position - Center Align</p>
                        <AvatarProGroup position="left" align="center" gap="lg">
                            <div className="text-right space-y-1">
                                <AvatarProLabel size="md" className="font-semibold">Left Layout</AvatarProLabel>
                                <AvatarProDescription size="md">Text precedes avatar</AvatarProDescription>
                            </div>
                            <AvatarPro 
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png" 
                                fallback="LL"
                                size="lg"
                            />
                        </AvatarProGroup>
                    </div>

                    {/* Top Position */}
                    <div className="border rounded-lg p-6 bg-muted/30">
                        <p className="text-xs text-muted-foreground mb-3 font-medium">Top Position - Center Align</p>
                        <div className="flex justify-center">
                            <AvatarProGroup position="top" align="center" gap="sm">
                                <div className="text-center space-y-1">
                                    <AvatarProLabel size="md" className="font-semibold">Top Layout</AvatarProLabel>
                                    <AvatarProDescription size="md">Text above avatar</AvatarProDescription>
                                </div>
                                <AvatarPro 
                                    src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png" 
                                    fallback="TL"
                                    size="lg"
                                />
                            </AvatarProGroup>
                        </div>
                    </div>
                </div>
            </div>

            {/* Section 5: Complex Composite */}
            <div>
                <h3 className="font-bold text-xl mb-2">Advanced Composite Pattern</h3>
                <p className="text-sm text-muted-foreground mb-6">Wrap with additional elements for richer interactions</p>
                <div className="space-y-4 border rounded-lg p-6 bg-muted/30">
                    <AvatarProGroup position="right" align="start" gap="md">
                        <div className="relative">
                            <AvatarPro 
                                src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png" 
                                fallback="AD"
                                size="lg"
                            />
                            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
                        </div>
                        <div className="space-y-2 flex-1">
                            <div className="flex items-center justify-between">
                                <AvatarProLabel size="lg" className="font-semibold">Advanced Design</AvatarProLabel>
                                <span className="text-xs px-2 py-1 bg-amber-100 text-amber-700 rounded font-medium">
                                    Online
                                </span>
                            </div>
                            <AvatarProDescription size="lg">UI/UX Designer</AvatarProDescription>
                            <AvatarProDescription size="sm" className="text-muted-foreground">
                                Available for collaboration
                            </AvatarProDescription>
                        </div>
                    </AvatarProGroup>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            source: {
                code: `import { AvatarPro, AvatarProGroup, AvatarProLabel, AvatarProDescription } from '@c4/reactui';

// Basic composite with flexible layout
<AvatarProGroup position="right" align="start" gap="md">
  <AvatarPro src="..." fallback="CP" size="lg" />
  <div className="space-y-1">
    <AvatarProLabel size="lg" className="font-semibold">
      Custom Composite
    </AvatarProLabel>
    <AvatarProDescription size="lg">
      Built with atomic components
    </AvatarProDescription>
  </div>
</AvatarProGroup>

// Advanced composite with status indicator
<AvatarProGroup position="right" align="start" gap="md">
  <div className="relative">
    <AvatarPro src="..." fallback="AD" size="lg" />
    <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></span>
  </div>
  <div className="space-y-2 flex-1">
    <div className="flex items-center justify-between">
      <AvatarProLabel size="lg" className="font-semibold">
        Advanced Design
      </AvatarProLabel>
      <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded font-medium">
        Online
      </span>
    </div>
    <AvatarProDescription size="lg">
      UI/UX Designer
    </AvatarProDescription>
    <AvatarProDescription size="sm" className="text-muted-foreground">
      Available for collaboration
    </AvatarProDescription>
  </div>
</AvatarProGroup>

// Left-positioned composite
<AvatarProGroup position="left" align="center" gap="lg">
  <div className="text-right space-y-1">
    <AvatarProLabel size="lg">Left Layout</AvatarProLabel>
    <AvatarProDescription size="lg">Text precedes avatar</AvatarProDescription>
  </div>
  <AvatarPro src="..." fallback="LL" size="lg" />
</AvatarProGroup>`,
            },
            description: {
                story: 'Demonstrates the compositional pattern using AvatarProGroup, AvatarProLabel, and AvatarProDescription. This pattern provides maximum flexibility for custom designs, allowing independent styling of each component and unlimited combinations of layouts, content layers, and interactive elements.'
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
