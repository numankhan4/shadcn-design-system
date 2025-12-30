import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from '@c4/reactui/components/ui/breadcrumb';
import { Button } from '@c4/reactui/components/ui/Button';
import { ChevronsRightIcon, FileIcon, FolderIcon, HouseIcon } from "@c4/shad-icons";

interface BreadcrumbPlaygroundProps {
  showHome: boolean;
  showIcons: boolean;
  separator: 'chevron' | 'slash' | 'dot' | 'arrow';
  maxItems: number;
  currentPage: string;
  showEllipsis: boolean;
  linkColor: 'default' | 'primary' | 'muted';
  size: 'sm' | 'md' | 'lg';
}

const meta: Meta<BreadcrumbPlaygroundProps> = {
  title: 'Components/Basic/Breadcrumb',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Displays the path to the current resource using a hierarchy of links. Built on Radix UI Slot primitive with framework flexibility and TypeScript autocompletion.'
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
    showHome: {
      control: 'boolean',
      description: 'Show home icon in first breadcrumb item',
      name: 'Show Home Icon',
    },
    showIcons: {
      control: 'boolean',
      description: 'Show icons in breadcrumb items',
      name: 'Show Icons',
    },
    separator: {
      control: { type: 'select' },
      options: ['chevron', 'slash', 'dot', 'arrow'],
      description: 'Type of separator between breadcrumb items',
      name: 'Separator',
    },
    maxItems: {
      control: { type: 'number', min: 2, max: 8, step: 1 },
      description: 'Maximum number of visible breadcrumb items',
      name: 'Max Items',
    },
    currentPage: {
      control: 'text',
      description: 'Current page name',
      name: 'Current Page',
    },
    showEllipsis: {
      control: 'boolean',
      description: 'Show ellipsis for collapsed items',
      name: 'Show Ellipsis',
    },
    linkColor: {
      control: { type: 'select' },
      options: ['default', 'primary', 'muted'],
      description: 'Color scheme for breadcrumb links',
      name: 'Link Color',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of breadcrumb text and spacing',
      name: 'Size',
    },
  },
  args: {
    showHome: true,
    showIcons: false,
    separator: 'chevron',
    maxItems: 5,
    currentPage: 'Breadcrumb',
    showEllipsis: false,
    linkColor: 'default',
    size: 'md',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const getSeparator = () => {
      switch (args.separator) {
        case 'slash':
          return (
            <svg xmlns="http://www.w3.org/2000/svg" width="5" height="12" viewBox="0 0 5 12" fill="none">
              <path fillRule="evenodd" clipRule="evenodd" d="M4.07597 0.0225696C4.30519 0.098978 4.42908 0.346743 4.35267 0.575968L0.852668 11.076C0.77626 11.3052 0.528495 11.4291 0.299269 11.3527C0.0700442 11.2763 -0.0538382 11.0285 0.0225702 10.7993L3.52257 0.299269C3.59898 0.0700437 3.84674 -0.0538388 4.07597 0.0225696Z" fill="#636363"/>
            </svg>
          );
        case 'dot':
          return <span className="text-muted-foreground">ΓÇó</span>;
        case 'arrow':
          return (
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          );
        default:
          return null; // Default chevron
      }
    };

    const getSizeClasses = () => {
      switch (args.size) {
        case 'sm':
          return 'text-xs gap-1';
        case 'lg':
          return 'text-base gap-3';
        default:
          return 'text-sm gap-1.5';
      }
    };

    const getLinkColorClasses = () => {
      switch (args.linkColor) {
        case 'primary':
          return 'text-primary hover:text-primary-alt/80';
        case 'muted':
          return 'text-muted-foreground hover:text-muted-foreground/80';
        default:
          return 'transition-colors hover:text-primary-alt';
      }
    };

    const HomeIcon = () => (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
      </svg>
    );

    const FolderIcon = (props: React.SVGProps<SVGSVGElement>) => (
        <svg
            className={`w-4 h-4 ${props.className ?? ""}`}
            fill="currentColor"
            viewBox="0 0 20 20"
            {...props}
        >
          <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
        </svg>
    );

    type BreadcrumbItemType = {
      label: string;
      href: string;
      isCurrent?: boolean;
      isEllipsis?: boolean;
    };

    const breadcrumbItems: BreadcrumbItemType[] = [
      { label: 'Home', href: '/' },
      { label: 'Components', href: '/components' },
      { label: 'UI', href: '/components/ui' },
      { label: 'Navigation', href: '/components/ui/navigation' },
      { label: args.currentPage, href: '#', isCurrent: true }
    ];

    const visibleItems: BreadcrumbItemType[] = args.showEllipsis && breadcrumbItems.length > args.maxItems
      ? [
          ...breadcrumbItems.slice(0, 1),
          { label: '...', href: '#', isEllipsis: true },
          ...breadcrumbItems.slice(-(args.maxItems - 2))
        ]
      : breadcrumbItems.slice(0, args.maxItems);

    return (
      <Breadcrumb>
        <BreadcrumbList className={getSizeClasses()}>
          {visibleItems.map((item, index) => (
            <React.Fragment key={index}>
              <BreadcrumbItem>
                {item.isEllipsis ? (
                  <BreadcrumbEllipsis />
                ) : item.isCurrent ? (
                  <BreadcrumbPage className="flex items-center gap-1.5 text-primary-alt">
                    {args.showIcons && <FolderIcon className="text-primary" />}
                    {item.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={item.href} className={`flex items-center gap-1.5 text-muted-foreground hover:text-primary-alt ${getLinkColorClasses()}`}>
                    {args.showHome && index === 0 && <HomeIcon />}
                    {args.showIcons && index > 0 && <FolderIcon />}
                    {item.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < visibleItems.length - 1 && (
                <BreadcrumbSeparator>
                  {getSeparator()}
                </BreadcrumbSeparator>
              )}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    );
  },
  args: {
    showHome: true,
    showIcons: false,
    separator: 'chevron',
    maxItems: 5,
    currentPage: 'Breadcrumb',
    showEllipsis: false,
    linkColor: 'default',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive playground to experiment with all breadcrumb features and customization options.'
      },
      source: {
        code: `import * as React from 'react';
import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from '@/components/ui/breadcrumb';

interface BreadcrumbPlaygroundProps {
  showHome: boolean;
  showIcons: boolean;
  separator: 'chevron' | 'slash' | 'dot' | 'arrow';
  maxItems: number;
  currentPage: string;
  showEllipsis: boolean;
  linkColor: 'default' | 'primary' | 'muted';
  size: 'sm' | 'md' | 'lg';
}

export default function BreadcrumbPlayground({
  showHome = true,
  showIcons = false,
  separator = 'chevron',
  maxItems = 5,
  currentPage = 'Breadcrumb',
  showEllipsis = false,
  linkColor = 'default',
  size = 'md'
}: BreadcrumbPlaygroundProps) {
  const getSeparator = () => {
    switch (separator) {
      case 'slash':
        return (
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" transform="rotate(15)" />
          </svg>
        );
      case 'dot':
        return <span className="text-muted-foreground">ΓÇó</span>;
      case 'arrow':
        return (
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null; // Default chevron
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'text-xs gap-1';
      case 'lg':
        return 'text-base gap-3';
      default:
        return 'text-sm gap-1.5';
    }
  };

  const getLinkColorClasses = () => {
    switch (linkColor) {
      case 'primary':
        return 'text-primary hover:text-primary-alt/80';
      case 'muted':
        return 'text-muted-foreground hover:text-muted-foreground/80';
      default:
        return 'transition-colors hover:text-primary-alt';
    }
  };

  const HomeIcon = () => (
    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-5 5a1 1 0 001.414 1.414L9 4.414V17a1 1 0 102 0V4.414l3.293 3.293a1 1 0 001.414-1.414l-5-5z" />
    </svg>
  );

  const FolderIcon = () => (
    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
      <path d="M2 6a2 2 0 012-2h5a2 2 0 012 2v2h3a2 2 0 012 2v3.5a2.5 2.5 0 01-2.5 2.5H6.5A2.5 2.5 0 014 13.5V6z" />
    </svg>
  );

  // Generate breadcrumb items based on maxItems
  const allItems = [
    { label: 'Home', href: '/' },
    { label: 'Components', href: '/components' },
    { label: 'Navigation', href: '/components/navigation' },
    { label: 'UI Elements', href: '/components/navigation/ui-elements' },
    { label: 'Interactive', href: '/components/navigation/ui-elements/interactive' },
    { label: currentPage, href: '#' },
  ];

  const visibleItems = showEllipsis && allItems.length > maxItems
    ? [
        allItems[0],
        { label: '...', href: null },
        ...allItems.slice(-(maxItems - 1))
      ]
    : allItems.slice(0, maxItems);

  return (
    <Breadcrumb>
      <BreadcrumbList className={getSizeClasses()}>
        {visibleItems.map((item, index) => (
          <React.Fragment key={index}>
            <BreadcrumbItem>
              {index === visibleItems.length - 1 ? (
                <BreadcrumbPage>
                  {showIcons && <FolderIcon />}
                  {item.label}
                </BreadcrumbPage>
              ) : item.label === '...' ? (
                <BreadcrumbEllipsis />
              ) : (
                <BreadcrumbLink href={item.href} className={getLinkColorClasses()}>
                  {showHome && index === 0 && <HomeIcon />}
                  {showIcons && index > 0 && <FolderIcon />}
                  {item.label}
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
            {index < visibleItems.length - 1 && (
              <BreadcrumbSeparator>
                {getSeparator()}
              </BreadcrumbSeparator>
            )}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}`
      }
    }
  }
};

// Default breadcrumb
export const Default: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components" className="text-muted-foreground hover:text-primary-alt">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="text-primary-alt">Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  parameters: {
    docs: {
      description: {
        story: 'The default breadcrumb with Home ΓåÆ Components ΓåÆ Breadcrumb pattern.'
      },
      source: {
        code: `import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@c4/reactui/components/ui/breadcrumb';

export default function DefaultBreadcrumb() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,
      },
    }
  }
};

// Custom separator
export const CustomSeparator: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Slash Separator</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <svg xmlns="http://www.w3.org/2000/svg" width="5" height="12" viewBox="0 0 5 12" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M4.07597 0.0225696C4.30519 0.098978 4.42908 0.346743 4.35267 0.575968L0.852668 11.076C0.77626 11.3052 0.528495 11.4291 0.299269 11.3527C0.0700442 11.2763 -0.0538382 11.0285 0.0225702 10.7993L3.52257 0.299269C3.59898 0.0700437 3.84674 -0.0538388 4.07597 0.0225696Z" fill="#636363"/>
              </svg>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components" className="text-muted-foreground hover:text-primary-alt">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <svg xmlns="http://www.w3.org/2000/svg" width="5" height="12" viewBox="0 0 5 12" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M4.07597 0.0225696C4.30519 0.098978 4.42908 0.346743 4.35267 0.575968L0.852668 11.076C0.77626 11.3052 0.528495 11.4291 0.299269 11.3527C0.0700442 11.2763 -0.0538382 11.0285 0.0225702 10.7993L3.52257 0.299269C3.59898 0.0700437 3.84674 -0.0538388 4.07597 0.0225696Z" fill="#636363"/>
              </svg>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Dot Separator</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <span className="text-muted-foreground">ΓÇó</span>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components" className="text-muted-foreground hover:text-primary-alt">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <span className="text-muted-foreground">ΓÇó</span>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Arrow Separator</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components" className="text-muted-foreground hover:text-primary-alt">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumbs with different custom separators: slash, dot, and arrow.'
      },
      source: {
        code: `import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@c4/reactui/components/ui/breadcrumb';

export default function CustomSeparatorBreadcrumb() {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Slash Separator</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" transform="rotate(15)" />
              </svg>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" transform="rotate(15)" />
              </svg>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Dot Separator</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <span className="text-muted-foreground">ΓÇó</span>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <span className="text-muted-foreground">ΓÇó</span>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Arrow Separator</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
}`,
      },
    }
  }
};

// With icons
export const WithIcons: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary-alt">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary-alt">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
            </svg>
            Components
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="flex items-center gap-1.5 text-primary-alt">
            <svg className="w-4 h-4 text-primary-alt" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 2a1 1 0 000 2h8a1 1 0 100-2H6zm0 3a1 1 0 000 2h4a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            Breadcrumb
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb with icons for visual context and better navigation.'
      },
      source: {
        code: `import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@c4/reactui/components/ui/breadcrumb';

export default function BreadcrumbWithIcons() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/" className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components" className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
            </svg>
            Components
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 2a1 1 0 000 2h8a1 1 0 100-2H6zm0 3a1 1 0 000 2h4a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            Breadcrumb
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,
      },
    }
  }
};

// Collapsed with ellipsis
export const CollapsedEllipsis: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components" className="text-muted-foreground hover:text-primary-alt">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components/ui" className="text-muted-foreground hover:text-primary-alt">UI</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="text-primary-alt">Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb with ellipsis to handle long navigation paths.'
      },
      source: {
        code: `import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from '@c4/reactui/components/ui/breadcrumb';

export default function CollapsedEllipsisBreadcrumb() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components/ui">UI</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`,
      },
    }
  }
};

// Different sizes
export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Small</h4>
        <Breadcrumb>
          <BreadcrumbList className="text-xs gap-1">
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/components" className="text-muted-foreground hover:text-primary-alt">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Medium (Default)</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/components" className="text-muted-foreground hover:text-primary-alt">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Large</h4>
        <Breadcrumb>
          <BreadcrumbList className="text-base gap-3">
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/components" className="text-muted-foreground hover:text-primary-alt">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumbs in different sizes: small, medium (default), and large.'
      },
      source: {
        code: `import React from 'react';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

export default function Sizes() {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Small</h4>
        <Breadcrumb>
          <BreadcrumbList className="text-sm gap-2">
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Medium (Default)</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Large</h4>
        <Breadcrumb>
          <BreadcrumbList className="text-base gap-3">
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// Long navigation path
export const LongPath: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Full Path (Too Long)</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products" className="text-muted-foreground hover:text-primary-alt">Products</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics" className="text-muted-foreground hover:text-primary-alt">Electronics</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers" className="text-muted-foreground hover:text-primary-alt">Computers</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers/laptops" className="text-muted-foreground hover:text-primary-alt">Laptops</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers/laptops/gaming" className="text-muted-foreground hover:text-primary-alt">Gaming</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">High Performance Gaming Laptop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Collapsed Path (Better)</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers/laptops" className="text-muted-foreground hover:text-primary-alt">Laptops</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers/laptops/gaming" className="text-muted-foreground hover:text-primary-alt">Gaming</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">High Performance Gaming Laptop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of long navigation paths - full vs collapsed with ellipsis.'
      },
      source: {
        code: `import React from 'react';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis } from '@/components/ui/breadcrumb';

export default function LongPath() {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Full Path (Too Long)</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products">Products</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics">Electronics</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers">Computers</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers/laptops">Laptops</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers/laptops/gaming">Gaming</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>High Performance Gaming Laptop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Collapsed Path (Better)</h4>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers/laptops">Laptops</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/computers/laptops/gaming">Gaming</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>High Performance Gaming Laptop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// Interactive breadcrumb
export const Interactive: Story = {
  render: () => {
    const [currentPath, setCurrentPath] = React.useState(['Home', 'Components', 'UI', 'Breadcrumb']);
    
    const navigateToLevel = (index: number) => {
      setCurrentPath(currentPath.slice(0, index + 1));
    };

    const addLevel = () => {
      const newLevels = ['New Section', 'Subsection', 'Detail Page'];
      const randomLevel = newLevels[Math.floor(Math.random() * newLevels.length)];
      setCurrentPath([...currentPath, randomLevel]);
    };

    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <Button size="sm" onClick={addLevel}>Add Level</Button>
          <Button size="sm" variant="outline" onClick={() => setCurrentPath(['Home'])}>Reset</Button>
        </div>
        
        <Breadcrumb>
          <BreadcrumbList>
            {currentPath.map((item, index) => (
              <React.Fragment key={index}>
                <BreadcrumbItem>
                  {index === currentPath.length - 1 ? (
                    <BreadcrumbPage className="text-primary-alt">{item}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink 
                      href="#" 
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToLevel(index);
                      }}
                      className="cursor-pointer text-muted-foreground hover:text-primary-alt"
                    >
                      {item}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {index < currentPath.length - 1 && <BreadcrumbSeparator />}
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        
        <p className="text-sm text-muted-foreground">
          Click on breadcrumb items to navigate up the hierarchy, or add levels to simulate navigation.
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive breadcrumb demonstrating navigation functionality.'
      },
      source: {
        code: `import React, { useState } from 'react';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';

export default function Interactive() {
  const [currentPath, setCurrentPath] = useState(['Home', 'Components', 'UI', 'Breadcrumb']);
  
  const navigateToLevel = (index: number) => {
    setCurrentPath(currentPath.slice(0, index + 1));
  };

  const addLevel = () => {
    const newLevels = ['New Section', 'Subsection', 'Detail Page'];
    const randomLevel = newLevels[Math.floor(Math.random() * newLevels.length)];
    setCurrentPath([...currentPath, randomLevel]);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button size="sm" onClick={addLevel}>Add Level</Button>
        <Button size="sm" variant="outline" onClick={() => setCurrentPath(['Home'])}>Reset</Button>
      </div>
      
      <Breadcrumb>
        <BreadcrumbList>
          {currentPath.map((item, index) => (
            <React.Fragment key={index}>
              <BreadcrumbItem>
                {index === currentPath.length - 1 ? (
                  <BreadcrumbPage>{item}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink 
                    href="#" 
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToLevel(index);
                    }}
                    className="cursor-pointer"
                  >
                    {item}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < currentPath.length - 1 && <BreadcrumbSeparator />}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      
      <p className="text-sm text-muted-foreground">
        Click on breadcrumb items to navigate up the hierarchy, or add levels to simulate navigation.
      </p>
    </div>
  );
}`
      }
    }
  }
};

// Mobile responsive
export const MobileResponsive: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Desktop View</h4>
        <Breadcrumb>
          <BreadcrumbList className="hidden sm:flex">
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-muted-foreground hover:text-primary-alt">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products" className="text-muted-foreground hover:text-primary-alt">Products</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics" className="text-muted-foreground hover:text-primary-alt">Electronics</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/laptops" className="text-muted-foreground hover:text-primary-alt">Laptops</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">Gaming Laptop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Mobile View (Collapsed)</h4>
        <Breadcrumb>
          <BreadcrumbList className="flex sm:hidden">
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/laptops" className="text-muted-foreground hover:text-primary-alt">Laptops</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary-alt">Gaming Laptop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Responsive breadcrumb that adapts to mobile screens by showing fewer items.'
      },
      source: {
        code: `import React from 'react';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis } from '@/components/ui/breadcrumb';

export default function MobileResponsive() {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-medium mb-2">Desktop View</h4>
        <Breadcrumb>
          <BreadcrumbList className="hidden sm:flex">
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products">Products</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics">Electronics</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/laptops">Laptops</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Gaming Laptop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-2">Mobile View (Collapsed)</h4>
        <Breadcrumb>
          <BreadcrumbList className="flex sm:hidden">
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/products/electronics/laptops">Laptops</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Gaming Laptop</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
}`
      }
    }
  }
};

// Variant 3: Chevrons Separator with Icons
export const ChevronsSeparatorWithIcons: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#" className="text-muted-foreground hover:text-primary-alt">
            <HouseIcon className="size-4" />
            <span className="sr-only">Home</span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <ChevronsRightIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink href="#" className="flex items-center gap-2 text-muted-foreground hover:text-primary-alt">
            <FolderIcon className="size-4" />
            Documents
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <ChevronsRightIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage className="flex items-center gap-2 text-primary-alt">
            <FileIcon className="inline size-4 text-primary-alt" />
            Add Document
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb with double chevron separators and contextual icons. Home icon is visible, folder icons for intermediate pages, and file icon for the current page.'
      },
      source: {
        code: `import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ChevronsRightIcon, FileIcon, FolderIcon, HouseIcon } from "@c4/shad-icons";

export default function ChevronsSeparatorWithIcons() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">
            <HouseIcon className="size-4" />
            <span className="sr-only">Home</span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <ChevronsRightIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink href="#" className="flex items-center gap-2">
            <FolderIcon className="size-4" />
            Documents
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>
          <ChevronsRightIcon />
        </BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage className="flex items-center gap-2">
            <FileIcon className="inline size-4" />
            Add Document
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`
      }
    }
  }
};

// Variant 8: Outlined Breadcrumb
export const OutlinedBreadcrumb: Story = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbList className="h-8 gap-2 rounded-md border border-ring px-3 text-sm">
        <BreadcrumbItem>
          <BreadcrumbLink href="#" className="text-muted-foreground hover:text-primary-alt">
            <HouseIcon className="size-4" />
            <span className="sr-only">Home</span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#" className="text-muted-foreground hover:text-primary-alt">Documents</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="flex items-center gap-2 text-primary-alt">
            <FileIcon className="size-4 text-primary-alt" />
            Add Document
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb with bordered outline styling using ring color for enhanced visual separation. Current page styled with primary color and file icon. Features rounded corners, border, and controlled height.'
      },
      source: {
        code: `import { 
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { FileIcon, HouseIcon } from "@c4/shad-icons";

export default function OutlinedBreadcrumb() {
  return (
    <Breadcrumb>
      <BreadcrumbList className="h-8 gap-2 rounded-md border border-ring px-3 text-sm">
        <BreadcrumbItem>
          <BreadcrumbLink href="#">
            <HouseIcon className="size-4" />
            <span className="sr-only">Home</span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Documents</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className="flex items-center gap-2 text-primary">
            <FileIcon className="size-4 text-primary" />
            Add Document
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}`
      }
    }
  }
};

