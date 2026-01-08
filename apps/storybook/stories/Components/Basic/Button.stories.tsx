import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@c4/reactui/components/ui/Button';
import { PlaySquareIcon, LoaderCircleIcon } from "@c4/shad-icons";

interface ButtonPlaygroundProps {
  variant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size: 'sm' | 'default' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';
  disabled: boolean;
  children: string;
  showIcon: boolean;
  iconPosition: 'left' | 'right' | 'only';
  loading: boolean;
  asChild: boolean;
  className: string;
}

const meta: Meta<ButtonPlaygroundProps> = {
  title: 'Components/Basic/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component built with class-variance-authority (CVA) for type-safe variants and Radix UI Slot for flexible composition. Supports multiple variants, sizes, loading states, and accessibility features.'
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
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
      description: 'Visual style variant for different contexts and actions',
      defaultValue: 'default',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'default', 'lg', 'icon', 'icon-sm', 'icon-lg'],
      description: 'Size variant affecting padding, font size, and overall dimensions',
      defaultValue: 'default',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button and prevents user interaction',
      defaultValue: false,
    },
    children: {
      control: 'text',
      description: 'The content to display inside the button',
      defaultValue: 'Button',
    },
    showIcon: {
      control: 'boolean',
      description: 'Show an icon alongside the button text',
      defaultValue: false,
    },
    iconPosition: {
      control: { type: 'select' },
      options: ['left', 'right', 'only'],
      description: 'Position of the icon relative to text',
      defaultValue: 'left',
    },
    loading: {
      control: 'boolean',
      description: 'Show loading spinner and disable interaction',
      defaultValue: false,
    },
    asChild: {
      control: 'boolean',
      description: 'Render as a different element using Radix Slot pattern',
      defaultValue: false,
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes for custom styling',
    },
  },
  args: {
    variant: 'default',
    size: 'default',
    disabled: false,
    children: 'Button',
    showIcon: false,
    iconPosition: 'left',
    loading: false,
    asChild: false,
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const getIconSize = () => {
      switch (args.size) {
        case 'sm':
        case 'icon-sm':
          return 'size-3.5';
        case 'lg':
        case 'icon-lg':
          return 'size-5';
        default:
          return 'size-4';
      }
    };

    const renderButtonContent = () => {
      if (args.loading) {
        return (
          <>
            <LoaderCircleIcon className={`animate-spin -ml-1 mr-2 ${getIconSize()}`} />
            {args.children}
          </>
        );
      }

      if (args.iconPosition === 'only') {
        return <PlaySquareIcon className={getIconSize()} />;
      }

      if (args.showIcon) {
        if (args.iconPosition === 'left') {
          return (
            <>
              <PlaySquareIcon className={`-ml-1 mr-2 ${getIconSize()}`} />
              {args.children}
            </>
          );
        } else {
          return (
            <>
              {args.children}
              <PlaySquareIcon className={`ml-2 -mr-1 ${getIconSize()}`} />
            </>
          );
        }
      }

      return args.children;
    };

    return (
      <div className="space-y-4">
        <Button
          variant={args.variant}
          size={args.size === 'icon' || args.size === 'icon-sm' || args.size === 'icon-lg' ? 'default' : args.size}
          disabled={args.disabled || args.loading}
          className={args.className}
          asChild={args.asChild}
        >
          {renderButtonContent()}
        </Button>

        <div className="text-sm text-muted-foreground">
          <p><strong>Current Configuration:</strong></p>
          <ul className="mt-1 space-y-1">
            <li>Variant: {args.variant}</li>
            <li>Size: {args.size}</li>
            <li>Disabled: {args.disabled ? 'Yes' : 'No'}</li>
            <li>Loading: {args.loading ? 'Yes' : 'No'}</li>
            <li>Icon: {args.showIcon ? `${args.iconPosition} position` : 'None'}</li>
          </ul>
        </div>
      </div>
    );
  },
  args: {
    variant: 'default',
    size: 'default',
    disabled: false,
    children: 'Playground Button',
    showIcon: false,
    iconPosition: 'left',
    loading: false,
    asChild: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive playground to experiment with all button features and customization options.'
      },
      source: {
        code: `import * as React from 'react';
import { Button } from '@/components/ui/Button';
import { PlaySquareIcon, LoaderCircleIcon } from "@c4/shad-icons";

interface ButtonPlaygroundProps {
  variant: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size: 'sm' | 'default' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg';
  disabled: boolean;
  children: string;
  showIcon: boolean;
  iconPosition: 'left' | 'right' | 'only';
  loading: boolean;
  asChild: boolean;
  className: string;
}

export default function ButtonPlayground({
  variant = 'default',
  size = 'default',
  disabled = false,
  children = 'Button',
  showIcon = false,
  iconPosition = 'left',
  loading = false,
  asChild = false,
  className = ''
}: ButtonPlaygroundProps) {
  const getIconSize = () => {
    switch (size) {
      case 'sm':
      case 'icon-sm':
        return 'size-3.5';
      case 'lg':
      case 'icon-lg':
        return 'size-5';
      default:
        return 'size-4';
    }
  };

  const renderButtonContent = () => {
    if (loading) {
      return (
        <>
          <LoaderCircleIcon className={\`animate-spin -ml-1 mr-2 \${getIconSize()}\`} />
          {children}
        </>
      );
    }

    if (iconPosition === 'only') {
      return <PlaySquareIcon className={getIconSize()} />;
    }

    if (showIcon) {
      if (iconPosition === 'left') {
        return (
          <>
            <PlaySquareIcon className={\`-ml-1 mr-2 \${getIconSize()}\`} />
            {children}
          </>
        );
      } else {
        return (
          <>
            {children}
            <PlaySquareIcon className={\`ml-2 -mr-1 \${getIconSize()}\`} />
          </>
        );
      }
    }

    return children;
  };

  return (
    <Button
      variant={variant}
      size={size === 'icon' || size === 'icon-sm' || size === 'icon-lg' ? 'default' : size}
      disabled={disabled || loading}
      className={className}
      asChild={asChild}
    >
      {renderButtonContent()}
    </Button>
  );
}`
      }
    }
  }
};

export const Default: Story = {
  args: {
    children: 'Button'
  },
  parameters: {
    // Force the panel to be visible for testing
    layout: 'centered',
    docs: {
      description: {
        story: 'The default button variant with standard styling and behavior.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function Default() {
  return (
    <Button>Button</Button>
  );
}`
      }
    }
  },
  tags: ['core']
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary'
  },
  parameters: {
    docs: {
      description: {
        story: 'Secondary button variant for less prominent actions.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function Secondary() {
  return (
    <Button variant="secondary">Secondary</Button>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Destructive'
  },
  parameters: {
    docs: {
      description: {
        story: 'Destructive button variant for dangerous or destructive actions.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function Destructive() {
  return (
    <Button variant="destructive">Destructive</Button>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline'
  },
  parameters: {
    docs: {
      description: {
        story: 'Outline button variant with border and transparent background.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function Outline() {
  return (
    <Button variant="outline">Outline</Button>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost'
  },
  parameters: {
    docs: {
      description: {
        story: 'Ghost button variant with minimal styling for subtle actions.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function Ghost() {
  return (
    <Button variant="ghost">Ghost</Button>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const Link: Story = {
  args: {
    variant: 'link',
    children: 'Link'
  },
  parameters: {
    docs: {
      description: {
        story: 'Link button variant that appears as text with hover effects.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function Link() {
  return (
    <Button variant="link">Link</Button>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const ExtraSmall: Story = {
  render: () => (
    <Button className='h-7 px-2 py-1 text-xs'>Extra Small</Button>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Extra small button size using custom className for compact layouts.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function ExtraSmall() {
  return (
    <Button className="h-7 px-2 py-1 text-xs">Extra Small</Button>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small'
  },
  parameters: {
    docs: {
      description: {
        story: 'Small button size for secondary actions and compact spaces.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function Small() {
  return (
    <Button size="sm">Small</Button>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large'
  },
  parameters: {
    docs: {
      description: {
        story: 'Large button size for primary actions and prominent calls-to-action.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function Large() {
  return (
    <Button size="lg">Large</Button>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const Icon: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button className="size-7" aria-label="Play"><PlaySquareIcon className="size-3.5" /></Button>
      <Button size="icon-sm" aria-label="Play"><PlaySquareIcon /></Button>
      <Button size="icon" aria-label="Play"><PlaySquareIcon /></Button>
      <Button size="icon-lg" aria-label="Play"><PlaySquareIcon /></Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Icon-only buttons in various sizes for compact icon actions.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';
import { PlaySquareIcon } from "@c4/shad-icons";

export default function Icon() {
  return (
    <div className="flex items-center gap-2">
      <Button className="size-7" aria-label="Play">
        <PlaySquareIcon className="size-3.5" />
      </Button>
      <Button size="icon-sm" aria-label="Play">
        <PlaySquareIcon />
      </Button>
      <Button size="icon" aria-label="Play">
        <PlaySquareIcon />
      </Button>
      <Button size="icon-lg" aria-label="Play">
        <PlaySquareIcon />
      </Button>
    </div>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button disabled>Default</Button>
      <Button variant="secondary" disabled>Secondary</Button>
      <Button variant="destructive" disabled>Destructive</Button>
      <Button variant="outline" disabled>Outline</Button>
      <Button variant="ghost" disabled>Ghost</Button>
      <Button variant="link" disabled>Link</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Disabled state for all button variants to show inactive appearance.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function Disabled() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button disabled>Default</Button>
      <Button variant="secondary" disabled>Secondary</Button>
      <Button variant="destructive" disabled>Destructive</Button>
      <Button variant="outline" disabled>Outline</Button>
      <Button variant="ghost" disabled>Ghost</Button>
      <Button variant="link" disabled>Link</Button>
    </div>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of all button variants in a single view for comparison.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function AllVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

// Showcase all sizes
export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button className='h-7 px-2 py-1 text-xs'>Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Showcase of all button sizes for size comparison and hierarchy.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function AllSizes() {
  return (
    <div className="flex items-center gap-2">
      <Button className="h-7 px-2 py-1 text-xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

// Interactive states showcase
export const InteractiveStates: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 max-w-lg">
      <div className="space-y-2">
        <h4 className="text-sm font-medium">Normal State</h4>
        <div className="flex gap-2">
          <Button>Hover me</Button>
          <Button variant="outline">Focus me</Button>
        </div>
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-medium">Disabled State</h4>
        <div className="flex gap-2">
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>Disabled Outline</Button>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Demonstration of interactive states including hover, focus, and disabled.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';

export default function InteractiveStates() {
  return (
    <div className="grid grid-cols-2 gap-4 max-w-lg">
      <div className="space-y-2">
        <h4 className="text-sm font-medium">Normal State</h4>
        <div className="flex gap-2">
          <Button>Hover me</Button>
          <Button variant="outline">Focus me</Button>
        </div>
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-medium">Disabled State</h4>
        <div className="flex gap-2">
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>Disabled Outline</Button>
        </div>
      </div>
    </div>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

// Loading state (if implemented)
export const WithLoading: Story = {
  render: () => (
    <div className="flex gap-2">
      <Button>
        <LoaderCircleIcon className="animate-spin -ml-1 mr-2 size-4" />
        Loading...
      </Button>
      <Button variant="outline">
        <LoaderCircleIcon className="animate-spin -ml-1 mr-2 size-4" />
        Loading...
      </Button>
      <Button disabled>
        <LoaderCircleIcon className="animate-spin -ml-1 mr-2 size-4" />
        Loading...
      </Button>
      <Button variant="outline" disabled>
        <LoaderCircleIcon className="animate-spin -ml-1 mr-2 size-4" />
        Loading...
      </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Buttons with loading spinners to indicate processing states.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';
import { LoaderCircleIcon } from "@c4/shad-icons";

export default function WithLoading() {
  return (
    <div className="flex gap-2">
      <Button>
        <LoaderCircleIcon className="animate-spin -ml-1 mr-2 size-4" />
        Loading...
      </Button>
      <Button variant="outline">
        <LoaderCircleIcon className="animate-spin -ml-1 mr-2 size-4" />
        Loading...
      </Button>
      <Button disabled>
        <LoaderCircleIcon className="animate-spin -ml-1 mr-2 size-4" />
        Loading...
      </Button>
      <Button variant="outline" disabled>
        <LoaderCircleIcon className="animate-spin -ml-1 mr-2 size-4" />
        Loading...
      </Button>
    </div>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};

// Accessibility examples
export const Accessibility: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <div>
        <h4 className="text-sm font-medium mb-2">Screen Reader Friendly</h4>
        <Button aria-label="Delete item permanently">
          <PlaySquareIcon />
        </Button>
      </div>
      <div>
        <h4 className="text-sm font-medium mb-2">Keyboard Navigation</h4>
        <div className="flex gap-2">
          <Button>Tab to me</Button>
          <Button>Then to me</Button>
          <Button>Finally here</Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Use Tab to navigate, Enter/Space to activate
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Accessibility examples including ARIA labels and keyboard navigation.'
      },
      source: {
        code: `import { Button } from '@/components/ui/Button';
import { PlaySquareIcon } from "@c4/shad-icons";

export default function Accessibility() {
  return (
    <div className="space-y-4 max-w-md">
      <div>
        <h4 className="text-sm font-medium mb-2">Screen Reader Friendly</h4>
        <Button aria-label="Delete item permanently">
          <PlaySquareIcon />
        </Button>
      </div>
      <div>
        <h4 className="text-sm font-medium mb-2">Keyboard Navigation</h4>
        <div className="flex gap-2">
          <Button>Tab to me</Button>
          <Button>Then to me</Button>
          <Button>Finally here</Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Use Tab to navigate, Enter/Space to activate
        </p>
      </div>
    </div>
  );
}`
      }
    }
  },
  tags: ['edge-cases']
};