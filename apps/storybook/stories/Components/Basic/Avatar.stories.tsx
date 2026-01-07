import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@c4/reactui/components/ui/avatar';
import { Button } from '@c4/reactui/components/ui/Button';

interface AvatarPlaygroundProps {
  src: string;
  alt: string;
  fallback: string;
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape: 'circle' | 'square' | 'rounded';
  showBadge: boolean;
  badgeColor: 'green' | 'red' | 'yellow' | 'blue';
  delayMs: number;
  showLoadingState: boolean;
}

const sizeClasses = {
  xs: 'h-6 w-6', // 24px
  sm: 'h-8 w-8', // 32px  
  md: 'h-10 w-10', // 40px (default)
  lg: 'h-14 w-14', // 56px
  xl: 'h-20 w-20', // 80px
};

const shapeClasses = {
  circle: 'rounded-full',
  square: 'rounded-none',
  rounded: 'rounded-lg',
};

const badgeColors = {
  green: 'bg-green-500',
  red: 'bg-red-500', 
  yellow: 'bg-yellow-500',
  blue: 'bg-primary-alt',
};

const meta: Meta<AvatarPlaygroundProps> = {
  title: 'Components/Basic/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'An image element with a fallback for representing the user. Built on Radix UI Avatar primitive with proper loading states, fallbacks, and TypeScript support.'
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
    src: {
      control: 'text',
      description: 'Image source URL',
      name: 'Image Source',
    },
    alt: {
      control: 'text', 
      description: 'Alternative text for accessibility',
      name: 'Alt Text',
    },
    fallback: {
      control: 'text',
      description: 'Fallback text when image fails to load (usually initials)',
      name: 'Fallback Text',
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Avatar size variant',
      name: 'Size',
    },
    shape: {
      control: { type: 'select' },
      options: ['circle', 'square', 'rounded'],
      description: 'Avatar shape variant',
      name: 'Shape',
    },
    showBadge: {
      control: 'boolean',
      description: 'Show status badge indicator',
      name: 'Show Badge',
    },
    badgeColor: {
      control: { type: 'select' },
      options: ['green', 'red', 'yellow', 'blue'],
      description: 'Badge color for status indication',
      name: 'Badge Color',
    },
    delayMs: {
      control: { type: 'number', min: 0, max: 2000, step: 100 },
      description: 'Delay in milliseconds before showing fallback',
      name: 'Fallback Delay (ms)',
    },
    showLoadingState: {
      control: 'boolean',
      description: 'Show loading state example with broken image',
      name: 'Show Loading State',
    },
  },
  args: {
    src: 'https://github.com/shadcn.png',
    alt: '@shadcn',
    fallback: 'CN',
    size: 'md',
    shape: 'circle',
    showBadge: false,
    badgeColor: 'green',
    delayMs: 0,
    showLoadingState: false,
  },
};

export default meta;
type Story = StoryObj<AvatarPlaygroundProps>;

// Playground component function
const AvatarPlaygroundComponent = (args: AvatarPlaygroundProps) => {
  const [loadingStatus, setLoadingStatus] = useState<'idle' | 'loading' | 'loaded' | 'error'>('idle');

  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <Avatar className={`${sizeClasses[args.size]} ${shapeClasses[args.shape]}`}>
          <AvatarImage
            src={args.showLoadingState ? 'https://invalid-url-for-testing.com/broken.jpg' : args.src}
            alt={args.alt}
            onLoadingStatusChange={setLoadingStatus}
          />
          <AvatarFallback delayMs={args.delayMs}>
            {args.fallback}
          </AvatarFallback>
        </Avatar>
        {args.showBadge && (
          <div className={`absolute -bottom-0 -right-0 h-3 w-3 rounded-full border-2 border-background ${badgeColors[args.badgeColor]}`} />
        )}
      </div>
      {args.showLoadingState && (
        <div className="text-sm text-muted-foreground">
          Status: {loadingStatus}
        </div>
      )}
    </div>
  );
};

export const Playground: Story = {
  render: (args: AvatarPlaygroundProps) => <AvatarPlaygroundComponent {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Interactive playground to test all avatar features and configurations.'
      },
      source: {
        code: `import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@c4/reactui/components/ui/avatar';

const sizeClasses = {
  xs: 'h-6 w-6',
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
  xl: 'h-20 w-20',
};

const shapeClasses = {
  circle: 'rounded-full',
  square: 'rounded-none',
  rounded: 'rounded-lg',
};

const badgeColors = {
  green: 'bg-green-500',
  red: 'bg-red-500',
  yellow: 'bg-yellow-500',
  blue: 'bg-primary-alt',
};

export default function AvatarPlayground() {
  const [loadingStatus, setLoadingStatus] = useState<'idle' | 'loading' | 'loaded' | 'error'>('idle');

  // Example props - customize these in your implementation
  const size = 'md';
  const shape = 'circle';
  const showBadge = true;
  const badgeColor = 'green';
  const delayMs = 0;
  const showLoadingState = false;

  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <Avatar className={\`\${sizeClasses[size]} \${shapeClasses[shape]}\`}>
          <AvatarImage
            src={showLoadingState ? 'https://invalid-url-for-testing.com/broken.jpg' : 'https://github.com/shadcn.png'}
            alt="@shadcn"
            onLoadingStatusChange={setLoadingStatus}
          />
          <AvatarFallback delayMs={delayMs}>
            CN
          </AvatarFallback>
        </Avatar>
        {showBadge && (
          <div className={\`absolute -bottom-0 -right-0 h-3 w-3 rounded-full border-2 border-background \${badgeColors[badgeColor]}\`} />
        )}
      </div>
      {showLoadingState && (
        <div className="text-sm text-muted-foreground">
          Status: {loadingStatus}
        </div>
      )}
    </div>
  );
}`,
      },
    }
  }
};

// Default avatar component function (avoids naming conflicts)
const AvatarDefaultComponent = () => (
  <Avatar>
    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
    <AvatarFallback>CN</AvatarFallback>
  </Avatar>
);

// Default avatar
export const Default: Story = {
  render: () => <AvatarDefaultComponent />,
  tags: ['core'],
  parameters: {
    docs: {
      description: {
        story: 'The default avatar with image and fallback initials.',
      },
      source: {
        code: `import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";

export default function DefaultAvatar() {
  return (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  );
}`,
      },
    },
  },
};

// Avatar with fallback component function
const AvatarWithFallbackComponent = () => (
  <Avatar>
    <AvatarImage src="https://broken-link-example.com/avatar.jpg" alt="Broken Image" />
    <AvatarFallback className='dark:bg-theme-muted'>AB</AvatarFallback>
  </Avatar>
);

// Avatar with fallback (broken image)
export const WithFallback: Story = {
  render: () => <AvatarWithFallbackComponent />,
  tags: ['edge-cases'],
  parameters: {
    docs: {
      description: {
        story: 'Avatar showing fallback when image fails to load.',
      },
      source: {
        code: `import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";

export default function AvatarWithFallback() {
  return (
    <Avatar>
      <AvatarImage src="https://broken-link-example.com/avatar.jpg" alt="Broken Image" />
      <AvatarFallback className='dark:bg-theme-muted'>AB</AvatarFallback>
    </Avatar>
  );
}`,
      },
    },
  },
};

// Different sizes component function
const AvatarSizesComponent = () => (
  <div className="flex items-center gap-4">
    <div className="text-center">
      <Avatar className="h-5 w-5">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback className="text-xs">XS</AvatarFallback>
      </Avatar>
      <p className="text-xs mt-1">Extra Small</p>
    </div>
    <div className="text-center">
      <Avatar className="h-8 w-8">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback className="text-xs">S</AvatarFallback>
      </Avatar>
      <p className="text-xs mt-1">Small</p>
    </div>
    <div className="text-center">
      <Avatar className="h-10 w-10">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>M</AvatarFallback>
      </Avatar>
      <p className="text-xs mt-1">Medium</p>
    </div>
    <div className="text-center">
      <Avatar className="h-12 w-12">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>L</AvatarFallback>
      </Avatar>
      <p className="text-xs mt-1">Large</p>
    </div>
    <div className="text-center">
      <Avatar className="h-20 w-20">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback className="text-lg">XL</AvatarFallback>
      </Avatar>
      <p className="text-xs mt-1">Extra Large</p>
    </div>
  </div>
);

// Different sizes
export const Sizes: StoryObj<typeof Avatar> = {
  render: () => <AvatarSizesComponent />,
  tags: ['edge-cases'],
  parameters: {
    docs: {
      description: {
        story: 'Different avatar sizes from extra small to extra large.',
      },
      source: {
        code: `import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";

export default function AvatarSizes() {
  return (
    <div className="flex items-center gap-4">
      <div className="text-center">
        <Avatar className="h-5 w-5">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback className="text-xs">XS</AvatarFallback>
        </Avatar>
        <p className="text-xs mt-1">Extra Small</p>
      </div>
      <div className="text-center">
        <Avatar className="h-8 w-8">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback className="text-xs">S</AvatarFallback>
        </Avatar>
        <p className="text-xs mt-1">Small</p>
      </div>
      <div className="text-center">
        <Avatar className="h-10 w-10">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>M</AvatarFallback>
        </Avatar>
        <p className="text-xs mt-1">Medium</p>
      </div>
      <div className="text-center">
        <Avatar className="h-12 w-12">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>L</AvatarFallback>
        </Avatar>
        <p className="text-xs mt-1">Large</p>
      </div>
      <div className="text-center">
        <Avatar className="h-20 w-20">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback className="text-lg">XL</AvatarFallback>
        </Avatar>
        <p className="text-xs mt-1">Extra Large</p>
      </div>
    </div>
  );
}`,
      },
    },
  },
};

// Different shapes component function
const AvatarShapesComponent = () => (
  <div className="flex items-center gap-4">
    <div className="text-center">
      <Avatar className="rounded-full">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <p className="text-xs mt-1">Circle</p>
    </div>
    <div className="text-center">
      <Avatar className="rounded-lg">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <p className="text-xs mt-1">Rounded</p>
    </div>
    <div className="text-center">
      <Avatar className="rounded-none">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <p className="text-xs mt-1">Square</p>
    </div>
  </div>
);

// Different shapes
export const Shapes: StoryObj<typeof Avatar> = {
  render: () => <AvatarShapesComponent />,
  tags: ['edge-cases'],
  parameters: {
    docs: {
      description: {
        story: 'Different avatar shapes: circle (default), rounded, and square.',
      },
      source: {
        code: `import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";

export default function AvatarShapes() {
  return (
    <div className="flex items-center gap-4">
      <div className="text-center">
        <Avatar className="rounded-full">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <p className="text-xs mt-1">Circle</p>
      </div>
      <div className="text-center">
        <Avatar className="rounded-lg">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <p className="text-xs mt-1">Rounded</p>
      </div>
      <div className="text-center">
        <Avatar className="rounded-none">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <p className="text-xs mt-1">Square</p>
      </div>
    </div>
  );
}`,
      },
    },
  },
};
 
// Avatar group component function
const AvatarGroupComponent = () => (
  <div className="flex -space-x-2">
    <Avatar className="border-2 border-background">
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
    <Avatar className="border-2 border-background">
      <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
      <AvatarFallback>VC</AvatarFallback>
    </Avatar>
    <Avatar className="border-2 border-background">
      <AvatarImage src="https://github.com/nextjs.png" alt="@nextjs" />
      <AvatarFallback>NJ</AvatarFallback>
    </Avatar>
    <Avatar className="border-2 border-background">
      <AvatarFallback>+2</AvatarFallback>
    </Avatar>
  </div>
);

// Avatar group/stack
export const AvatarGroup: StoryObj<typeof Avatar> = {
  render: () => <AvatarGroupComponent />,
  tags: ['edge-cases'],
  parameters: {
    docs: {
      description: {
        story: 'Overlapping avatar group showing multiple users.',
      },
      source: {
        code: `import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";

export default function AvatarGroupDemo() {
  return (
    <div className="flex -space-x-2">
      <Avatar className="border-2 border-background">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar className="border-2 border-background">
        <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
        <AvatarFallback>VC</AvatarFallback>
      </Avatar>
      <Avatar className="border-2 border-background">
        <AvatarImage src="https://github.com/nextjs.png" alt="@nextjs" />
        <AvatarFallback>NJ</AvatarFallback>
      </Avatar>
      <Avatar className="border-2 border-background">
        <AvatarFallback>+2</AvatarFallback>
      </Avatar>
    </div>
  );
}`,
      },
    },
  },
};

// Avatar with status indicators component function
const AvatarWithStatusComponent = () => (
  <div className="flex items-start gap-6">
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background" />
      </div>
      <p className="text-xs text-center">Online</p>
    </div>
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <Avatar>
          <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
          <AvatarFallback>VC</AvatarFallback>
        </Avatar>
        <div className="absolute bottom-0 right-0 h-3 w-3 bg-yellow-500 rounded-full border-2 border-background" />
      </div>
      <p className="text-xs text-center">Away</p>
    </div>
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <Avatar>
          <AvatarImage src="https://github.com/nextjs.png" alt="@nextjs" />
          <AvatarFallback>NJ</AvatarFallback>
        </Avatar>
        <div className="absolute bottom-0 right-0 h-3 w-3 bg-red-500 rounded-full border-2 border-background" />
      </div>
      <p className="text-xs text-center">Busy</p>
    </div>
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <Avatar>
          <AvatarFallback>OF</AvatarFallback>
        </Avatar>
        <div className="absolute bottom-0 right-0 h-3 w-3 bg-gray-400 rounded-full border-2 border-background" />
      </div>
      <p className="text-xs text-center">Offline</p>
    </div>
  </div>
);

// Avatar with status indicators
export const WithStatusIndicator: StoryObj<typeof Avatar> = {
  render: () => <AvatarWithStatusComponent />,
  tags: ['edge-cases'],
  parameters: {
    docs: {
      description: {
        story: 'Avatars with status indicators showing online, away, busy, and offline states.',
      },
      source: {
        code: `import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";

export default function AvatarWithStatus() {
  return (
    <div className="flex items-start gap-6">
      <div className="flex flex-col items-center gap-2">
        <div className="relative">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background" />
        </div>
        <p className="text-xs text-center">Online</p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="relative">
          <Avatar>
            <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-0 right-0 h-3 w-3 bg-yellow-500 rounded-full border-2 border-background" />
        </div>
        <p className="text-xs text-center">Away</p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="relative">
          <Avatar>
            <AvatarImage src="https://github.com/nextjs.png" alt="@nextjs" />
            <AvatarFallback>NJ</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-0 right-0 h-3 w-3 bg-red-500 rounded-full border-2 border-background" />
        </div>
        <p className="text-xs text-center">Busy</p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="relative">
          <Avatar>
            <AvatarFallback>OF</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-0 right-0 h-3 w-3 bg-gray-400 rounded-full border-2 border-background" />
        </div>
        <p className="text-xs text-center">Offline</p>
      </div>
    </div>
  );
}`,
      },
    },
  },
};
// Custom fallback content
export const CustomFallback: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="broken-link" alt="User" />
        <AvatarFallback>
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="broken-link" alt="User" />
        <AvatarFallback className="bg-gradient-to-r from-purple-400 to-pink-400 text-white">
          ?
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="broken-link" alt="User" />
        <AvatarFallback className="bg-muted text-foreground font-bold">
          JS
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="broken-link" alt="User" />
        <AvatarFallback className="bg-green-100 text-green-800">
          <span className="text-lg">🐻</span>
        </AvatarFallback>
      </Avatar>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Custom fallback content including icons, styled text, and emojis.'
      },
      source: {
        code: `import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";

export default function CustomFallbackAvatar() {
  return (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="broken-link" alt="User" />
        <AvatarFallback>
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="broken-link" alt="User" />
        <AvatarFallback className="bg-gradient-to-r from-purple-400 to-pink-400 text-white">
          ?
        </AvatarFallback>
      </Avatar>
     <Avatar>
        <AvatarImage src="broken-link" alt="User" />
        <AvatarFallback className="bg-muted text-foreground font-bold">
          JS
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="broken-link" alt="User" />
        <AvatarFallback className="bg-green-100 text-green-800">
          <span className="text-lg">≡ƒÉ╗</span>
        </AvatarFallback>
      </Avatar>
    </div>
  );
}`,
      },
    }
  }
};

// Fallback delay component function
const FallbackDelayComponent = () => {
  const [showBroken, setShowBroken] = useState(false);

  return (
    <div className="space-y-4">
      <Button
        onClick={() => setShowBroken(!showBroken)}
        className="px-3 py-2 text-sm rounded-md"
      >
        {showBroken ? 'Show Working Image' : 'Break Image'}
      </Button>

      <div className="flex items-center gap-4">
        <div className="text-center">
          <Avatar>
            <AvatarImage
              src={showBroken ? 'broken-url' : 'https://github.com/shadcn.png'}
              alt="No delay"
            />
            <AvatarFallback delayMs={0}>ND</AvatarFallback>
          </Avatar>
          <p className="text-xs mt-1">No Delay</p>
        </div>

        <div className="text-center">
          <Avatar>
            <AvatarImage
              src={showBroken ? 'broken-url' : 'https://github.com/shadcn.png'}
              alt="With delay"
            />
            <AvatarFallback delayMs={600}>WD</AvatarFallback>
          </Avatar>
          <p className="text-xs mt-1">600ms Delay</p>
        </div>

        <div className="text-center">
          <Avatar>
            <AvatarImage
              src={showBroken ? 'broken-url' : 'https://github.com/shadcn.png'}
              alt="Long delay"
            />
            <AvatarFallback delayMs={1200}>LD</AvatarFallback>
          </Avatar>
          <p className="text-xs mt-1">1200ms Delay</p>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Delay prevents fallback flash during normal loading
      </p>
    </div>
  );
};

// Fallback delay demonstration
export const FallbackDelay: Story = {
  render: () => <FallbackDelayComponent />,
  parameters: {
    docs: {
      description: {
        story: 'Demonstration of fallback delay to prevent flashing during image load.'
      },
      source: {
        code: `import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@c4/reactui/components/ui/avatar';

export default function FallbackDelayDemo() {
  const [showBroken, setShowBroken] = useState(false);

  return (
    <div className="space-y-4">
      <button
        onClick={() => setShowBroken(!showBroken)}
        className="px-3 py-2 text-sm bg-primary-alt text-white rounded hover:bg-blue-600"
      >
        {showBroken ? 'Show Working Image' : 'Break Image'}
      </button>

      <div className="flex items-center gap-4">
        <div className="text-center">
          <Avatar>
            <AvatarImage
              src={showBroken ? 'broken-url' : 'https://github.com/shadcn.png'}
              alt="No delay"
            />
            <AvatarFallback delayMs={0}>ND</AvatarFallback>
          </Avatar>
          <p className="text-xs mt-1">No Delay</p>
        </div>

        <div className="text-center">
          <Avatar>
            <AvatarImage
              src={showBroken ? 'broken-url' : 'https://github.com/shadcn.png'}
              alt="With delay"
            />
            <AvatarFallback delayMs={600}>WD</AvatarFallback>
          </Avatar>
          <p className="text-xs mt-1">600ms Delay</p>
        </div>

        <div className="text-center">
          <Avatar>
            <AvatarImage
              src={showBroken ? 'broken-url' : 'https://github.com/shadcn.png'}
              alt="Long delay"
            />
            <AvatarFallback delayMs={1200}>LD</AvatarFallback>
          </Avatar>
          <p className="text-xs mt-1">1200ms Delay</p>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Delay prevents fallback flash during normal loading
      </p>
    </div>
  );
}`,
      },
    }
  }
};

// Avatar showcase with all features
export const Showcase: Story = {
  render: () => (
    <div className="space-y-8">
      {/* Basic Examples */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Basic Examples</h3>
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar className="rounded-lg">
            <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <Avatar>
        <AvatarImage src="broken-link" alt="User" />
        <AvatarFallback className="bg-muted text-foreground font-bold">
          JS
        </AvatarFallback>
      </Avatar>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Sizes</h3>
        <div className="flex items-center gap-4">
          <Avatar className="h-6 w-6">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback className="text-xs">XS</AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback className="text-xs">S</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>M</AvatarFallback>
          </Avatar>
          <Avatar className="h-12 w-12">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>L</AvatarFallback>
          </Avatar>
          <Avatar className="h-20 w-20">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback className="text-lg">XL</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Groups */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Avatar Groups</h3>
        <div className="flex -space-x-2">
          <Avatar className="border-2 border-background">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-background">
            <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-background">
            <AvatarImage src="https://github.com/nextjs.png" alt="@nextjs" />
            <AvatarFallback>NJ</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-background">
            <AvatarFallback>+5</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* With Status */}
      <div>
        <h3 className="text-lg font-semibold mb-4">With Status Indicators</h3>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-0 -right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background" />
          </div>
          <div className="relative">
            <Avatar>
              <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-0 -right-0 h-3 w-3 bg-red-500 rounded-full border-2 border-background" />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Comprehensive showcase of all avatar features and variants.'
      },
      source: {
        code: `import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function AvatarShowcase() {
  return (
    <div className="space-y-8">
      {/* Basic Examples */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Basic Examples</h3>
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar className="rounded-lg">
            <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-primary-alt text-white">JD</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Sizes</h3>
        <div className="flex items-center gap-4">
          <Avatar className="h-6 w-6">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback className="text-xs">XS</AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback className="text-xs">S</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>M</AvatarFallback>
          </Avatar>
          <Avatar className="h-12 w-12">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>L</AvatarFallback>
          </Avatar>
          <Avatar className="h-20 w-20">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback className="text-lg">XL</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Groups */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Avatar Groups</h3>
        <div className="flex -space-x-2">
          <Avatar className="border-2 border-background">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-background">
            <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-background">
            <AvatarImage src="https://github.com/nextjs.png" alt="@nextjs" />
            <AvatarFallback>NJ</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-background">
            <AvatarFallback>+5</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* With Status */}
      <div>
        <h3 className="text-lg font-semibold mb-4">With Status Indicators</h3>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-0 -right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-background" />
          </div>
          <div className="relative">
            <Avatar>
              <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
              <AvatarFallback>VC</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-0 -right-0 h-3 w-3 bg-red-500 rounded-full border-2 border-background" />
          </div>
        </div>
      </div>
    </div>
  );
}`
      }
    }
  }
};
