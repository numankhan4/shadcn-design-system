import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '../../../components/ui/navigation-menu';
import { CircleCheckIcon, CircleHelpIcon, CircleIcon } from '@c4/shad-icons';

/**
 * A navigation menu component for creating complex navigation structures.
 * Provides accessible menu navigation with nested content and keyboard support.
 */
const meta: Meta<typeof NavigationMenu> = {
  title: 'Components/Basic/Navigation Menu',
  component: NavigationMenu,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A navigation menu component for creating accessible, responsive navigation structures. Built on Radix UI with support for nested menus, keyboard navigation, and mobile-friendly layouts.',
      },
    },
  },
  args: {
    viewport: false,
  },
  argTypes: {
    viewport: {
      control: { type: 'boolean' },
      description: 'Use shared viewport for all menu items or individual dropdowns',
      defaultValue: false,
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', maxWidth: '1200px', width: '100%', minHeight: '500px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Component data
const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Scroll-area",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
];

// ListItem Component
const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { title: string }
>(({ className, title, children, ...props }, ref) => (
  <li>
    <NavigationMenuLink asChild>
      <a
        ref={ref}
        className={`block select-none rounded-md p-2 leading-none no-underline outline-hidden transition-colors hover:bg-accent-alt hover:text-foreground focus:bg-accent-alt focus:text-foreground ${className}`}
        {...props}
      >
        <div className="text-sm font-medium leading-none text-popover-foreground">{title}</div>
        <p className="text-muted-foreground line-clamp-2 text-sm leading-snug font-normal">
          {children}
        </p>
      </a>
    </NavigationMenuLink>
  </li>
));
ListItem.displayName = "ListItem";

// Default Navigation Menu Component
const NavigationMenuDefaultComponent = ({ viewport = false }) => (
  <NavigationMenu viewport={viewport}>
    <NavigationMenuList className="flex-wrap">
      <NavigationMenuItem>
        <NavigationMenuTrigger className="!text-foreground hover:!bg-accent-alt hover:!text-foreground focus:!bg-accent-alt focus:!text-foreground data-[state=open]:!bg-accent-alt data-[state=open]:!text-foreground data-[state=open]:hover:!bg-accent-alt data-[state=open]:focus:!bg-accent-alt [&_svg]:!h-4 [&_svg]:!w-4 [&_svg]:!ml-2 [&_svg]:!foreground">Home</NavigationMenuTrigger>
        <NavigationMenuContent className='pr-2'>
          <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
            <li className="row-span-3">
              <NavigationMenuLink asChild>
                <a
                  className="bg-accent-alt flex h-full w-full flex-col justify-end rounded-md p-4 no-underline outline-hidden transition-all duration-200 select-none hover:bg-accent-alt focus:bg-accent-alt focus:shadow-md md:p-6"
                  href="/"
                >
                  <img src="i2c-logo.svg" alt="i2c Logo" className="mb-2 h-6 w-[30px] " />
                  <p className="text-muted-foreground text-sm leading-tight font-normal">
                    Beautifully designed components built with Tailwind CSS.
                  </p>
                </a>
              </NavigationMenuLink>
            </li>
            <ListItem href="/docs" title="Introduction">
              Re-usable components built using Radix UI and Tailwind CSS.
            </ListItem>
            <ListItem href="/docs/installation" title="Installation">
              How to install dependencies and structure your app.
            </ListItem>
            <ListItem href="/docs/primitives/typography" title="Typography">
              Styles for headings, paragraphs, lists...etc
            </ListItem>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger className='!text-foreground hover:!bg-accent-alt hover:!text-foreground focus:!bg-accent-alt focus:!text-foreground data-[state=open]:!bg-accent-alt data-[state=open]:!text-foreground data-[state=open]:hover:!bg-accent-alt data-[state=open]:focus:!bg-accent-alt [&_svg]:!h-4 [&_svg]:!w-4 [&_svg]:!ml-2 [&_svg]:!foreground'>Components</NavigationMenuTrigger>
        <NavigationMenuContent className='pr-2'>
          <ul className="grid gap-2 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[600px]">
            {components.map((component) => (
              <ListItem
                key={component.title}
                title={component.title}
                href={component.href}
              >
                {component.description}
              </ListItem>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
          <a className='!text-foreground hover:!bg-accent-alt hover:!text-foreground focus:!bg-accent-alt focus:!text-foreground data-[state=open]:!bg-accent-alt data-[state=open]:!text-foreground data-[state=open]:hover:!bg-accent-alt data-[state=open]:focus:!bg-accent-alt [&_svg]:!h-4 [&_svg]:!w-4 [&_svg]:!ml-2 [&_svg]:!foreground'   href="/docs">Docs</a>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem className="hidden md:block">
        <NavigationMenuTrigger className='!text-foreground hover:!bg-accent-alt hover:!text-foreground focus:!bg-accent-alt focus:!text-foreground data-[state=open]:!bg-accent-alt data-[state=open]:!text-foreground data-[state=open]:hover:!bg-accent-alt data-[state=open]:focus:!bg-accent-alt [&_svg]:!h-4 [&_svg]:!w-4 [&_svg]:!ml-2 [&_svg]:!foreground'>List</NavigationMenuTrigger>
        <NavigationMenuContent className='pr-2'>
          <ul className="grid w-[300px] gap-4">
            <li>
              <NavigationMenuLink asChild>
                <a className="hover:bg-accent-alt focus:bg-accent-alt" href="/components">
                  <div className="text-sm font-medium leading-none text-popover-foreground hover:text-popover-foreground">Components</div>
                  <div className="text-muted-foreground line-clamp-2 text-sm leading-snug font-normal">
                    Browse all components in the library.
                  </div>
                </a>
              </NavigationMenuLink>
              <NavigationMenuLink asChild>
                <a className="hover:bg-accent-alt focus:bg-accent-alt" href="/documentation">
                  <div className="text-sm font-medium leading-none text-popover-foreground hover:text-popover-foreground">Documentation</div>
                  <div className="text-muted-foreground line-clamp-2 text-sm leading-snug font-normal">
                    Learn how to use the library.
                  </div>
                </a>
              </NavigationMenuLink>
              <NavigationMenuLink asChild>
                <a className="hover:bg-accent-alt focus:bg-accent-alt" href="/blog">
                  <div className="text-sm font-medium leading-none text-popover-foreground hover:text-popover-foreground">Blog</div>
                  <div className="text-muted-foreground line-clamp-2 text-sm leading-snug font-normal">
                    Read our latest blog posts.
                  </div>
                </a>
              </NavigationMenuLink>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem className="hidden md:block">
        <NavigationMenuTrigger className='!text-foreground hover:!bg-accent-alt hover:!text-foreground focus:!bg-accent-alt focus:!text-foreground data-[state=open]:!bg-accent-alt data-[state=open]:!text-foreground data-[state=open]:hover:!bg-accent-alt data-[state=open]:focus:!bg-accent-alt [&_svg]:!h-4 [&_svg]:!w-4 [&_svg]:!ml-2 [&_svg]:!foreground'>Simple</NavigationMenuTrigger>
        <NavigationMenuContent className='pr-2'>
          <ul className="grid w-[200px] gap-4">
            <li>
              <NavigationMenuLink asChild>
                <a className="hover:bg-accent-alt focus:bg-accent-alt text-foreground text-sm font-normal hover:text-foreground" href="/components">Components</a>
              </NavigationMenuLink>
              <NavigationMenuLink asChild>
                <a className="hover:bg-accent-alt focus:bg-accent-alt text-foreground text-sm font-normal hover:text-foreground" href="/documentation">Documentation</a>
              </NavigationMenuLink>
              <NavigationMenuLink asChild>
                <a className="hover:bg-accent-alt focus:bg-accent-alt text-foreground text-sm font-normal hover:text-foreground" href="/blocks">Blocks</a>
              </NavigationMenuLink>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem className="hidden md:block">
        <NavigationMenuTrigger className='!text-foreground hover:!bg-accent-alt hover:!text-foreground focus:!bg-accent-alt focus:!text-foreground data-[state=open]:!bg-accent-alt data-[state=open]:!text-foreground data-[state=open]:hover:!bg-accent-alt data-[state=open]:focus:!bg-accent-alt [&_svg]:!h-4 [&_svg]:!w-4 [&_svg]:!ml-2 [&_svg]:!foreground'>With Icon</NavigationMenuTrigger>
        <NavigationMenuContent className='pr-2'>
          <ul className="grid w-[200px] gap-4">
            <li>
              <NavigationMenuLink asChild>
                <a href="/backlog" className="hover:bg-accent-alt focus:bg-accent-alt text-sm font-normal leading-none text-popover-foreground hover:text-popover-foreground flex flex-row items-center gap-2">
                  <CircleHelpIcon className="text-popover-foreground" />
                  Backlog
                </a>
              </NavigationMenuLink>
              <NavigationMenuLink asChild>
                <a href="/todo" className="hover:bg-accent-alt focus:bg-accent-alt text-sm font-normal leading-none text-popover-foreground hover:text-popover-foreground flex flex-row items-center gap-2">
                  <CircleIcon className="text-popover-foreground" />
                  To Do
                </a>
              </NavigationMenuLink>
              <NavigationMenuLink asChild>
                <a href="/done" className="hover:bg-accent-alt focus:bg-accent-alt text-sm font-normal leading-none text-popover-foreground hover:text-popover-foreground flex flex-row items-center gap-2">
                  <CircleCheckIcon className="text-popover-foreground" />
                  Done
                </a>
              </NavigationMenuLink>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
);

/**
 * Complete navigation menu with multiple navigation items, nested menus, and responsive design.
 */
export const Default: Story = {
  render: (args) => <NavigationMenuDefaultComponent viewport={args.viewport} />,
  parameters: {
    docs: {
      description: {
        story: 'A complete navigation menu showing all available features: dropdown menus with grids, simple lists, icon-based navigation, and responsive hidden items on mobile.',
      },
      source: {
        code: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@c4/reactui';
import { CircleCheckIcon, CircleHelpIcon, CircleIcon } from '@c4/shad-icons';

function NavigationMenuDemo() {
  const components = [
    {
      title: "Alert Dialog",
      href: "/docs/primitives/alert-dialog",
      description: "A modal dialog that interrupts the user with important content and expects a response.",
    },
    // ... more components
  ];

  return (
    <NavigationMenu>
      <NavigationMenuList className="flex-wrap">
        <NavigationMenuItem>
          <NavigationMenuTrigger>Home</NavigationMenuTrigger>
          <NavigationMenuContent className='pr-2'>
            <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <a className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-4 no-underline outline-hidden transition-all duration-200 select-none focus:shadow-md md:p-6" href="/">
                    <div className="mb-2 text-lg font-medium sm:mt-4">shadcn/ui</div>
                    <p className="text-muted-foreground text-sm leading-tight">
                      Beautifully designed components built with Tailwind CSS.
                    </p>
                  </a>
                </NavigationMenuLink>
              </li>
              <ListItem href="/docs" title="Introduction">
                Re-usable components built using Radix UI and Tailwind CSS.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        
        <NavigationMenuItem>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent className='pr-2'>
            <ul className="grid gap-2 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {components.map((component) => (
                <ListItem key={component.title} title={component.title} href={component.href}>
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <a href="/docs">Docs</a>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function ListItem({ title, children, href, ...props }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <a href={href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-hidden transition-colors hover:bg-accent hover:text-accent-alt focus:bg-accent focus:text-accent-alt">
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">{children}</p>
        </a>
      </NavigationMenuLink>
    </li>
  );
}`,
      },
    },
  },
};
